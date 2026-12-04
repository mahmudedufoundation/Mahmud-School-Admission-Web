"use client";

import { jsPDF } from "jspdf";
import { SCHOOL_HELPLINE_DISPLAY } from "@/lib/constants";

async function getBase64ImageFromUrl(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function generateReceiptPdf(data) {
  if (!data) throw new Error("Application data is required to generate receipt.");

  const appNo = data.applicationNumber || "MIS-ADM-2027-0000";
  const cleanAppNo = appNo.replace(/[^a-zA-Z0-9_-]/g, "");
  const filename = `${cleanAppNo}_Receipt.pdf`;

  const formattedDate = data.createdAt
    ? new Date(data.createdAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

  const formattedTime = data.createdAt
    ? new Date(data.createdAt).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    : new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 12;

  // 1. Heritage Double Outer Border (Champagne & Burgundy)
  doc.setDrawColor(223, 212, 193);
  doc.setLineWidth(0.5);
  doc.rect(margin, margin, pageWidth - margin * 2, pageHeight - margin * 2);

  doc.setDrawColor(109, 29, 58); // Heritage Burgundy
  doc.setLineWidth(0.25);
  doc.rect(
    margin + 1.5,
    margin + 1.5,
    pageWidth - (margin + 1.5) * 2,
    pageHeight - (margin + 1.5) * 2
  );

  // 2. School Header
  const logoBase64 = await getBase64ImageFromUrl("/images/logo.png");
  if (logoBase64) {
    try {
      doc.addImage(logoBase64, "PNG", margin + 6, margin + 5, 18, 18);
    } catch (e) {
      console.warn("Could not render logo image to PDF:", e);
    }
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  doc.setTextColor(31, 32, 36); // Charcoal
  doc.text("MAHMUD INTERNATIONAL SCHOOL", 110, margin + 9, { align: "center" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(109, 29, 58); // Heritage Burgundy
  doc.text("NURTURING IMAN • SHAPING FUTURES • ISLAMIC & MODERN EDUCATION", 110, margin + 14, {
    align: "center",
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(82, 85, 94);
  doc.text("Rupahi Town, Near Block Development Office, Nagaon, Assam - 782125", 110, margin + 18.5, {
    align: "center",
  });
  doc.text(
    `Helpline: ${SCHOOL_HELPLINE_DISPLAY} • admissions@misrupahi.com • admission.misrupahi.com`,
    110,
    margin + 22.5,
    { align: "center" }
  );

  // Burgundy Divider Line
  doc.setDrawColor(109, 29, 58);
  doc.setLineWidth(0.6);
  doc.line(margin + 4, margin + 27, pageWidth - margin - 4, margin + 27);

  // 3. Document Title Banner
  doc.setFillColor(243, 238, 229); // Heritage Pearl
  doc.setDrawColor(223, 212, 193);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin + 4, margin + 30, pageWidth - margin * 2 - 8, 11, 1.5, 1.5, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(31, 32, 36);
  doc.text("STUDENT ADMISSION REGISTRATION ACKNOWLEDGMENT SLIP", 105, margin + 36, {
    align: "center",
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(82, 85, 94);
  doc.text("ACADEMIC SESSION 2027–2028 • PROVISIONAL ONLINE REGISTRATION", 105, margin + 39.5, {
    align: "center",
  });

  // 4. Highlighted Reference Box
  const refBoxY = margin + 44;
  doc.setFillColor(250, 247, 242);
  doc.setDrawColor(109, 29, 58);
  doc.setLineWidth(0.45);
  doc.roundedRect(margin + 4, refBoxY, pageWidth - margin * 2 - 8, 22, 1.5, 1.5, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(82, 85, 94);
  doc.text("APPLICATION REFERENCE NUMBER", 105, refBoxY + 5.5, { align: "center" });

  doc.setFont("courier", "bold");
  doc.setFontSize(16);
  doc.setTextColor(109, 29, 58);
  doc.text(appNo, 105, refBoxY + 12.5, { align: "center" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(5, 150, 105);
  doc.text("STATUS: APPLICATION RECEIVED (UNDER VERIFICATION)", 105, refBoxY + 18, {
    align: "center",
  });

  // 5. Applicant Details
  const detailsY = margin + 70;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(47, 59, 89); // Midnight Slate
  doc.text("1. APPLICANT & GUARDIAN DETAILS", margin + 6, detailsY);

  doc.setDrawColor(223, 212, 193);
  doc.setLineWidth(0.3);
  doc.line(margin + 6, detailsY + 2, pageWidth - margin - 6, detailsY + 2);

  const wingDisplay = data.wingStage
    ? `${data.className} (${data.wingStage})`
    : data.className || "Iqra Wing";

  const whatsappSummary =
    data.whatsappNumber && data.secondaryWhatsappNumber
      ? `${data.whatsappNumber} / ${data.secondaryWhatsappNumber}`
      : data.contactPhone || "N/A";

  const rows = [
    { label: "Student Full Name", value: data.studentName || "N/A" },
    { label: "Admission Wing", value: `${wingDisplay} • Session 2027-2028` },
    { label: "Parent / Guardian Name", value: data.fatherName || "Parent / Guardian" },
    { label: "Registered WhatsApp / Phone", value: whatsappSummary },
    { label: "Residential Location", value: `${data.city || "Rupahi, Nagaon"}, Assam` },
    { label: "Registration Date & Time", value: `${formattedDate} at ${formattedTime}` },
  ];

  let currentY = detailsY + 7;
  rows.forEach((row, idx) => {
    if (idx % 2 === 0) {
      doc.setFillColor(250, 247, 242);
      doc.rect(margin + 6, currentY - 3.5, pageWidth - margin * 2 - 12, 7, "F");
    }

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(82, 85, 94);
    doc.text(row.label, margin + 9, currentY + 1);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(31, 32, 36);
    doc.text(row.value, margin + 68, currentY + 1);

    currentY += 7;
  });

  // 6. Required Documents
  const nextY = currentY + 4;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(47, 59, 89);
  doc.text("2. REQUIRED DOCUMENTS FOR CAMPUS VERIFICATION", margin + 6, nextY);

  doc.setDrawColor(223, 212, 193);
  doc.setLineWidth(0.3);
  doc.line(margin + 6, nextY + 2, pageWidth - margin - 6, nextY + 2);

  const isPrePrimary =
    typeof data.isPrePrimary === "boolean"
      ? data.isPrePrimary
      : /iqra|genesis|nursery|lkg/i.test(String(data.className || ""));

  const docList = isPrePrimary
    ? [
        "Original Birth Certificate (issued by Municipal Corporation / Registrar / Panchayat)",
        "Recent passport-size color photographs (4 copies of child, 1 copy each of parents)",
        "Aadhaar Card copies of Student, Father & Mother (Originals for verification)",
        "Child Immunization / Health Card (if available)",
      ]
    : [
        "Original Birth Certificate (issued by Municipal Corporation / Registrar / Panchayat)",
        "Recent passport-size color photographs (4 copies of student, 1 copy each of parents)",
        "Original Transfer Certificate (TC) countersigned by authority (for Class 2 and above)",
        "Previous Academic Year Marksheet / Report Card from recognized school",
        "Aadhaar Card copies of Student, Father & Mother (Originals for verification)",
      ];

  let docY = nextY + 7;
  docList.forEach((item, i) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(109, 29, 58);
    doc.text(`${i + 1}.`, margin + 8, docY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(31, 32, 36);
    doc.text(item, margin + 14, docY);

    docY += 5.5;
  });

  // 7. Notice Box
  const noticeY = docY + 4;
  doc.setFillColor(243, 238, 229);
  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin + 6, noticeY, pageWidth - margin * 2 - 12, 16, 1.5, 1.5, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(109, 29, 58);
  doc.text("IMPORTANT NOTICE FOR PARENTS & GUARDIANS", margin + 9, noticeY + 4.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(31, 32, 36);
  doc.text(
    "1. This slip serves as official proof of your online registration submission.",
    margin + 9,
    noticeY + 8.5
  );
  doc.text(
    "2. The Admissions Office will contact you within 2–3 business days with an interaction date.",
    margin + 9,
    noticeY + 12
  );

  // 8. Signature Blocks
  const sigY = pageHeight - margin - 34;

  doc.setDrawColor(160, 150, 135);
  doc.setLineWidth(0.3);
  doc.line(margin + 12, sigY + 12, margin + 65, sigY + 12);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(82, 85, 94);
  doc.text("Signature of Parent / Guardian", margin + 18, sigY + 16);

  doc.line(pageWidth - margin - 65, sigY + 12, pageWidth - margin - 12, sigY + 12);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(31, 32, 36);
  doc.text("Authorized Admissions Officer", pageWidth - margin - 60, sigY + 16);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(82, 85, 94);
  doc.text("Mahmud International School", pageWidth - margin - 58, sigY + 19.5);

  // 9. Footer
  const footerY = pageHeight - margin - 6;
  doc.setDrawColor(223, 212, 193);
  doc.setLineWidth(0.3);
  doc.line(margin + 4, footerY - 2, pageWidth - margin - 4, footerY - 2);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(82, 85, 94);
  doc.text(
    "Generated via Mahmud International School Admissions Portal • admission.misrupahi.com",
    105,
    footerY + 1.5,
    { align: "center" }
  );

  const blob = doc.output("blob");
  const file =
    typeof File !== "undefined"
      ? new File([blob], filename, { type: "application/pdf" })
      : null;
  const dataUri = doc.output("datauristring");

  const download = () => {
    if (typeof window === "undefined") return;

    const isMobile =
      typeof navigator !== "undefined" &&
      /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile) {
      try {
        const form = document.createElement("form");
        form.method = "POST";
        form.action = "/api/download/pdf";
        form.style.display = "none";

        const base64Input = document.createElement("input");
        base64Input.type = "hidden";
        base64Input.name = "base64";
        base64Input.value = dataUri.includes(",") ? dataUri.split(",")[1] : dataUri;
        form.appendChild(base64Input);

        const filenameInput = document.createElement("input");
        filenameInput.type = "hidden";
        filenameInput.name = "filename";
        filenameInput.value = filename;
        form.appendChild(filenameInput);

        document.body.appendChild(form);
        form.submit();

        setTimeout(() => {
          if (form.parentNode) form.parentNode.removeChild(form);
        }, 3000);
        return;
      } catch (e) {
        console.warn("Mobile form POST fallback to blob link:", e);
      }
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 1000);
  };

  return { pdf: doc, blob, file, filename, dataUri, download };
}
