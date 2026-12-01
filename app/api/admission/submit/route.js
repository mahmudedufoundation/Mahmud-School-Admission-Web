import { NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import {
  DEFAULT_SCHOOL_ID,
  IS_ADMISSION_FORM_OPEN,
  NURSERY_ONLY_MODE,
  NURSERY_CLASS_ID,
  ALLOWED_CLASS_IDS,
} from "@/lib/constants";

function generateApplicationNumber() {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `MIS-ADM-2027-${randomSuffix}`;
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

    const body = await request.json();
    const supabase = getAdminSupabase();

    const {
      first_name,
      last_name,
      date_of_birth,
      gender,
      blood_group,
      category,
      religion,
      applying_for_class_id,
      father_name,
      father_phone,
      father_email,
      father_occupation,
      mother_name,
      mother_phone,
      mother_email,
      mother_occupation,
      guardian_name,
      guardian_phone,
      primary_contact,
      address,
      city,
      district,
      state,
      pin_code,
      prev_school_name,
      prev_class,
      prev_score_percentage,
      requires_transport,
      transport_pickup_location,
      requires_hostel,
      documents = [],
    } = body;

    // Validate required fields
    if (!first_name || !last_name || !date_of_birth || !gender || !applying_for_class_id) {
      return NextResponse.json(
        { error: "Student first name, last name, date of birth, gender, and class are required." },
        { status: 400 }
      );
    }

    // Strict Nursery-only enforcement on server
    if (
      NURSERY_ONLY_MODE &&
      Array.isArray(ALLOWED_CLASS_IDS) &&
      !ALLOWED_CLASS_IDS.includes(applying_for_class_id)
    ) {
      return NextResponse.json(
        {
          error:
            "Online admission is currently open exclusively for Nursery (Session 2027–2028). For higher classes or scholarship exam, please visit https://www.misrupahi.com/scat.",
        },
        { status: 400 }
      );
    }

    // Reject future DOB
    const parsedDob = new Date(date_of_birth);
    if (Number.isNaN(parsedDob.getTime()) || parsedDob > new Date()) {
      return NextResponse.json(
        { error: "Please enter a valid student date of birth." },
        { status: 400 }
      );
    }

    const primaryPhoneDigits = String(
      father_phone || mother_phone || guardian_phone || ""
    ).replace(/\D/g, "");

    if (primaryPhoneDigits.length < 10) {
      return NextResponse.json(
        { error: "A valid 10-digit parent/guardian contact phone number is required." },
        { status: 400 }
      );
    }

    if (!address || !city || !pin_code) {
      return NextResponse.json(
        { error: "Complete address, city, and PIN code are required." },
        { status: 400 }
      );
    }

    // 1. Resolve Active Session
    let activeSessionId = null;
    const { data: sessionRows } = await supabase
      .from("academic_sessions")
      .select("id")
      .eq("is_active", true)
      .limit(1);

    if (sessionRows && sessionRows.length > 0) {
      activeSessionId = sessionRows[0].id;
    } else {
      const { data: anySession } = await supabase
        .from("academic_sessions")
        .select("id")
        .limit(1);
      activeSessionId = anySession?.[0]?.id || "7c39068e-d826-48c3-b663-a6310da8e6ed";
    }

    // 2. Insert into isolated admission_applications table (retry on serial collision)
    const basePayload = {
      school_id: DEFAULT_SCHOOL_ID,
      academic_session_id: activeSessionId,
      applying_for_class_id: NURSERY_ONLY_MODE ? NURSERY_CLASS_ID : applying_for_class_id,
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      date_of_birth,
      gender,
      blood_group: blood_group || null,
      nationality: "Indian",
      religion: religion || null,
      category: category || "General",
      father_name: father_name?.trim() || null,
      father_phone: father_phone?.trim() || null,
      father_email: father_email?.trim() || null,
      father_occupation: father_occupation?.trim() || null,
      mother_name: mother_name?.trim() || null,
      mother_phone: mother_phone?.trim() || null,
      mother_email: mother_email?.trim() || null,
      mother_occupation: mother_occupation?.trim() || null,
      guardian_name: guardian_name?.trim() || null,
      guardian_phone: guardian_phone?.trim() || null,
      primary_contact: primary_contact || "father",
      address: address.trim(),
      city: city.trim(),
      district: district?.trim() || null,
      state: state?.trim() || "Assam",
      pin_code: pin_code.trim(),
      prev_school_name: prev_school_name?.trim() || null,
      prev_class: NURSERY_ONLY_MODE ? null : prev_class?.trim() || null,
      prev_score_percentage: NURSERY_ONLY_MODE
        ? null
        : prev_score_percentage
        ? parseFloat(prev_score_percentage)
        : null,
      requires_transport: !!requires_transport,
      transport_pickup_location: requires_transport
        ? transport_pickup_location?.trim() || null
        : null,
      requires_hostel: NURSERY_ONLY_MODE ? false : !!requires_hostel,
      documents: Array.isArray(documents) ? documents : [],
      status: "submitted",
    };

    let inserted = null;
    let insertError = null;

    for (let attempt = 0; attempt < 5; attempt++) {
      const appNumber = generateApplicationNumber();
      const res = await supabase
        .from("admission_applications")
        .insert({ ...basePayload, application_number: appNumber })
        .select("id, application_number, created_at")
        .single();

      if (!res.error) {
        inserted = res.data;
        insertError = null;
        break;
      }

      insertError = res.error;
      // Retry only if unique constraint collision on application_number
      if (res.error.code !== "23505") {
        break;
      }
    }

    if (insertError || !inserted) {
      console.error("[API: Admission Submit] Database insert error:", insertError);
      return NextResponse.json(
        { error: insertError?.message || "Failed to record admission application." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      applicationNumber: inserted.application_number,
      applicationId: inserted.id,
      createdAt: inserted.created_at,
      message: "Nursery admission application submitted successfully!",
    });
  } catch (err) {
    console.error("[API: Admission Submit] Internal exception:", err);
    return NextResponse.json(
      { error: err.message || "Internal server error occurred." },
      { status: 500 }
    );
  }
}
