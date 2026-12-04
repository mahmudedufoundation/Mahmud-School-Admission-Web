import { NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import {
  DEFAULT_SCHOOL_ID,
  ACTIVE_SESSION_NAME,
  IS_ADMISSION_FORM_OPEN,
  EARLY_WINGS_ONLY_MODE,
  formatClassDisplayName,
} from "@/lib/constants";

function generateApplicationNumber() {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `MIS-ADM-2027-${randomSuffix}`;
}

function cleanText(val, maxLen = 120) {
  if (val === null || val === undefined) return "";
  return String(val)
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLen);
}

function isValidEmail(email) {
  if (!email) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function sanitizeDocuments(rawDocs, { studentAadhaar, fatherAadhaar, motherAadhaar }) {
  const allowedTypes = new Set([
    "student_photo",
    "birth_certificate",
    "aadhaar_card",
    "father_aadhaar_card",
    "mother_aadhaar_card",
  ]);
  const prefix = `admissions/${ACTIVE_SESSION_NAME}/`;

  const cleaned = Array.isArray(rawDocs)
    ? rawDocs
        .filter(
          (doc) =>
            doc &&
            typeof doc === "object" &&
            allowedTypes.has(doc.type) &&
            typeof doc.path === "string" &&
            doc.path.startsWith(prefix) &&
            !doc.path.includes("..")
        )
        .slice(0, 6)
        .map((doc) => ({
          type: doc.type,
          label: cleanText(doc.label || doc.type, 50),
          bucket: "documents",
          path: doc.path,
          mime_type: cleanText(doc.mime_type || "", 50),
          size_bytes: Number(doc.size_bytes) || 0,
          original_name: cleanText(doc.original_name || "", 80),
          uploaded_at: doc.uploaded_at || new Date().toISOString(),
          ...(doc.type === "aadhaar_card" && studentAadhaar
            ? { aadhaar_number: studentAadhaar }
            : {}),
          ...(doc.type === "father_aadhaar_card" && fatherAadhaar
            ? { aadhaar_number: fatherAadhaar }
            : {}),
          ...(doc.type === "mother_aadhaar_card" && motherAadhaar
            ? { aadhaar_number: motherAadhaar }
            : {}),
        }))
    : [];

  return cleaned;
}

export async function POST(request) {
  try {
    if (!IS_ADMISSION_FORM_OPEN) {
      return NextResponse.json(
        {
          error:
            "Regular online admissions for Session 2027–2028 are currently paused. Please register for SCAT 2026 at https://www.misrupahi.com/scat.",
        },
        { status: 403 }
      );
    }

    // Strict IP Rate Limit: max 5 admission submissions per 15 minutes
    const ip = getClientIp(request);
    const limit = checkRateLimit("admission_submit", ip, 5, 15 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Too many applications submitted from this network. Please wait ${Math.ceil(limit.retryAfterSec / 60)} minute(s) and try again.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSec) },
        }
      );
    }

    const body = await request.json();

    // Anti-bot honeypot trap
    if (body.website_url && String(body.website_url).trim().length > 0) {
      return NextResponse.json(
        { error: "Invalid form submission detected." },
        { status: 400 }
      );
    }

    const supabase = getAdminSupabase();

    const first_name = cleanText(body.first_name, 60);
    const last_name = cleanText(body.last_name, 60);
    const date_of_birth = cleanText(body.date_of_birth, 15);
    const gender = cleanText(body.gender, 15).toLowerCase();
    const blood_group = cleanText(body.blood_group, 10) || null;
    const category = cleanText(body.category, 20) || "General";
    const applying_for_class_id = cleanText(body.applying_for_class_id, 60);

    // Required 12-digit Aadhaar numbers for Student, Father & Mother
    const student_aadhaar_number = String(body.student_aadhaar_number || "").replace(/\D/g, "");
    if (!/^\d{12}$/.test(student_aadhaar_number)) {
      return NextResponse.json(
        { error: "Student's 12-digit Aadhaar Card Number is required." },
        { status: 400 }
      );
    }

    const father_aadhaar_number = String(body.father_aadhaar_number || "").replace(/\D/g, "");
    if (!/^\d{12}$/.test(father_aadhaar_number)) {
      return NextResponse.json(
        { error: "Father's 12-digit Aadhaar Card Number is required." },
        { status: 400 }
      );
    }

    const mother_aadhaar_number = String(body.mother_aadhaar_number || "").replace(/\D/g, "");
    if (!/^\d{12}$/.test(mother_aadhaar_number)) {
      return NextResponse.json(
        { error: "Mother's 12-digit Aadhaar Card Number is required." },
        { status: 400 }
      );
    }

    const father_name = cleanText(body.father_name, 80);
    const father_phone = cleanText(body.father_phone, 20);
    const father_email = cleanText(body.father_email, 100);
    const father_occupation = cleanText(body.father_occupation, 80);
    const mother_name = cleanText(body.mother_name, 80);
    const mother_phone = cleanText(body.mother_phone, 20);
    const mother_email = cleanText(body.mother_email, 100);
    const mother_occupation = cleanText(body.mother_occupation, 80);
    const whatsapp_number = String(body.whatsapp_number || "")
      .replace(/\D/g, "")
      .slice(-10);
    const secondary_whatsapp_number = String(body.secondary_whatsapp_number || "")
      .replace(/\D/g, "")
      .slice(-10);
    const guardian_name = cleanText(body.guardian_name, 80);
    const guardian_phone = cleanText(body.guardian_phone, 20);
    const primary_contact = cleanText(body.primary_contact, 20) || "father";

    const address = cleanText(body.address, 250);
    const city = cleanText(body.city, 80);
    const district = cleanText(body.district, 80);
    const state = cleanText(body.state, 60) || "Assam";
    const pin_code = cleanText(body.pin_code, 10);

    const prev_school_name = cleanText(body.prev_school_name, 120);
    const prev_class = cleanText(body.prev_class, 40);
    const requires_transport = !!body.requires_transport;
    const transport_pickup_location = cleanText(body.transport_pickup_location, 120);
    const requires_hostel = !!body.requires_hostel;

    const safeDocuments = sanitizeDocuments(body.documents, {
      studentAadhaar: student_aadhaar_number,
      fatherAadhaar: father_aadhaar_number,
      motherAadhaar: mother_aadhaar_number,
    });
    const photoDoc = safeDocuments.find((d) => d.type === "student_photo");
    const safePhotoPath = photoDoc ? photoDoc.path : null;

    // Require uploaded Aadhaar cards for Student, Father & Mother
    if (!safeDocuments.some((d) => d.type === "aadhaar_card")) {
      return NextResponse.json(
        { error: "Please upload Student's Aadhaar Card image or PDF." },
        { status: 400 }
      );
    }
    if (!safeDocuments.some((d) => d.type === "father_aadhaar_card")) {
      return NextResponse.json(
        { error: "Please upload Father's Aadhaar Card image or PDF." },
        { status: 400 }
      );
    }
    if (!safeDocuments.some((d) => d.type === "mother_aadhaar_card")) {
      return NextResponse.json(
        { error: "Please upload Mother's Aadhaar Card image or PDF." },
        { status: 400 }
      );
    }

    // Required field validation
    if (!first_name || !last_name || !date_of_birth || !gender || !applying_for_class_id) {
      return NextResponse.json(
        { error: "Student name, date of birth, gender, and wing selection are required." },
        { status: 400 }
      );
    }

    if (!["male", "female", "other"].includes(gender)) {
      return NextResponse.json({ error: "Please select a valid gender." }, { status: 400 });
    }

    if (!isValidEmail(father_email)) {
      return NextResponse.json(
        { error: "Please enter a valid Father's email address or leave it blank." },
        { status: 400 }
      );
    }

    if (!isValidEmail(mother_email)) {
      return NextResponse.json(
        { error: "Please enter a valid Mother's email address or leave it blank." },
        { status: 400 }
      );
    }

    // Validate Mother's phone if provided
    const motherDigits = mother_phone.replace(/\D/g, "");
    if (motherDigits.length > 0 && (motherDigits.length < 10 || !/^[6-9]\d{9}$/.test(motherDigits.slice(-10)))) {
      return NextResponse.json(
        { error: "Mother's mobile number must be a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    // 1. Validate class dynamically against live public.classes
    const { data: targetClass, error: classLookupError } = await supabase
      .from("classes")
      .select("id, name, wing_name, stage_label, is_admission_open, is_pre_primary")
      .eq("id", applying_for_class_id)
      .eq("school_id", DEFAULT_SCHOOL_ID)
      .maybeSingle();

    if (classLookupError || !targetClass) {
      return NextResponse.json(
        { error: "Selected admission wing or class was not found. Please refresh and try again." },
        { status: 400 }
      );
    }

    if (EARLY_WINGS_ONLY_MODE && !targetClass.is_admission_open) {
      return NextResponse.json(
        {
          error:
            "Online admission is open for Iqra Wing, Genesis Wing, and Prism Wing (Class I–III). For higher classes, please register for SCAT 2026 at https://www.misrupahi.com/scat.",
        },
        { status: 400 }
      );
    }

    // 2. Strict DOB validation
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date_of_birth)) {
      return NextResponse.json(
        { error: "Please select a complete Day, Month, and Year for Date of Birth." },
        { status: 400 }
      );
    }

    const parsedDob = new Date(`${date_of_birth}T00:00:00Z`);
    const sessionRefDate = new Date("2027-03-31T00:00:00Z");
    const ageYears =
      (sessionRefDate.getTime() - parsedDob.getTime()) / (1000 * 60 * 60 * 24 * 365.25);

    if (Number.isNaN(parsedDob.getTime()) || parsedDob > new Date() || ageYears < 2 || ageYears > 15) {
      return NextResponse.json(
        {
          error:
            "Please check the child's Date of Birth. Child must be between 2 and 15 years old as of 31 March 2027.",
        },
        { status: 400 }
      );
    }

    // 3. Validate primary 10-digit Indian mobile, 2 WhatsApp numbers & 6-digit PIN
    const primaryPhoneDigits = String(
      father_phone || mother_phone || guardian_phone || ""
    ).replace(/\D/g, "");
    const normalizedPhone10 = primaryPhoneDigits.slice(-10);

    if (primaryPhoneDigits.length < 10 || !/^[6-9]\d{9}$/.test(normalizedPhone10)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9)." },
        { status: 400 }
      );
    }

    if (!/^[6-9]\d{9}$/.test(whatsapp_number)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Primary WhatsApp Number (WhatsApp No. 1)." },
        { status: 400 }
      );
    }

    if (!/^[6-9]\d{9}$/.test(secondary_whatsapp_number)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Secondary WhatsApp Number (WhatsApp No. 2)." },
        { status: 400 }
      );
    }

    if (!address || !city || !/^\d{6}$/.test(pin_code)) {
      return NextResponse.json(
        { error: "Please enter a complete home address, town/city, and a valid 6-digit PIN code." },
        { status: 400 }
      );
    }

    if (requires_transport && !transport_pickup_location) {
      return NextResponse.json(
        { error: "Please enter the preferred pickup point for school bus transport." },
        { status: 400 }
      );
    }

    // 4. Resolve exact 2027-2028 Academic Session
    let targetSessionId = null;
    const { data: namedSession } = await supabase
      .from("academic_sessions")
      .select("id")
      .eq("school_id", DEFAULT_SCHOOL_ID)
      .eq("name", ACTIVE_SESSION_NAME)
      .limit(1);

    if (namedSession && namedSession.length > 0) {
      targetSessionId = namedSession[0].id;
    } else {
      const { data: activeSession } = await supabase
        .from("academic_sessions")
        .select("id")
        .eq("school_id", DEFAULT_SCHOOL_ID)
        .eq("is_active", true)
        .limit(1);
      targetSessionId = activeSession?.[0]?.id || "7c39068e-d826-48c3-b663-a6310da8e6ed";
    }

    // 5. Duplicate submission guard
    const { data: existingApps } = await supabase
      .from("admission_applications")
      .select(
        "application_number, father_phone, mother_phone, guardian_phone, whatsapp_number, secondary_whatsapp_number"
      )
      .eq("school_id", DEFAULT_SCHOOL_ID)
      .eq("academic_session_id", targetSessionId)
      .ilike("first_name", first_name)
      .ilike("last_name", last_name)
      .eq("date_of_birth", date_of_birth)
      .limit(5);

    const duplicateMatch = (existingApps || []).find((app) => {
      const phones = [
        app.father_phone,
        app.mother_phone,
        app.guardian_phone,
        app.whatsapp_number,
        app.secondary_whatsapp_number,
      ]
        .filter(Boolean)
        .map((p) => String(p).replace(/\D/g, ""));
      return phones.some((p) => p.endsWith(normalizedPhone10) || p.endsWith(whatsapp_number));
    });

    if (duplicateMatch) {
      return NextResponse.json(
        {
          error: `An application for ${first_name} ${last_name} is already registered under reference number ${duplicateMatch.application_number}. Please use 'Track Status' in the top bar.`,
          existingApplicationNumber: duplicateMatch.application_number,
        },
        { status: 409 }
      );
    }

    const isPrePrimary = !!targetClass.is_pre_primary;

    // 6. Insert into admission_applications
    // Supports optional student_aadhaar_number column gracefully while always saving it in documents JSONB
    const basePayload = {
      school_id: DEFAULT_SCHOOL_ID,
      academic_session_id: targetSessionId,
      applying_for_class_id: targetClass.id,
      first_name,
      last_name,
      date_of_birth,
      gender,
      blood_group,
      nationality: "Indian",
      religion: "Islam",
      category,
      photo_url: safePhotoPath,
      father_name: father_name || null,
      father_phone: father_phone || null,
      father_email: father_email || null,
      father_occupation: father_occupation || null,
      mother_name: mother_name || null,
      mother_phone: mother_phone || null,
      mother_email: mother_email || null,
      mother_occupation: mother_occupation || null,
      guardian_name: guardian_name || null,
      guardian_phone: guardian_phone || null,
      primary_contact,
      address,
      city,
      district: district || null,
      state,
      pin_code,
      prev_school_name: prev_school_name || null,
      prev_class: isPrePrimary ? null : prev_class || null,
      prev_score_percentage: null,
      requires_transport,
      transport_pickup_location: requires_transport ? transport_pickup_location : null,
      requires_hostel: isPrePrimary ? false : requires_hostel,
      documents: safeDocuments,
      status: "submitted",
      student_aadhaar_number,
      father_aadhaar_number,
      mother_aadhaar_number,
      whatsapp_number,
      secondary_whatsapp_number,
    };

    let inserted = null;
    let insertError = null;
    let payloadToUse = { ...basePayload };

    for (let attempt = 0; attempt < 5; attempt++) {
      const appNumber = generateApplicationNumber();
      const res = await supabase
        .from("admission_applications")
        .insert({ ...payloadToUse, application_number: appNumber })
        .select("id, application_number, created_at")
        .single();

      if (!res.error) {
        inserted = res.data;
        insertError = null;
        break;
      }

      // If standalone student_aadhaar_number column doesn't exist yet in DB, fall back seamlessly (still stored in documents JSONB!)
      if (
        payloadToUse.student_aadhaar_number !== undefined &&
        (res.error.code === "PGRST204" ||
          res.error.code === "42703" ||
          String(res.error.message || "").includes("student_aadhaar_number"))
      ) {
        delete payloadToUse.student_aadhaar_number;
        continue;
      }

      insertError = res.error;
      if (res.error.code !== "23505") break;
    }

    if (insertError || !inserted) {
      console.error("[API: Admission Submit] Database insert error:", insertError);
      return NextResponse.json(
        { error: insertError?.message || "Failed to record admission application." },
        { status: 500 }
      );
    }

    const brandedClassName = formatClassDisplayName(targetClass);

    return NextResponse.json({
      success: true,
      applicationNumber: inserted.application_number,
      applicationId: inserted.id,
      createdAt: inserted.created_at,
      className: brandedClassName,
      wingStage: targetClass.stage_label || targetClass.wing_name || "",
      isPrePrimary,
      sessionName: ACTIVE_SESSION_NAME,
      documentsCount: safeDocuments.length,
      message: `${brandedClassName} admission application submitted successfully!`,
    });
  } catch (err) {
    console.error("[API: Admission Submit] Internal exception:", err);
    return NextResponse.json(
      { error: err.message || "Internal server error occurred." },
      { status: 500 }
    );
  }
}
