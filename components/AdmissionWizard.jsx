"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Loader2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Bus,
  Upload,
  FileText,
  Camera,
  Trash2,
  ShieldCheck,
} from "lucide-react";
import {
  BLOOD_GROUPS,
  CATEGORIES,
  GENDERS,
  OPEN_ADMISSION_CLASSES,
  IQRA_WING_CLASS_ID,
  SCAT_REGISTRATION_URL,
  getBrandedClassName,
} from "@/lib/constants";
import confetti from "canvas-confetti";

const MONTHS = [
  { value: "01", label: "January", short: "Jan" },
  { value: "02", label: "February", short: "Feb" },
  { value: "03", label: "March", short: "Mar" },
  { value: "04", label: "April", short: "Apr" },
  { value: "05", label: "May", short: "May" },
  { value: "06", label: "June", short: "Jun" },
  { value: "07", label: "July", short: "Jul" },
  { value: "08", label: "August", short: "Aug" },
  { value: "09", label: "September", short: "Sep" },
  { value: "10", label: "October", short: "Oct" },
  { value: "11", label: "November", short: "Nov" },
  { value: "12", label: "December", short: "Dec" },
];

// Sensible birth years for Pre-Primary to Class III (2024 down to 2015)
const BIRTH_YEARS = Array.from({ length: 10 }, (_, i) => String(2024 - i));

const DOCUMENT_SLOTS = [
  {
    type: "aadhaar_card",
    label: "Student's Aadhaar Card",
    hint: "JPG / PNG / PDF · Max 3 MB",
    accept: "image/jpeg,image/png,image/webp,application/pdf",
    maxBytes: 3 * 1024 * 1024,
    isPhoto: false,
    required: true,
  },
  {
    type: "father_aadhaar_card",
    label: "Father's Aadhaar Card",
    hint: "JPG / PNG / PDF · Max 3 MB",
    accept: "image/jpeg,image/png,image/webp,application/pdf",
    maxBytes: 3 * 1024 * 1024,
    isPhoto: false,
    required: true,
  },
  {
    type: "mother_aadhaar_card",
    label: "Mother's Aadhaar Card",
    hint: "JPG / PNG / PDF · Max 3 MB",
    accept: "image/jpeg,image/png,image/webp,application/pdf",
    maxBytes: 3 * 1024 * 1024,
    isPhoto: false,
    required: true,
  },
  {
    type: "student_photo",
    label: "Student Passport Photo",
    hint: "JPG / PNG / WebP · Max 2 MB",
    accept: "image/jpeg,image/png,image/webp",
    maxBytes: 2 * 1024 * 1024,
    isPhoto: true,
    required: false,
  },
  {
    type: "birth_certificate",
    label: "Birth Certificate (DOB Proof)",
    hint: "JPG / PNG / PDF · Max 3 MB",
    accept: "image/jpeg,image/png,image/webp,application/pdf",
    maxBytes: 3 * 1024 * 1024,
    isPhoto: false,
    required: false,
  },
];

function formatAadhaarDisplay(val = "") {
  const digits = String(val).replace(/\D/g, "").slice(0, 12);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

const STEP_META = [
  { id: 1, shortTitle: "Child", title: "Wing & Child", subtitle: "Wing, DOB & category" },
  { id: 2, shortTitle: "Parent", title: "Parent & Docs", subtitle: "Contact, address & files" },
  { id: 3, shortTitle: "Review", title: "Review & Submit", subtitle: "Check & confirm" },
];

function getDaysInMonth(yearStr, monthStr) {
  const y = parseInt(yearStr, 10) || 2020;
  const m = parseInt(monthStr, 10) || 1;
  return new Date(y, m, 0).getDate();
}

function formatReadableDob(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || "—";
  const [y, m, d] = isoDate.split("-");
  const monthObj = MONTHS.find((mo) => mo.value === m);
  return `${parseInt(d, 10)} ${monthObj?.short || m} ${y}`;
}

function calculateAgeOnSessionDate(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
  const [y, m, d] = isoDate.split("-").map(Number);
  const refY = 2027;
  const refM = 3;
  const refD = 31;
  let years = refY - y;
  let months = refM - m;
  if (refD < d) months -= 1;
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, totalYears: years + months / 12 };
}

function getMinAgeForOption(option) {
  const txt = String(option?.minAgeShort || "");
  const m = txt.match(/\d+/);
  return m ? parseInt(m[0], 10) : 3;
}

