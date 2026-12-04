export const DEFAULT_SCHOOL_ID = "00000000-0000-0000-0000-000000000001";
export const ACTIVE_SESSION_NAME = "2027-2028";

// Admission form is open by default; set NEXT_PUBLIC_ADMISSION_FORM_OPEN=false in env to pause
export const IS_ADMISSION_FORM_OPEN =
  process.env.NEXT_PUBLIC_ADMISSION_FORM_OPEN !== "false";

// Early & Lower Primary admission mode: Iqra Wing, Genesis Wing & Prism Wing (Class I–III)
export const EARLY_WINGS_ONLY_MODE =
  process.env.NEXT_PUBLIC_NURSERY_ONLY_MODE !== "false";
// Keep legacy aliases exported for compatibility
export const PRE_PRIMARY_ONLY_MODE = EARLY_WINGS_ONLY_MODE;
export const NURSERY_ONLY_MODE = EARLY_WINGS_ONLY_MODE;

// Verified live class UUIDs in public.classes
export const IQRA_WING_CLASS_ID = "53d44147-f89c-4850-b293-d5922b837fa2";
export const GENESIS_WING_CLASS_ID = "e2b03d1e-a059-4b6d-97ad-3e2162a6c02b";
export const CLASS_1_ID = "9140f6d2-1188-4b91-81a8-66e411e35e44";
export const CLASS_2_ID = "62b7c0f0-db2f-42a3-9dd7-67d6cd704cbc";
export const CLASS_3_ID = "8c7e8879-8cb0-4c69-8ddd-ca23d897ff2b";

// Legacy single-class aliases
export const NURSERY_CLASS_ID = IQRA_WING_CLASS_ID;
export const NURSERY_CLASS_NAME = "Iqra Wing";

// Pre-Primary Wings (2 Classes before Class I)
export const PRE_PRIMARY_WINGS = [
  {
    id: IQRA_WING_CLASS_ID,
    name: "Iqra Wing",
    shortLabel: "Iqra Wing",
    wingName: "Iqra Wing",
    dbName: "Nursery",
    numeric_level: 1,
    isPrePrimary: true,
    stageLabel: "Pre-Primary Year 1",
    ageLabel: "Age 3 to 4 Years",
    minAgeShort: "3+ Years",
    timing: "08:30 AM – 12:30 PM",
    summary:
      "First step into schooling — English phonics, early numbers, daily Duas, Adab & Noorani Qaida basics.",
  },
  {
    id: GENESIS_WING_CLASS_ID,
    name: "Genesis Wing",
    shortLabel: "Genesis Wing",
    wingName: "Genesis Wing",
    dbName: "LKG",
    numeric_level: 2,
    isPrePrimary: true,
    stageLabel: "Pre-Primary Year 2",
    ageLabel: "Age 4 to 5 Years",
    minAgeShort: "4+ Years",
    timing: "08:30 AM – 01:15 PM",
    summary:
      "Class I readiness — early reading, writing, numeracy, Arabic literacy & Islamic etiquette.",
  },
];

// Lower Primary Wing — Prism Wing (Class I to Class III)
export const LOWER_PRIMARY_CLASSES = [
  {
    id: CLASS_1_ID,
    name: "Prism Wing — Class I",
    shortLabel: "Class I",
    wingName: "Prism Wing",
    dbName: "Class 1",
    numeric_level: 4,
    isPrePrimary: false,
    stageLabel: "Prism Wing · Primary",
    ageLabel: "Age 6+ Years",
    minAgeShort: "6+ Years",
    timing: "08:30 AM – 02:15 PM",
    summary: "Foundational English, Mathematics, EVS, Islamic Studies & Nazra Qur'an.",
  },
  {
    id: CLASS_2_ID,
    name: "Prism Wing — Class II",
    shortLabel: "Class II",
    wingName: "Prism Wing",
    dbName: "Class 2",
    numeric_level: 5,
    isPrePrimary: false,
    stageLabel: "Prism Wing · Primary",
    ageLabel: "Age 7+ Years",
    minAgeShort: "7+ Years",
    timing: "08:30 AM – 02:15 PM",
    summary: "Structured language fluency, arithmetic, science curiosity & Nazra Qur'an.",
  },
  {
    id: CLASS_3_ID,
    name: "Prism Wing — Class III",
    shortLabel: "Class III",
    wingName: "Prism Wing",
    dbName: "Class 3",
    numeric_level: 6,
    isPrePrimary: false,
    stageLabel: "Prism Wing · Primary",
    ageLabel: "Age 8+ Years",
    minAgeShort: "8+ Years",
    timing: "08:30 AM – 02:15 PM",
    summary: "Core academics, early computer literacy, character building & Quantum Wing readiness.",
  },
];

