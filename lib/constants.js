export const DEFAULT_SCHOOL_ID = "00000000-0000-0000-0000-000000000001";
export const ACTIVE_SESSION_NAME = "2027-2028";

// Admission form is open by default; set NEXT_PUBLIC_ADMISSION_FORM_OPEN=false in env to pause
export const IS_ADMISSION_FORM_OPEN =
  process.env.NEXT_PUBLIC_ADMISSION_FORM_OPEN !== "false";

// Nursery-only admission mode (Verified live class UUID in public.classes)
export const NURSERY_ONLY_MODE =
  process.env.NEXT_PUBLIC_NURSERY_ONLY_MODE !== "false";
export const NURSERY_CLASS_ID = "53d44147-f89c-4850-b293-d5922b837fa2";
export const NURSERY_CLASS_NAME = "Nursery";
export const ALLOWED_CLASS_IDS = NURSERY_ONLY_MODE ? [NURSERY_CLASS_ID] : null;

export const SCAT_REGISTRATION_URL =
  process.env.NEXT_PUBLIC_SCAT_REGISTRATION_URL ||
  "https://www.misrupahi.com/scat?utm_source=admission_portal&utm_medium=cta&utm_campaign=scat_2026";

export const SCHOOL_HELPLINE_DISPLAY =
  process.env.NEXT_PUBLIC_SCHOOL_PHONE || "+91 93650 34877";

export const SCHOOL_HELPLINE_SECONDARY = "+91 60026 04537";

export const SCHOOL_HELPLINE_TEL = `tel:${SCHOOL_HELPLINE_DISPLAY.replace(/[^\d+]/g, "")}`;

export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export const CATEGORIES = ["General", "OBC", "MOBC", "SC", "ST", "EWS"];

export const RELIGIONS = [
  "Islam",
  "Hinduism",
  "Christianity",
  "Sikhism",
  "Buddhism",
  "Jainism",
  "Other"
];

export const GENDERS = [
  { id: "male", label: "Male" },
  { id: "female", label: "Female" },
  { id: "other", label: "Other" }
];

export const FALLBACK_CLASSES = [
  { id: "53d44147-f89c-4850-b293-d5922b837fa2", name: "Nursery", numeric_level: 1 },
  { id: "e2b03d1e-a059-4b6d-97ad-3e2162a6c02b", name: "LKG", numeric_level: 2 },
  { id: "5c837ecb-c75d-4d55-b551-745e46810726", name: "UKG", numeric_level: 3 },
  { id: "9140f6d2-1188-4b91-81a8-66e411e35e44", name: "Class 1", numeric_level: 4 },
  { id: "62b7c0f0-db2f-42a3-9dd7-67d6cd704cbc", name: "Class 2", numeric_level: 5 },
  { id: "8c7e8879-8cb0-4c69-8ddd-ca23d897ff2b", name: "Class 3", numeric_level: 6 },
  { id: "7b500c1f-839a-487b-93c8-79095410b5f4", name: "Class 4", numeric_level: 7 },
  { id: "47ab91b3-fe9e-414b-9a10-df446bbd35d7", name: "Class 5", numeric_level: 8 },
  { id: "de553916-a8a2-4368-b056-6ae5961e009f", name: "Class 6", numeric_level: 9 },
  { id: "3865c773-2f6e-4247-8113-3d6a988b5a51", name: "Class 7", numeric_level: 10 },
  { id: "454c98f9-c7d2-43ee-b4b4-d3b5747e98b8", name: "Class 8", numeric_level: 11 },
  { id: "006a1668-d47b-49fd-8cab-26ad151ba9d1", name: "Class 9", numeric_level: 12 },
  { id: "2a4a41cf-9dd3-4351-bde2-d5d6425fee92", name: "Class 10", numeric_level: 13 },
  { id: "1f3141ad-85b8-4a6b-a845-70a78bdf7e68", name: "Class 11 Science", numeric_level: 14 },
  { id: "59a581e0-4287-4c92-9e6c-3ece500428c1", name: "Class 11 Commerce", numeric_level: 14 },
  { id: "3f69960d-4528-4a25-878d-27623bc17984", name: "Class 11 Arts", numeric_level: 14 },
  { id: "962f7a10-8a5c-47a9-ba56-920a9e493575", name: "Class 12 Science", numeric_level: 15 },
  { id: "771824da-3e9f-42b1-bc0a-3c3d816b9a0e", name: "Class 12 Commerce", numeric_level: 15 },
  { id: "81455fcb-96a2-4f5e-95dc-efb54d8977c9", name: "Class 12 Arts", numeric_level: 15 },
];

export const ADMISSION_STEPS = [
  { id: 1, title: "Student Info", subtitle: "Name, DOB & Nursery" },
  { id: 2, title: "Parents & Contacts", subtitle: "Father & Mother info" },
  { id: 3, title: "Address Details", subtitle: "Residential address" },
  {
    id: 4,
    title: NURSERY_ONLY_MODE ? "Transport & Notes" : "Academic & Facilities",
    subtitle: NURSERY_ONLY_MODE ? "School Bus & Playgroup" : "Past school, Bus & Hostel",
  },
  { id: 5, title: "Review & Submit", subtitle: "Summary & Declaration" }
];