export default function AdmissionWizard({ onSuccess }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [showOptionalParent, setShowOptionalParent] = useState(false);
  const [openClasses, setOpenClasses] = useState(OPEN_ADMISSION_CLASSES);

  // Separate Day/Month/Year dropdown state for ultra-easy non-tech-savvy mobile DOB selection
  const [dobDay, setDobDay] = useState("");
  const [dobMonth, setDobMonth] = useState("");
  const [dobYear, setDobYear] = useState("");

  // Document upload states
  const [uploadingSlot, setUploadingSlot] = useState(null);
  const [uploadErrors, setUploadErrors] = useState({});
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState("");

  const errorBannerRef = useRef(null);

  const [formData, setFormData] = useState({
    applying_for_class_id: IQRA_WING_CLASS_ID,
    first_name: "",
    last_name: "",
    date_of_birth: "",
    gender: "male",
    blood_group: "",
    category: "General",
    religion: "Islam",
    student_aadhaar_number: "",

    father_name: "",
    father_phone: "",
    father_email: "",
    father_occupation: "",
    father_aadhaar_number: "",
    mother_name: "",
    mother_phone: "",
    mother_email: "",
    mother_occupation: "",
    mother_aadhaar_number: "",
    whatsapp_number: "",
    secondary_whatsapp_number: "",
    guardian_name: "",
    guardian_phone: "",
    primary_contact: "father",

    address: "",
    city: "Rupahi",
    district: "Nagaon",
    state: "Assam",
    pin_code: "782125",

    prev_school_name: "",
    prev_class: "",
    requires_transport: false,
    transport_pickup_location: "",
    requires_hostel: false,

    documents: [],
    declaration_accepted: false,

    // Anti-bot honeypot field
    website_url: "",
  });

  // Load live open classes directly from Supabase (/api/admission/classes)
  useEffect(() => {
    const controller = new AbortController();
    async function fetchLiveClasses() {
      try {
        const res = await fetch("/api/admission/classes", {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const json = await res.json();
        if (Array.isArray(json.classes) && json.classes.length > 0) {
          setOpenClasses(json.classes);
          setFormData((prev) => {
            const exists = json.classes.some((c) => c.id === prev.applying_for_class_id);
            return exists ? prev : { ...prev, applying_for_class_id: json.classes[0].id };
          });
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.warn("Using fallback admission classes:", err);
        }
      }
    }
    fetchLiveClasses();
    return () => controller.abort();
  }, []);

  // Restore saved draft safely
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = sessionStorage.getItem("mis_admission_draft");
        if (saved) {
          const parsed = JSON.parse(saved);
          const validIds = openClasses.map((c) => c.id);
          const validClassId = validIds.includes(parsed.applying_for_class_id)
            ? parsed.applying_for_class_id
            : openClasses[0]?.id || IQRA_WING_CLASS_ID;

          if (parsed.date_of_birth && /^\d{4}-\d{2}-\d{2}$/.test(parsed.date_of_birth)) {
            const [y, m, d] = parsed.date_of_birth.split("-");
            setDobYear(y);
            setDobMonth(m);
            setDobDay(d);
          }

          setFormData((prev) => ({
            ...prev,
            ...parsed,
            religion: "Islam",
            applying_for_class_id: validClassId,
            website_url: "",
          }));
        }
      } catch {}
    }
  }, []);

  // Clean up object URL on unmount
  useEffect(() => {
    return () => {
      if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl);
    };
  }, [photoPreviewUrl]);

  const showError = (msg) => {
    setFormError(msg);
    setTimeout(() => {
      if (errorBannerRef.current) {
        errorBannerRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 30);
  };

  const updateField = (field, value) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      if (typeof window !== "undefined") {
        try {
          sessionStorage.setItem("mis_admission_draft", JSON.stringify(updated));
        } catch {}
      }
      return updated;
    });
    if (formError) setFormError("");
  };

  const handleDobPartChange = (part, val) => {
    const nextDay = part === "day" ? val : dobDay;
    const nextMonth = part === "month" ? val : dobMonth;
    const nextYear = part === "year" ? val : dobYear;

    const maxDays = getDaysInMonth(nextYear, nextMonth);
    const clampedDay =
      nextDay && parseInt(nextDay, 10) > maxDays
        ? String(maxDays).padStart(2, "0")
        : nextDay;

    setDobDay(clampedDay);
    setDobMonth(nextMonth);
    setDobYear(nextYear);

    if (clampedDay && nextMonth && nextYear) {
      updateField("date_of_birth", `${nextYear}-${nextMonth}-${clampedDay}`);
    } else {
      updateField("date_of_birth", "");
    }
  };

  // Secure document upload handler
  const handleFileUpload = async (slot, file) => {
    if (!file) return;
    setUploadErrors((prev) => ({ ...prev, [slot.type]: "" }));

    // Client-side pre-check (server also verifies magic bytes & size)
    const allowedMimes = slot.accept.split(",");
    if (file.type && !allowedMimes.includes(file.type)) {
      setUploadErrors((prev) => ({
        ...prev,
        [slot.type]: slot.isPhoto
          ? "Please select a JPG, PNG, or WebP photo."
          : "Please select a JPG, PNG, WebP image or PDF file.",
      }));
      return;
    }

    if (file.size > slot.maxBytes) {
      const maxMb = Math.round(slot.maxBytes / (1024 * 1024));
      setUploadErrors((prev) => ({
        ...prev,
        [slot.type]: `File is too large. Maximum allowed size is ${maxMb} MB.`,
      }));
      return;
    }

    try {
      setUploadingSlot(slot.type);
      const fd = new FormData();
      fd.append("file", file);
      fd.append("docType", slot.type);

      const res = await fetch("/api/admission/upload", {
        method: "POST",
        body: fd,
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || "Upload failed. Please try again.");
      }

      if (slot.isPhoto) {
        if (photoPreviewUrl) URL.revokeObjectURL(photoPreviewUrl);
        setPhotoPreviewUrl(URL.createObjectURL(file));
      }

      const nextDocs = [
        ...(formData.documents || []).filter((d) => d.type !== slot.type),
        json.document,
      ];
      updateField("documents", nextDocs);
    } catch (err) {
      setUploadErrors((prev) => ({
        ...prev,
        [slot.type]: err.message || "Could not upload file.",
      }));
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleRemoveDocument = (docType) => {
    if (docType === "student_photo" && photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
      setPhotoPreviewUrl("");
    }
    const nextDocs = (formData.documents || []).filter((d) => d.type !== docType);
    updateField("documents", nextDocs);
    setUploadErrors((prev) => ({ ...prev, [docType]: "" }));
  };

  const prePrimaryClasses = openClasses.filter((c) => c.isPrePrimary);
  const primaryClasses = openClasses.filter((c) => !c.isPrePrimary);

  const selectedOption =
    openClasses.find((c) => c.id === formData.applying_for_class_id) ||
    openClasses[0] ||
    OPEN_ADMISSION_CLASSES[0];

  const isPrePrimarySelected = selectedOption.isPrePrimary;
  const ageInfo = calculateAgeOnSessionDate(formData.date_of_birth);
  const minRecommendedAge = getMinAgeForOption(selectedOption);
  const isAgeUnderRecommended =
    ageInfo !== null && ageInfo.totalYears < minRecommendedAge - 0.5;

  const daysInSelectedMonth = getDaysInMonth(dobYear, dobMonth);
  const dayOptions = Array.from({ length: daysInSelectedMonth }, (_, i) =>
    String(i + 1).padStart(2, "0")
  );

  const validateStep = (stepNumber) => {
    if (stepNumber === 1) {
      if (!formData.applying_for_class_id) {
        return "Please choose a Wing or Class for admission.";
      }
      if (!formData.first_name.trim()) {
        return "Please enter the child's first name.";
      }
      if (!formData.last_name.trim()) {
        return "Please enter the child's last name.";
      }
      if (!formData.date_of_birth || !dobDay || !dobMonth || !dobYear) {
        return "Please select Day, Month, and Year for the child's Date of Birth.";
      }
      if (!ageInfo || ageInfo.totalYears < 2 || ageInfo.totalYears > 15) {
        return "Please check the Date of Birth. Child must be between 2 and 15 years old as of 31 March 2027.";
      }
      if (!formData.category) {
        return "Please select a category.";
      }
      const aadhaarDigits = String(formData.student_aadhaar_number || "").replace(/\D/g, "");
      if (aadhaarDigits.length !== 12) {
        return "Please enter the Student's valid 12-digit Aadhaar Card Number (required).";
      }
      return null;
    }

    if (stepNumber === 2) {
      if (!formData.father_name.trim()) {
        return "Please enter Father's full name.";
      }
      const fatherDigits = String(formData.father_phone || "").replace(/\D/g, "");
      if (fatherDigits.length < 10 || !/^[6-9]\d{9}$/.test(fatherDigits.slice(-10))) {
        return "Please enter a valid 10-digit Father's mobile number (starting with 6, 7, 8, or 9).";
      }
      const fatherAadhaarDigits = String(formData.father_aadhaar_number || "").replace(/\D/g, "");
      if (fatherAadhaarDigits.length !== 12) {
        return "Please enter Father's valid 12-digit Aadhaar Card Number (required).";
      }
      if (
        formData.father_email.trim() &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.father_email.trim())
      ) {
        return "Please enter a valid Father's email address or leave it blank.";
      }
      if (!formData.mother_name.trim()) {
        return "Please enter Mother's full name.";
      }
      const motherDigits = String(formData.mother_phone || "").replace(/\D/g, "");
      if (
        motherDigits.length > 0 &&
        (motherDigits.length < 10 || !/^[6-9]\d{9}$/.test(motherDigits.slice(-10)))
      ) {
        return "Mother's mobile number must be a valid 10-digit Indian mobile number.";
      }
      const motherAadhaarDigits = String(formData.mother_aadhaar_number || "").replace(/\D/g, "");
      if (motherAadhaarDigits.length !== 12) {
        return "Please enter Mother's valid 12-digit Aadhaar Card Number (required).";
      }
      if (
        formData.mother_email.trim() &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.mother_email.trim())
      ) {
        return "Please enter a valid Mother's email address or leave it blank.";
      }
      const wa1Digits = String(formData.whatsapp_number || "").replace(/\D/g, "");
      if (wa1Digits.length < 10 || !/^[6-9]\d{9}$/.test(wa1Digits.slice(-10))) {
        return "Please enter WhatsApp Number 1 (valid 10-digit Indian mobile number).";
      }
      const wa2Digits = String(formData.secondary_whatsapp_number || "").replace(/\D/g, "");
      if (wa2Digits.length < 10 || !/^[6-9]\d{9}$/.test(wa2Digits.slice(-10))) {
        return "Please enter WhatsApp Number 2 (valid 10-digit Indian mobile number).";
      }
      if (!formData.address.trim()) {
        return "Please enter your village, locality, or street address.";
      }
      if (!formData.city.trim()) {
        return "Please enter your town or post office.";
      }
      if (!/^\d{6}$/.test(formData.pin_code.trim())) {
        return "Please enter a valid 6-digit PIN code (e.g. 782125).";
      }
      if (formData.requires_transport && !formData.transport_pickup_location.trim()) {
        return "Please enter your preferred bus pickup point.";
      }
      if (uploadingSlot) {
        return "Please wait a moment for the document upload to finish.";
      }
      const docs = formData.documents || [];
      if (!docs.some((d) => d.type === "aadhaar_card")) {
        return "Please upload Student's Aadhaar Card image or PDF (required).";
      }
      if (!docs.some((d) => d.type === "father_aadhaar_card")) {
        return "Please upload Father's Aadhaar Card image or PDF (required).";
      }
      if (!docs.some((d) => d.type === "mother_aadhaar_card")) {
        return "Please upload Mother's Aadhaar Card image or PDF (required).";
      }
      return null;
    }

    if (stepNumber === 3) {
      if (!formData.declaration_accepted) {
        return "Please tick the confirmation box below before submitting.";
      }
      return null;
    }

    return null;
  };

  const scrollToFormTop = () => {
    const el = document.getElementById("admission-wizard-card");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleNext = () => {
    const error = validateStep(currentStep);
    if (error) {
      showError(error);
      return;
    }
    setFormError("");
    setCurrentStep((prev) => Math.min(prev + 1, 3));
    scrollToFormTop();
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    setFormError("");
    scrollToFormTop();
  };

  const handleSubmit = async () => {
    const error = validateStep(3);
    if (error) {
      showError(error);
      return;
    }

    try {
      setSubmitting(true);
      setFormError("");

      const res = await fetch("/api/admission/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const json = await res.json();

      if (!res.ok || json.error) {
        throw new Error(json.error || "Could not submit application. Please try again.");
      }

      try {
        confetti({
          particleCount: 55,
          spread: 55,
          origin: { y: 0.65 },
          colors: ["#6D1D3A", "#2F3B59", "#D97706", "#EAE2D3"],
        });
      } catch {}

      if (typeof window !== "undefined") {
        try {
          sessionStorage.removeItem("mis_admission_draft");
        } catch {}
      }

      onSuccess({
        applicationNumber: json.applicationNumber,
        createdAt: json.createdAt,
        studentName: `${formData.first_name.trim()} ${formData.last_name.trim()}`,
        className:
          json.className ||
          getBrandedClassName(formData.applying_for_class_id, selectedOption.name),
        wingStage: selectedOption.stageLabel,
        isPrePrimary: selectedOption.isPrePrimary,
        fatherName:
          formData.father_name.trim() ||
          formData.mother_name.trim() ||
          formData.guardian_name.trim(),
        contactPhone:
          formData.whatsapp_number.trim() ||
          formData.father_phone.trim() ||
          formData.mother_phone.trim() ||
          formData.guardian_phone.trim(),
        whatsappNumber: formData.whatsapp_number.trim(),
        secondaryWhatsappNumber: formData.secondary_whatsapp_number.trim(),
        city: formData.city.trim(),
      });
    } catch (err) {
      console.error("Submission failed:", err);
      showError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "w-full h-11 px-3.5 rounded-lg border border-[#DFD4C1] bg-[#FFFDF8] text-[#1F2024] text-sm placeholder:text-[#8E8B84] focus:outline-none focus:border-[#6D1D3A] focus:ring-2 focus:ring-[#6D1D3A]/15 transition-colors";

  const selectBase =
    "w-full py-2.5 px-3 rounded-lg border border-[#DFD4C1] bg-[#FFFDF8] text-[#1F2024] text-sm font-medium leading-normal focus:outline-none focus:border-[#6D1D3A] focus:ring-2 focus:ring-[#6D1D3A]/15 transition-colors cursor-pointer";

  const labelBase = "text-[13px] font-semibold text-[#1F2024] block mb-1.5";

  return (
    <div id="admission-wizard-card" className="w-full max-w-3xl mx-auto px-3.5 sm:px-6">
      <div className="bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] border-t-[3px] border-t-[#6D1D3A] shadow-[0_2px_18px_rgba(31,32,36,0.05)] overflow-hidden">
        {/* Clean 3-Step Horizontal Header (Mobile-Friendly, Zero Truncation) */}
        <div className="bg-[#FAF7F2] border-b border-[#DFD4C1]">
          <div className="grid grid-cols-3 divide-x divide-[#DFD4C1]">
            {STEP_META.map((step) => {
              const isCompleted = step.id < currentStep;
              const isCurrent = step.id === currentStep;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    if (step.id < currentStep) {
                      setCurrentStep(step.id);
                      setFormError("");
                    }
                  }}
                  disabled={step.id > currentStep}
                  className={`relative px-2.5 py-3.5 sm:px-5 sm:py-4 text-left transition-colors ${
                    isCurrent
                      ? "bg-[#FFFDF8] text-[#1F2024]"
                      : isCompleted
                      ? "bg-[#FAF7F2] text-[#1F2024] hover:bg-[#EAE2D3]/50 cursor-pointer"
                      : "bg-[#FAF7F2] text-[#8E8B84] cursor-not-allowed"
                  }`}
                >
                  {isCurrent && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#6D1D3A]" />
                  )}
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2">
                    <span
                      className={`text-xs font-extrabold tracking-wider shrink-0 ${
                        isCurrent
                          ? "text-[#6D1D3A]"
                          : isCompleted
                          ? "text-[#059669]"
                          : "text-[#9A968E]"
                      }`}
                    >
                      {isCompleted ? <Check size={14} strokeWidth={2.75} /> : `0${step.id}`}
                    </span>
                    <span className="text-xs font-bold sm:hidden whitespace-nowrap">
                      {step.shortTitle}
                    </span>
                    <span className="hidden sm:inline text-[13px] font-bold truncate">
                      {step.title}
                    </span>
                  </div>
                  <p className="hidden sm:block text-[11px] text-[#52555E] mt-0.5 truncate">
                    {step.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Form Body (explicitly prevent implicit submit so Step 2 -> 3 click never misfires) */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="p-4 sm:p-8 space-y-6"
          noValidate
        >
          {/* Hidden Anti-Bot Honeypot */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="website_url">Leave this field empty</label>
            <input
              id="website_url"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website_url}
              onChange={(e) => updateField("website_url", e.target.value)}
            />
          </div>

          {/* Validation Error Banner (auto-scrolled into view on mobile & desktop) */}
          {formError && (
            <div
              ref={errorBannerRef}
              role="alert"
              className="p-3.5 rounded-lg bg-[#F7ECF0] border border-[#6D1D3A]/40 flex items-start gap-2.5 text-sm font-semibold text-[#55142B]"
            >
              <AlertCircle size={17} className="text-[#6D1D3A] shrink-0 mt-0.5" />
              <span>{formError}</span>
            </div>
          )}

          {/* ==========================================================
              STEP 1: WING & CLASS SELECTION + CHILD DETAILS
              ========================================================== */}
          {currentStep === 1 && (
            <div className="space-y-6">
              {/* 1A. Choose Wing & Class */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#1F2024]">
                    1. Select Admission Wing &amp; Class{" "}
                    <span className="text-[#6D1D3A]">*</span>
                  </h2>
                  <p className="text-xs sm:text-[13px] text-[#52555E] mt-0.5">
                    Tap the wing suitable for your child&apos;s age (Session 2027–2028).
                  </p>
                </div>

                {/* Group A: Pre-Primary (2 Classes before Class I) */}
                {prePrimaryClasses.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2F3B59]">
                      Pre-Primary Stage (Before Class I)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {prePrimaryClasses.map((wing) => {
                        const isSelected = formData.applying_for_class_id === wing.id;
                        return (
                          <button
                            key={wing.id}
                            type="button"
                            onClick={() => updateField("applying_for_class_id", wing.id)}
                            className={`text-left p-4 rounded-lg border-2 transition-all cursor-pointer ${
                              isSelected
                                ? "border-[#6D1D3A] bg-[#F7ECF0]/60"
                                : "border-[#DFD4C1] bg-[#FAF7F2]/60 hover:border-[#6D1D3A]/50"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6D1D3A] block">
                                  {wing.stageLabel}
                                </span>
                                <span className="text-base font-extrabold text-[#1F2024] block mt-0.5">
                                  {wing.name}
                                </span>
                              </div>
                              <span
                                className={`w-5 h-5 mt-0.5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                                  isSelected
                                    ? "bg-[#6D1D3A] border-[#6D1D3A] text-[#FFFDF8]"
                                    : "bg-[#FFFDF8] border-[#C9BEA9]"
                                }`}
                              >
                                {isSelected && <Check size={13} strokeWidth={3} />}
                              </span>
                            </div>

                            <p className="text-xs font-bold text-[#2F3B59] mt-2">
                              {wing.ageLabel} &nbsp;·&nbsp; {wing.timing}
                            </p>
                            <p className="text-xs text-[#52555E] mt-1.5 leading-relaxed">
                              {wing.summary}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Group B: Prism Wing — Lower Primary (Class I to Class III) */}
                {primaryClasses.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2F3B59]">
                        Prism Wing — Primary Stage (Class I to Class III)
                      </p>
                      <span className="text-[11px] text-[#52555E]">
                        Islamic Values · English, Maths, EVS &amp; Nazra Qur&apos;an
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {primaryClasses.map((cls) => {
                        const isSelected = formData.applying_for_class_id === cls.id;
                        return (
                          <button
                            key={cls.id}
                            type="button"
                            onClick={() => updateField("applying_for_class_id", cls.id)}
                            className={`text-left p-3.5 rounded-lg border-2 transition-all cursor-pointer ${
                              isSelected
                                ? "border-[#6D1D3A] bg-[#F7ECF0]/60"
                                : "border-[#DFD4C1] bg-[#FAF7F2]/60 hover:border-[#6D1D3A]/50"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6D1D3A] block">
                                  Prism Wing
                                </span>
                                <span className="text-base font-extrabold text-[#1F2024] block mt-0.5">
                                  {cls.shortLabel}
                                </span>
                              </div>
                              <span
                                className={`w-5 h-5 mt-0.5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                                  isSelected
                                    ? "bg-[#6D1D3A] border-[#6D1D3A] text-[#FFFDF8]"
                                    : "bg-[#FFFDF8] border-[#C9BEA9]"
                                }`}
                              >
                                {isSelected && <Check size={13} strokeWidth={3} />}
                              </span>
                            </div>
                            <p className="text-xs font-bold text-[#2F3B59] mt-2">
                              {cls.ageLabel}
                            </p>
                            <p className="text-[11px] text-[#52555E] mt-1 leading-snug">
                              {cls.summary}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <p className="text-xs text-[#52555E] pt-1">
                  For <strong className="text-[#1F2024]">Quantum Wing (IV–V)</strong>,{" "}
                  <strong className="text-[#1F2024]">Foundation Wing (VI–VIII)</strong>,{" "}
                  <strong className="text-[#1F2024]">MIS Ignite Wing (XI–XII)</strong> or{" "}
                  <strong className="text-[#1F2024]">Hifz-ul-Qur&apos;an</strong>,{" "}
                  <a
                    href={SCAT_REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-bold text-[#6D1D3A] hover:underline underline-offset-2"
                  >
                    <span>apply via SCAT 2026</span>
                    <ArrowUpRight size={12} />
                  </a>
                  .
                </p>
              </div>

              <hr className="border-[#EAE2D3]" />

              {/* 1B. Child's Basic Information */}
              <div className="space-y-4">
                <h2 className="text-base sm:text-lg font-bold text-[#1F2024]">
                  2. Child&apos;s Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="first_name" className={labelBase}>
                      Child&apos;s First Name <span className="text-[#6D1D3A]">*</span>
                    </label>
                    <input
                      id="first_name"
                      type="text"
                      autoComplete="given-name"
                      placeholder="e.g. Ayaan"
                      value={formData.first_name}
                      onChange={(e) => updateField("first_name", e.target.value)}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="last_name" className={labelBase}>
                      Child&apos;s Last Name <span className="text-[#6D1D3A]">*</span>
                    </label>
                    <input
                      id="last_name"
                      type="text"
                      autoComplete="family-name"
                      placeholder="e.g. Choudhury"
                      value={formData.last_name}
                      onChange={(e) => updateField("last_name", e.target.value)}
                      className={inputBase}
                    />
                  </div>
                </div>

                {/* Ultra-Easy 3-Dropdown Date of Birth Selector (Works Effortlessly on Every Phone & Browser) */}
                <div>
                  <span className={labelBase}>
                    Date of Birth <span className="text-[#6D1D3A]">*</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label htmlFor="dob_day" className="sr-only">
                        Birth Day
                      </label>
                      <select
                        id="dob_day"
                        value={dobDay}
                        onChange={(e) => handleDobPartChange("day", e.target.value)}
                        className={selectBase}
                      >
                        <option value="">Day</option>
                        {dayOptions.map((d) => (
                          <option key={d} value={d}>
                            {parseInt(d, 10)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="dob_month" className="sr-only">
                        Birth Month
                      </label>
                      <select
                        id="dob_month"
                        value={dobMonth}
                        onChange={(e) => handleDobPartChange("month", e.target.value)}
                        className={selectBase}
                      >
                        <option value="">Month</option>
                        {MONTHS.map((m) => (
                          <option key={m.value} value={m.value}>
                            {m.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="dob_year" className="sr-only">
                        Birth Year
                      </label>
                      <select
                        id="dob_year"
                        value={dobYear}
                        onChange={(e) => handleDobPartChange("year", e.target.value)}
                        className={selectBase}
                      >
                        <option value="">Year</option>
                        {BIRTH_YEARS.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {ageInfo ? (
                    <p
                      className={`text-xs mt-1.5 font-medium ${
                        isAgeUnderRecommended ? "text-[#B45309]" : "text-[#2F3B59]"
                      }`}
                    >
                      Age on 31 March 2027:{" "}
                      <strong>
                        {ageInfo.years} {ageInfo.years === 1 ? "year" : "years"}
                        {ageInfo.months > 0 ? ` ${ageInfo.months} mos` : ""}
                      </strong>
                      {isAgeUnderRecommended
                        ? ` — Note: ${selectedOption.name} normally recommends ${selectedOption.minAgeShort}.`
                        : ` — Suitable for ${selectedOption.name}.`}
                    </p>
                  ) : (
                    <p className="text-[11px] text-[#52555E] mt-1.5">
                      Select Day, Month &amp; Year as on Birth Certificate (Recommended for{" "}
                      {selectedOption.name}: {selectedOption.minAgeShort} on 31 March 2027).
                    </p>
                  )}
                </div>

                {/* Gender */}
                <div>
                  <span className={labelBase}>
                    Gender <span className="text-[#6D1D3A]">*</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {GENDERS.map((g) => {
                      const active = formData.gender === g.id;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => updateField("gender", g.id)}
                          className={`h-12 sm:h-11 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                            active
                              ? "bg-[#6D1D3A] border-[#6D1D3A] text-[#FFFDF8]"
                              : "bg-[#FAF7F2] border-[#DFD4C1] text-[#1F2024] hover:bg-[#EAE2D3]/60"
                          }`}
                        >
                          {g.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Category & Optional Blood Group (Clean Direct Layout — Religion Locked to Islam) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label htmlFor="category" className={labelBase}>
                      Category <span className="text-[#6D1D3A]">*</span>
                    </label>
                    <select
                      id="category"
                      value={formData.category}
                      onChange={(e) => updateField("category", e.target.value)}
                      className={selectBase}
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="blood_group" className={labelBase}>
                      Blood Group{" "}
                      <span className="text-[#52555E] font-normal">(Optional)</span>
                    </label>
                    <select
                      id="blood_group"
                      value={formData.blood_group}
                      onChange={(e) => updateField("blood_group", e.target.value)}
                      className={selectBase}
                    >
                      <option value="">Not Known / Skip</option>
                      {BLOOD_GROUPS.map((bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Student Aadhaar Card Number (Required) */}
                <div>
                  <label htmlFor="student_aadhaar_number" className={labelBase}>
                    Student&apos;s Aadhaar Card Number (12 digits){" "}
                    <span className="text-[#6D1D3A]">*</span>
                  </label>
                  <input
                    id="student_aadhaar_number"
                    type="text"
                    inputMode="numeric"
                    maxLength={14}
                    required
                    placeholder="XXXX XXXX XXXX"
                    value={formatAadhaarDisplay(formData.student_aadhaar_number)}
                    onChange={(e) =>
                      updateField(
                        "student_aadhaar_number",
                        e.target.value.replace(/\D/g, "").slice(0, 12)
                      )
                    }
                    className={`${inputBase} font-mono tracking-wider`}
                  />
                </div>

                <p className="text-xs text-[#52555E] pt-0.5">
                  Religion: <strong className="text-[#1F2024]">Islam</strong> · Practicing Islamic &amp; Modern Education Model
                </p>
              </div>
            </div>
          )}

          {/* ==========================================================
              STEP 2: PARENT CONTACT, ADDRESS, BUS & SECURE DOCUMENTS
              ========================================================== */}
          {currentStep === 2 && (
            <div className="space-y-6">
              {/* 2A. Father & Mother Details */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#1F2024]">
                    1. Parents&apos; Details
                  </h2>
                  <p className="text-xs sm:text-[13px] text-[#52555E] mt-0.5">
                    Enter Father&apos;s and Mother&apos;s information. Admission updates will be sent to the mobile number.
                  </p>
                </div>

                {/* Father's Details Box */}
                <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#EAE2D3] space-y-3.5">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#6D1D3A]">
                    Father&apos;s Information
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="father_name" className={labelBase}>
                        Father&apos;s Full Name <span className="text-[#6D1D3A]">*</span>
                      </label>
                      <input
                        id="father_name"
                        type="text"
                        placeholder="Enter father's full name"
                        value={formData.father_name}
                        onChange={(e) => updateField("father_name", e.target.value)}
                        className={inputBase}
                      />
                    </div>
                    <div>
                      <label htmlFor="father_phone" className={labelBase}>
                        Father&apos;s Mobile Number{" "}
                        <span className="text-[#6D1D3A]">*</span>
                      </label>
                      <input
                        id="father_phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        value={formData.father_phone}
                        onChange={(e) =>
                          updateField("father_phone", e.target.value.replace(/\D/g, "").slice(0, 10))
                        }
                        className={inputBase}
                      />
                    </div>
                    <div>
                      <label htmlFor="father_aadhaar_number" className={labelBase}>
                        Father&apos;s Aadhaar Number (12 digits){" "}
                        <span className="text-[#6D1D3A]">*</span>
                      </label>
                      <input
                        id="father_aadhaar_number"
                        type="text"
                        inputMode="numeric"
                        maxLength={14}
                        required
                        placeholder="XXXX XXXX XXXX"
                        value={formatAadhaarDisplay(formData.father_aadhaar_number)}
                        onChange={(e) =>
                          updateField(
                            "father_aadhaar_number",
                            e.target.value.replace(/\D/g, "").slice(0, 12)
                          )
                        }
                        className={`${inputBase} font-mono tracking-wider`}
                      />
                    </div>
                    <div>
                      <label htmlFor="father_occupation" className={labelBase}>
                        Father&apos;s Occupation
                      </label>
                      <input
                        id="father_occupation"
                        type="text"
                        placeholder="e.g. Business / Teacher / Service"
                        value={formData.father_occupation}
                        onChange={(e) => updateField("father_occupation", e.target.value)}
                        className={inputBase}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="father_email" className={labelBase}>
                        Father&apos;s Email{" "}
                        <span className="text-[#52555E] font-normal">(Optional)</span>
                      </label>
                      <input
                        id="father_email"
                        type="email"
                        placeholder="example@gmail.com"
                        value={formData.father_email}
                        onChange={(e) => updateField("father_email", e.target.value)}
                        className={inputBase}
                      />
                    </div>
                  </div>
                </div>

                {/* Mother's Details Box */}
                <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#EAE2D3] space-y-3.5">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2F3B59]">
                    Mother&apos;s Information
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="mother_name" className={labelBase}>
                        Mother&apos;s Full Name <span className="text-[#6D1D3A]">*</span>
                      </label>
                      <input
                        id="mother_name"
                        type="text"
                        placeholder="Enter mother's full name"
                        value={formData.mother_name}
                        onChange={(e) => updateField("mother_name", e.target.value)}
                        className={inputBase}
                      />
                    </div>
                    <div>
                      <label htmlFor="mother_phone" className={labelBase}>
                        Mother&apos;s Mobile Number{" "}
                        <span className="text-[#52555E] font-normal">(Optional)</span>
                      </label>
                      <input
                        id="mother_phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        value={formData.mother_phone}
                        onChange={(e) =>
                          updateField("mother_phone", e.target.value.replace(/\D/g, "").slice(0, 10))
                        }
                        className={inputBase}
                      />
                    </div>
                    <div>
                      <label htmlFor="mother_aadhaar_number" className={labelBase}>
                        Mother&apos;s Aadhaar Number (12 digits){" "}
                        <span className="text-[#6D1D3A]">*</span>
                      </label>
                      <input
                        id="mother_aadhaar_number"
                        type="text"
                        inputMode="numeric"
                        maxLength={14}
                        required
                        placeholder="XXXX XXXX XXXX"
                        value={formatAadhaarDisplay(formData.mother_aadhaar_number)}
                        onChange={(e) =>
                          updateField(
                            "mother_aadhaar_number",
                            e.target.value.replace(/\D/g, "").slice(0, 12)
                          )
                        }
                        className={`${inputBase} font-mono tracking-wider`}
                      />
                    </div>
                    <div>
                      <label htmlFor="mother_occupation" className={labelBase}>
                        Mother&apos;s Occupation
                      </label>
                      <input
                        id="mother_occupation"
                        type="text"
                        placeholder="e.g. Homemaker / Teacher / Service"
                        value={formData.mother_occupation}
                        onChange={(e) => updateField("mother_occupation", e.target.value)}
                        className={inputBase}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="mother_email" className={labelBase}>
                        Mother&apos;s Email{" "}
                        <span className="text-[#52555E] font-normal">(Optional)</span>
                      </label>
                      <input
                        id="mother_email"
                        type="email"
                        placeholder="example@gmail.com"
                        value={formData.mother_email}
                        onChange={(e) => updateField("mother_email", e.target.value)}
                        className={inputBase}
                      />
                    </div>
                  </div>
                </div>

                {/* WhatsApp Numbers (2 Required Numbers) */}
                <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#DFD4C1] space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#6D1D3A]">
                      WhatsApp Numbers (2 Numbers Required)
                    </p>
                    <span className="text-[11px] text-[#52555E]">
                      Official school circulars, notices &amp; admission updates
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <label htmlFor="whatsapp_number" className="text-[13px] font-semibold text-[#1F2024]">
                          WhatsApp Number 1 (Primary) <span className="text-[#6D1D3A]">*</span>
                        </label>
                        {formData.father_phone.length === 10 &&
                          formData.whatsapp_number !== formData.father_phone && (
                            <button
                              type="button"
                              onClick={() => updateField("whatsapp_number", formData.father_phone)}
                              className="text-[11px] font-bold text-[#6D1D3A] hover:underline cursor-pointer"
                            >
                              Use Father&apos;s No.
                            </button>
                          )}
                      </div>
                      <input
                        id="whatsapp_number"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        required
                        placeholder="10-digit WhatsApp number"
                        value={formData.whatsapp_number}
                        onChange={(e) =>
                          updateField("whatsapp_number", e.target.value.replace(/\D/g, "").slice(0, 10))
                        }
                        className={inputBase}
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <label
                          htmlFor="secondary_whatsapp_number"
                          className="text-[13px] font-semibold text-[#1F2024]"
                        >
                          WhatsApp Number 2 (Alternate) <span className="text-[#6D1D3A]">*</span>
                        </label>
                        {formData.mother_phone.length === 10 &&
                          formData.secondary_whatsapp_number !== formData.mother_phone && (
                            <button
                              type="button"
                              onClick={() =>
                                updateField("secondary_whatsapp_number", formData.mother_phone)
                              }
                              className="text-[11px] font-bold text-[#2F3B59] hover:underline cursor-pointer"
                            >
                              Use Mother&apos;s No.
                            </button>
                          )}
                      </div>
                      <input
                        id="secondary_whatsapp_number"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        required
                        placeholder="2nd 10-digit WhatsApp number"
                        value={formData.secondary_whatsapp_number}
                        onChange={(e) =>
                          updateField(
                            "secondary_whatsapp_number",
                            e.target.value.replace(/\D/g, "").slice(0, 10)
                          )
                        }
                        className={inputBase}
                      />
                    </div>
                  </div>
                </div>

                {/* Optional Local Guardian Toggle */}
                <div>
                  <button
                    type="button"
                    onClick={() => setShowOptionalParent(!showOptionalParent)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2F3B59] hover:text-[#6D1D3A] transition-colors cursor-pointer py-1"
                  >
                    <span>
                      {showOptionalParent
                        ? "Hide local guardian details"
                        : "Add local guardian (Optional — only if different from parents)"}
                    </span>
                    {showOptionalParent ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>

                  {showOptionalParent && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2.5 p-4 rounded-lg bg-[#FAF7F2] border border-[#EAE2D3]">
                      <div>
                        <label htmlFor="guardian_name" className={labelBase}>
                          Local Guardian Name
                        </label>
                        <input
                          id="guardian_name"
                          type="text"
                          placeholder="Guardian full name"
                          value={formData.guardian_name}
                          onChange={(e) => updateField("guardian_name", e.target.value)}
                          className={inputBase}
                        />
                      </div>
                      <div>
                        <label htmlFor="guardian_phone" className={labelBase}>
                          Local Guardian Phone
                        </label>
                        <input
                          id="guardian_phone"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          placeholder="10-digit mobile number"
                          value={formData.guardian_phone}
                          onChange={(e) =>
                            updateField(
                              "guardian_phone",
                              e.target.value.replace(/\D/g, "").slice(0, 10)
                            )
                          }
                          className={inputBase}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <hr className="border-[#EAE2D3]" />

              {/* 2B. Home Address */}
              <div className="space-y-4">
                <h2 className="text-base sm:text-lg font-bold text-[#1F2024]">
                  2. Home Address
                </h2>

                <div>
                  <label htmlFor="address" className={labelBase}>
                    Village / Locality / Road Name <span className="text-[#6D1D3A]">*</span>
                  </label>
                  <input
                    id="address"
                    type="text"
                    placeholder="e.g. Ward No. 3, Near Rupahi BDO Office"
                    value={formData.address}
                    onChange={(e) => updateField("address", e.target.value)}
                    className={inputBase}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="city" className={labelBase}>
                      Town / Post Office <span className="text-[#6D1D3A]">*</span>
                    </label>
                    <input
                      id="city"
                      type="text"
                      value={formData.city}
                      onChange={(e) => updateField("city", e.target.value)}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="district" className={labelBase}>
                      District
                    </label>
                    <input
                      id="district"
                      type="text"
                      value={formData.district}
                      onChange={(e) => updateField("district", e.target.value)}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="pin_code" className={labelBase}>
                      PIN Code <span className="text-[#6D1D3A]">*</span>
                    </label>
                    <input
                      id="pin_code"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={formData.pin_code}
                      onChange={(e) =>
                        updateField("pin_code", e.target.value.replace(/\D/g, "").slice(0, 6))
                      }
                      className={inputBase}
                    />
                  </div>
                </div>
              </div>

              <hr className="border-[#EAE2D3]" />

              {/* 2C. School Bus */}
              <div className="space-y-4">
                <div className="flex items-start gap-2.5">
                  <Bus size={18} className="text-[#6D1D3A] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#1F2024] leading-tight">
                      3. School Bus Transport
                    </h2>
                    <p className="text-xs text-[#52555E] mt-0.5">
                      GPS-tracked buses with female attendants covering Rupahi, Juria, Batadrava, Samaguri &amp; Nagaon.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => updateField("requires_transport", false)}
                    className={`p-3.5 rounded-lg border text-left text-sm font-semibold transition-colors cursor-pointer ${
                      !formData.requires_transport
                        ? "border-[#6D1D3A] bg-[#F7ECF0]/60 text-[#1F2024]"
                        : "border-[#DFD4C1] bg-[#FAF7F2] text-[#52555E] hover:border-[#6D1D3A]/40"
                    }`}
                  >
                    No, parents will drop &amp; pick up
                  </button>
                  <button
                    type="button"
                    onClick={() => updateField("requires_transport", true)}
                    className={`p-3.5 rounded-lg border text-left text-sm font-semibold transition-colors cursor-pointer ${
                      formData.requires_transport
                        ? "border-[#6D1D3A] bg-[#F7ECF0]/60 text-[#1F2024]"
                        : "border-[#DFD4C1] bg-[#FAF7F2] text-[#52555E] hover:border-[#6D1D3A]/40"
                    }`}
                  >
                    Yes, we need school bus transport
                  </button>
                </div>

                {formData.requires_transport && (
                  <div>
                    <label htmlFor="transport_pickup_location" className={labelBase}>
                      Preferred Bus Pickup Point <span className="text-[#6D1D3A]">*</span>
                    </label>
                    <input
                      id="transport_pickup_location"
                      type="text"
                      placeholder="e.g. Rupahi Tiniali / Juria Bazar"
                      value={formData.transport_pickup_location}
                      onChange={(e) => updateField("transport_pickup_location", e.target.value)}
                      className={inputBase}
                    />
                  </div>
                )}
              </div>

              <hr className="border-[#EAE2D3]" />

              {/* 2D. Previous Schooling (Clearly Separated from Bus Section) */}
              <div className="space-y-3">
                <h2 className="text-base sm:text-lg font-bold text-[#1F2024]">
                  4. Previous School{" "}
                  <span className="text-xs font-normal text-[#52555E]">(Optional)</span>
                </h2>

                {isPrePrimarySelected ? (
                  <div>
                    <label htmlFor="prev_school_name" className={labelBase}>
                      Previous Playgroup / School Name
                    </label>
                    <input
                      id="prev_school_name"
                      type="text"
                      placeholder="Optional (leave blank if first time)"
                      value={formData.prev_school_name}
                      onChange={(e) => updateField("prev_school_name", e.target.value)}
                      className={inputBase}
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="prev_school_name" className={labelBase}>
                        Previous School Name
                      </label>
                      <input
                        id="prev_school_name"
                        type="text"
                        placeholder="School name (if any)"
                        value={formData.prev_school_name}
                        onChange={(e) => updateField("prev_school_name", e.target.value)}
                        className={inputBase}
                      />
                    </div>
                    <div>
                      <label htmlFor="prev_class" className={labelBase}>
                        Last Class Completed
                      </label>
                      <input
                        id="prev_class"
                        type="text"
                        placeholder="e.g. Genesis Wing / UKG / Class 1"
                        value={formData.prev_class}
                        onChange={(e) => updateField("prev_class", e.target.value)}
                        className={inputBase}
                      />
                    </div>
                  </div>
                )}
              </div>

              <hr className="border-[#EAE2D3]" />

              {/* 2E. Secure Document Uploads (3 Required Aadhaar Cards + Optional Photo/Birth Cert) */}
              <div className="space-y-3.5">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#1F2024]">
                    5. Upload Documents{" "}
                    <span className="text-xs font-semibold text-[#6D1D3A]">
                      (Student, Father &amp; Mother Aadhaar Required *)
                    </span>
                  </h2>
                  <p className="text-xs text-[#52555E] mt-0.5 flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-[#059669] shrink-0" />
                    <span>
                      Stored privately &amp; encrypted. Upload Aadhaar cards for Student, Father &amp; Mother; Photo &amp; Birth Certificate are optional online.
                    </span>
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {DOCUMENT_SLOTS.map((slot) => {
                    const uploadedDoc = (formData.documents || []).find(
                      (d) => d.type === slot.type
                    );
                    const isUploading = uploadingSlot === slot.type;
                    const slotErr = uploadErrors[slot.type];

                    return (
                      <div
                        key={slot.type}
                        className={`p-3.5 rounded-lg border flex flex-col justify-between gap-3 ${
                          uploadedDoc
                            ? "border-[#059669]/50 bg-[#F7FDF9]"
                            : slot.required
                            ? "border-[#6D1D3A]/35 bg-[#FAF7F2]/80"
                            : "border-[#DFD4C1] bg-[#FAF7F2]/70"
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-start gap-1.5 text-[#1F2024]">
                            {slot.isPhoto ? (
                              <Camera size={15} className="text-[#6D1D3A] shrink-0 mt-0.5" />
                            ) : (
                              <FileText size={15} className="text-[#6D1D3A] shrink-0 mt-0.5" />
                            )}
                            <span className="text-xs font-bold leading-tight">
                              {slot.label}{" "}
                              {slot.required ? (
                                <span className="text-[#6D1D3A]">*</span>
                              ) : (
                                <span className="text-[#52555E] font-normal">(Optional)</span>
                              )}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#52555E]">{slot.hint}</p>
                        </div>

                        {uploadedDoc ? (
                          <div className="space-y-2">
                            {slot.isPhoto && photoPreviewUrl && (
                              <img
                                src={photoPreviewUrl}
                                alt="Student preview"
                                className="w-16 h-16 object-cover rounded-md border border-[#DFD4C1]"
                              />
                            )}
                            <p className="text-[11px] font-semibold text-[#059669] truncate">
                              Uploaded: {uploadedDoc.original_name}
                            </p>
                            <button
                              type="button"
                              onClick={() => handleRemoveDocument(slot.type)}
                              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6D1D3A] hover:underline cursor-pointer"
                            >
                              <Trash2 size={12} />
                              <span>Remove</span>
                            </button>
                          </div>
                        ) : (
                          <div>
                            <label
                              htmlFor={`upload_${slot.type}`}
                              className={`w-full h-10 px-3 rounded-lg border border-[#DFD4C1] bg-[#FFFDF8] hover:bg-[#EAE2D3]/60 text-xs font-bold text-[#1F2024] flex items-center justify-center gap-1.5 transition-colors ${
                                isUploading ? "opacity-60 pointer-events-none" : "cursor-pointer"
                              }`}
                            >
                              {isUploading ? (
                                <>
                                  <Loader2 size={13} className="animate-spin text-[#6D1D3A]" />
                                  <span>Uploading...</span>
                                </>
                              ) : (
                                <>
                                  <Upload size={13} className="text-[#6D1D3A]" />
                                  <span>Choose File</span>
                                </>
                              )}
                            </label>
                            <input
                              id={`upload_${slot.type}`}
                              type="file"
                              accept={slot.accept}
                              className="sr-only"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleFileUpload(slot, file);
                                e.target.value = "";
                              }}
                            />
                          </div>
                        )}

                        {slotErr && (
                          <p className="text-[11px] font-semibold text-[#6D1D3A] leading-snug">
                            {slotErr}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ==========================================================
              STEP 3: REVIEW & SUBMIT
              ========================================================== */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#1F2024]">
                  Review Your Application
                </h2>
                <p className="text-xs sm:text-[13px] text-[#52555E] mt-0.5">
                  Please check all details carefully before submitting. You will receive an instant digital slip.
                </p>
              </div>

              <div className="rounded-lg border border-[#DFD4C1] overflow-hidden divide-y divide-[#EAE2D3] text-sm">
                <div className="px-4 py-3 bg-[#FAF7F2] flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2F3B59]">
                    Wing &amp; Child Details
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentStep(1);
                      setFormError("");
                    }}
                    className="text-xs font-bold text-[#6D1D3A] hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                </div>

                <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-[#FFFDF8]">
                  <div>
                    <span className="text-[11px] text-[#52555E] block">Wing / Class Applied</span>
                    <span className="font-bold text-[#6D1D3A]">
                      {selectedOption.name} ({selectedOption.stageLabel})
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-[#52555E] block">Child&apos;s Full Name</span>
                    <span className="font-bold text-[#1F2024]">
                      {formData.first_name} {formData.last_name}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-[#52555E] block">Date of Birth</span>
                    <span className="font-semibold text-[#1F2024]">
                      {formatReadableDob(formData.date_of_birth)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-[#52555E] block">Gender</span>
                    <span className="font-semibold text-[#1F2024]">
                      {GENDERS.find((g) => g.id === formData.gender)?.label || formData.gender}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-[#52555E] block">Category &amp; Religion</span>
                    <span className="font-semibold text-[#1F2024]">
                      {formData.category} · Islam
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-[#52555E] block">Blood Group</span>
                    <span className="font-semibold text-[#1F2024]">
                      {formData.blood_group || "Not Provided"}
                    </span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-[11px] text-[#52555E] block">
                      Student&apos;s Aadhaar Number
                    </span>
                    <span className="font-semibold text-[#1F2024] font-mono">
                      {formData.student_aadhaar_number
                        ? formatAadhaarDisplay(formData.student_aadhaar_number)
                        : "Not Provided"}
                    </span>
                  </div>
                </div>

                <div className="px-4 py-3 bg-[#FAF7F2] flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2F3B59]">
                    Parents, Address &amp; Documents
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentStep(2);
                      setFormError("");
                    }}
                    className="text-xs font-bold text-[#6D1D3A] hover:underline cursor-pointer"
                  >
                    Edit
                  </button>
                </div>

                <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-[#FFFDF8]">
                  <div>
                    <span className="text-[11px] text-[#52555E] block">Father&apos;s Details</span>
                    <span className="font-bold text-[#1F2024] block">
                      {formData.father_name}
                    </span>
                    <span className="text-xs text-[#52555E] block">
                      {formData.father_phone}
                      {formData.father_occupation ? ` · ${formData.father_occupation}` : ""}
                    </span>
                    <span className="text-xs font-mono text-[#1F2024] block">
                      Aadhaar: {formatAadhaarDisplay(formData.father_aadhaar_number)}
                    </span>
                    {formData.father_email && (
                      <span className="text-xs text-[#52555E] block">{formData.father_email}</span>
                    )}
                  </div>
                  <div>
                    <span className="text-[11px] text-[#52555E] block">Mother&apos;s Details</span>
                    <span className="font-bold text-[#1F2024] block">
                      {formData.mother_name}
                    </span>
                    <span className="text-xs text-[#52555E] block">
                      {formData.mother_phone || "Phone not provided"}
                      {formData.mother_occupation ? ` · ${formData.mother_occupation}` : ""}
                    </span>
                    <span className="text-xs font-mono text-[#1F2024] block">
                      Aadhaar: {formatAadhaarDisplay(formData.mother_aadhaar_number)}
                    </span>
                    {formData.mother_email && (
                      <span className="text-xs text-[#52555E] block">{formData.mother_email}</span>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-[11px] text-[#52555E] block">
                      Registered WhatsApp Numbers
                    </span>
                    <span className="font-semibold text-[#1F2024]">
                      WhatsApp 1: {formData.whatsapp_number} &nbsp;·&nbsp; WhatsApp 2:{" "}
                      {formData.secondary_whatsapp_number}
                    </span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-[11px] text-[#52555E] block">Home Address</span>
                    <span className="font-semibold text-[#1F2024]">
                      {formData.address}, {formData.city}, {formData.district}, {formData.state} –{" "}
                      {formData.pin_code}
                    </span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-[11px] text-[#52555E] block">School Bus Transport</span>
                    <span className="font-semibold text-[#1F2024]">
                      {formData.requires_transport
                        ? `Yes — Pickup Point: ${formData.transport_pickup_location}`
                        : "Not Required (Parent Drop & Pickup)"}
                    </span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-[11px] text-[#52555E] block">Uploaded Documents</span>
                    <span className="font-semibold text-[#1F2024]">
                      {formData.documents && formData.documents.length > 0
                        ? formData.documents.map((d) => d.label).join(", ")
                        : "None uploaded online (will bring originals at campus)"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Document Checklist */}
              <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#DFD4C1] text-xs text-[#52555E] space-y-1.5">
                <p className="font-bold text-[#1F2024] text-[13px]">
                  Original documents to bring during campus verification:
                </p>
                <ol className="list-decimal list-inside space-y-1 leading-relaxed">
                  <li>Student&apos;s Aadhaar Card, Father&apos;s Aadhaar Card &amp; Mother&apos;s Aadhaar Card (Required)</li>
                  <li>Child&apos;s Birth Certificate (Municipal / Panchayat)</li>
                  <li>4 passport-size photographs of the child &amp; 1 each of parents</li>
                  {!isPrePrimarySelected && (
                    <li>Previous Report Card &amp; Transfer Certificate (for Class II &amp; Class III)</li>
                  )}
                </ol>
              </div>

              {/* Declaration Checkbox */}
              <label className="flex items-start gap-3 p-4 rounded-lg border border-[#DFD4C1] bg-[#FFFDF8] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.declaration_accepted}
                  onChange={(e) => updateField("declaration_accepted", e.target.checked)}
                  className="w-5 h-5 mt-0.5 accent-[#6D1D3A] rounded shrink-0 cursor-pointer"
                />
                <span className="text-xs sm:text-[13px] text-[#1F2024] leading-relaxed">
                  I confirm that the above details are correct and agree to follow the admission guidelines of Mahmud International School, Rupahi.
                </span>
              </label>
            </div>
          )}

          {/* Footer Navigation Controls (Distinct keys & non-wrapping mobile buttons) */}
          <div className="pt-5 border-t border-[#EAE2D3] flex items-center justify-between gap-3">
            {currentStep > 1 ? (
              <button
                key="btn-back"
                type="button"
                onClick={handleBack}
                disabled={submitting}
                className="h-12 sm:h-11 px-4 sm:px-5 rounded-lg border border-[#DFD4C1] bg-[#FAF7F2] text-sm font-semibold text-[#1F2024] hover:bg-[#EAE2D3] flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                <ArrowLeft size={15} />
                <span>Back</span>
              </button>
            ) : (
              <p className="text-xs text-[#52555E] truncate">
                Selected: <strong className="text-[#1F2024]">{selectedOption.name}</strong>
              </p>
            )}

            {currentStep < 3 ? (
              <button
                key="btn-next"
                type="button"
                onClick={handleNext}
                className="h-12 sm:h-11 px-5 sm:px-6 rounded-lg bg-[#6D1D3A] hover:bg-[#55142B] text-[#FFFDF8] text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                <span>Next Step</span>
                <ArrowRight size={15} />
              </button>
            ) : (
              <button
                key="btn-submit"
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="h-12 sm:h-11 px-5 sm:px-7 rounded-lg bg-[#6D1D3A] hover:bg-[#55142B] text-[#FFFDF8] text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-60 shrink-0 whitespace-nowrap"
              >
                {submitting ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Form</span>
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