// All open classes on this portal (Iqra Wing, Genesis Wing & Prism Wing Class I–III)
export const OPEN_ADMISSION_CLASSES = [
  ...PRE_PRIMARY_WINGS,
  ...LOWER_PRIMARY_CLASSES,
];

export const ALLOWED_CLASS_IDS = EARLY_WINGS_ONLY_MODE
  ? OPEN_ADMISSION_CLASSES.map((c) => c.id)
  : null;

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
  "Other",
];

export const GENDERS = [
  { id: "male", label: "Boy" },
  { id: "female", label: "Girl" },
  { id: "other", label: "Other" },
];

export const FALLBACK_CLASSES = [
  { id: IQRA_WING_CLASS_ID, name: "Iqra Wing", numeric_level: 1 },
  { id: GENESIS_WING_CLASS_ID, name: "Genesis Wing", numeric_level: 2 },
  { id: CLASS_1_ID, name: "Prism Wing — Class I", numeric_level: 4 },
  { id: CLASS_2_ID, name: "Prism Wing — Class II", numeric_level: 5 },
  { id: CLASS_3_ID, name: "Prism Wing — Class III", numeric_level: 6 },
  { id: "7b500c1f-839a-487b-93c8-79095410b5f4", name: "Quantum Wing — Class IV", numeric_level: 7 },
  { id: "47ab91b3-fe9e-414b-9a10-df446bbd35d7", name: "Quantum Wing — Class V", numeric_level: 8 },
  { id: "de553916-a8a2-4368-b056-6ae5961e009f", name: "Foundation Wing — Class VI", numeric_level: 9 },
  { id: "3865c773-2f6e-4247-8113-3d6a988b5a51", name: "Foundation Wing — Class VII", numeric_level: 10 },
  { id: "454c98f9-c7d2-43ee-b4b4-d3b5747e98b8", name: "Foundation Wing — Class VIII", numeric_level: 11 },
  { id: "006a1668-d47b-49fd-8cab-26ad151ba9d1", name: "Class IX", numeric_level: 12 },
  { id: "2a4a41cf-9dd3-4351-bde2-d5d6425fee92", name: "Class X", numeric_level: 13 },
  { id: "1f3141ad-85b8-4a6b-a845-70a78bdf7e68", name: "MIS Ignite Wing — Class XI Science", numeric_level: 14 },
  { id: "3f69960d-4528-4a25-878d-27623bc17984", name: "MIS Ignite Wing — Class XI Arts", numeric_level: 14 },
  { id: "962f7a10-8a5c-47a9-ba56-920a9e493575", name: "MIS Ignite Wing — Class XII Science", numeric_level: 15 },
  { id: "81455fcb-96a2-4f5e-95dc-efb54d8977c9", name: "MIS Ignite Wing — Class XII Arts", numeric_level: 15 },
];

