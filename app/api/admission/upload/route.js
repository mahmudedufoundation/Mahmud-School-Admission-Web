import { NextResponse } from "next/server";
import crypto from "crypto";
import { getAdminSupabase } from "@/lib/supabase";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { ACTIVE_SESSION_NAME, IS_ADMISSION_FORM_OPEN } from "@/lib/constants";

export const runtime = "nodejs";

const ALLOWED_DOC_TYPES = {
  student_photo: {
    label: "Student Photo",
    maxBytes: 2 * 1024 * 1024, // 2 MB
    allowPdf: false,
  },
  birth_certificate: {
    label: "Birth Certificate",
    maxBytes: 3 * 1024 * 1024, // 3 MB
    allowPdf: true,
  },
  aadhaar_card: {
    label: "Student Aadhaar Card",
    maxBytes: 3 * 1024 * 1024, // 3 MB
    allowPdf: true,
  },
  father_aadhaar_card: {
    label: "Father's Aadhaar Card",
    maxBytes: 3 * 1024 * 1024, // 3 MB
    allowPdf: true,
  },
  mother_aadhaar_card: {
    label: "Mother's Aadhaar Card",
    maxBytes: 3 * 1024 * 1024, // 3 MB
    allowPdf: true,
  },
};

/**
 * Inspect actual binary magic bytes so spoofed extensions/MIME types (HTML/SVG/EXE/JS) are blocked.
 */
function detectFileSignature(bytes) {
  if (!bytes || bytes.length < 12) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { ext: "jpg", mime: "image/jpeg" };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return { ext: "png", mime: "image/png" };
  }

  // WebP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return { ext: "webp", mime: "image/webp" };
  }

  // PDF: %PDF-
  if (
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  ) {
    return { ext: "pdf", mime: "application/pdf" };
  }

  return null;
}

function sanitizeOriginalFilename(name = "") {
  return String(name)
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .slice(0, 80);
}

export async function POST(request) {
  try {
    if (!IS_ADMISSION_FORM_OPEN) {
      return NextResponse.json(
        { error: "Admissions are currently closed." },
        { status: 403 }
      );
    }

    // Strict IP Rate Limit: 20 document uploads per 15 minutes
    const ip = getClientIp(request);
    const limit = checkRateLimit("admission_upload", ip, 20, 15 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Too many file uploads. Please wait ${Math.ceil(limit.retryAfterSec / 60)} minute(s) and try again.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSec) },
        }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const docType = String(formData.get("docType") || "").trim();

    const config = ALLOWED_DOC_TYPES[docType];
    if (!config) {
      return NextResponse.json(
        { error: "Invalid document category specified." },
        { status: 400 }
      );
    }

    if (!file || typeof file.arrayBuffer !== "function") {
      return NextResponse.json(
        { error: "Please select a valid file to upload." },
        { status: 400 }
      );
    }

    if (file.size < 512) {
      return NextResponse.json(
        { error: "File is too small or empty. Please upload a clear document." },
        { status: 400 }
      );
    }

    if (file.size > config.maxBytes) {
      const maxMb = Math.round(config.maxBytes / (1024 * 1024));
      return NextResponse.json(
        { error: `${config.label} must be smaller than ${maxMb} MB.` },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const detected = detectFileSignature(buffer.subarray(0, 16));

    if (!detected) {
      return NextResponse.json(
        {
          error: config.allowPdf
            ? "Only genuine JPG, PNG, WebP images or PDF files are allowed."
            : "Only genuine JPG, PNG, or WebP photos are allowed.",
        },
        { status: 400 }
      );
    }

    if (detected.mime === "application/pdf" && !config.allowPdf) {
      return NextResponse.json(
        { error: "Student Photo must be an image (JPG, PNG, or WebP), not a PDF." },
        { status: 400 }
      );
    }

    const supabase = getAdminSupabase();
    const randomId = crypto.randomUUID();
    const storagePath = `admissions/${ACTIVE_SESSION_NAME}/${docType}/${Date.now()}-${randomId}.${detected.ext}`;

    const { error: uploadError } = await supabase.storage
      .from("documents")
      .upload(storagePath, buffer, {
        contentType: detected.mime,
        upsert: false,
        cacheControl: "3600",
      });

    if (uploadError) {
      console.error("[API: Admission Upload] Storage error:", uploadError);
      return NextResponse.json(
        { error: "Could not store document securely. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      document: {
        type: docType,
        label: config.label,
        bucket: "documents",
        path: storagePath,
        mime_type: detected.mime,
        size_bytes: file.size,
        original_name: sanitizeOriginalFilename(file.name || `${docType}.${detected.ext}`),
        uploaded_at: new Date().toISOString(),
      },
    });
  } catch (err) {
    console.error("[API: Admission Upload] Exception:", err);
    return NextResponse.json(
      { error: "Upload failed due to a server error. Please try again." },
      { status: 500 }
    );
  }
}