export const ACADEMIC_WING_MATRIX = [
  {
    wing: "Iqra Wing",
    level: "Pre-Primary Year 1",
    age: "3+ Years",
    timing: "08:30 AM – 12:30 PM",
    focus: "English phonics, early numbers, daily Duas, Adab & Noorani Qaida basics",
    openNow: true,
  },
  {
    wing: "Genesis Wing",
    level: "Pre-Primary Year 2",
    age: "4+ Years",
    timing: "08:30 AM – 01:15 PM",
    focus: "Reading, writing, early numeracy, Arabic reading & Class I readiness",
    openNow: true,
  },
  {
    wing: "Prism Wing",
    level: "Class I – Class III",
    age: "6+ to 8 Years",
    timing: "08:30 AM – 02:15 PM",
    focus: "Core English, Mathematics, EVS, early computer literacy & Nazra Qur'an",
    openNow: true,
  },
  {
    wing: "Quantum Wing",
    level: "Class IV – Class V",
    age: "9+ to 10 Years",
    timing: "08:30 AM – 02:45 PM",
    focus: "Languages, Maths, Science, AI & Robotics literacy with Islamic values",
    openNow: false,
  },
  {
    wing: "Foundation Wing",
    level: "Class VI – Class VIII",
    age: "11+ to 13 Years",
    timing: "08:30 AM – 03:15 PM",
    focus: "STEM conceptual mastery, Olympiad / NTSE foundation & ethical discipline",
    openNow: false,
  },
  {
    wing: "Secondary & MIS Ignite Wing",
    level: "Class IX – XII (Science & Arts)",
    age: "14+ to 17 Years",
    timing: "08:30 AM – 03:30 PM",
    focus: "Board excellence integrated with NEET, JEE, UPSC & APSC coaching",
    openNow: false,
  },
  {
    wing: "Hifz-ul-Qur'an",
    level: "Spiritual & Modern Track",
    age: "Eligible Ages",
    timing: "Structured Schedule",
    focus: "Memorization of the Holy Qur'an paired with modern English-medium schooling",
    openNow: false,
  },
];

export function formatClassDisplayName(row) {
  if (!row) return "Iqra Wing";
  const rawName = String(row.name || "").trim();
  const wing = String(row.wing_name || "").trim();

  if (row.is_pre_primary || !wing || wing.toLowerCase() === rawName.toLowerCase()) {
    return rawName || wing || "Iqra Wing";
  }

  const romanMap = {
    "Class 1": "Class I",
    "Class 2": "Class II",
    "Class 3": "Class III",
    "Class 4": "Class IV",
    "Class 5": "Class V",
    "Class 6": "Class VI",
    "Class 7": "Class VII",
    "Class 8": "Class VIII",
  };
  const prettyName = romanMap[rawName] || rawName;
  return `${wing} — ${prettyName}`;
}

export function getBrandedClassName(classId, dbName = "") {
  const matched = OPEN_ADMISSION_CLASSES.find((c) => c.id === classId);
  if (matched) return matched.name;

  const lower = String(dbName || "").trim().toLowerCase();
  if (lower === "nursery") return "Iqra Wing";
  if (lower === "lkg") return "Genesis Wing";
  if (lower === "class 1") return "Prism Wing — Class I";
  if (lower === "class 2") return "Prism Wing — Class II";
  if (lower === "class 3") return "Prism Wing — Class III";
  if (lower === "class 4") return "Quantum Wing — Class IV";
  if (lower === "class 5") return "Quantum Wing — Class V";
  if (lower === "class 6") return "Foundation Wing — Class VI";
  if (lower === "class 7") return "Foundation Wing — Class VII";
  if (lower === "class 8") return "Foundation Wing — Class VIII";
  return dbName || "Iqra Wing";
}

// Simplified 3-step parent-friendly form flow
export const ADMISSION_STEPS = [
  { id: 1, title: "Wing & Child", subtitle: "Select wing & child info" },
  { id: 2, title: "Parent & Address", subtitle: "Contact, home & bus" },
  { id: 3, title: "Review & Submit", subtitle: "Check & confirm" },
];
