import { NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import {
  DEFAULT_SCHOOL_ID,
  formatClassDisplayName,
  getBrandedClassName,
} from "@/lib/constants";

export async function GET(request) {
  try {
    // Rate limit status lookups: max 25 per 15 minutes per IP
    const ip = getClientIp(request);
    const limit = checkRateLimit("admission_track", ip, 25, 15 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Too many tracking requests. Please try again in ${Math.ceil(limit.retryAfterSec / 60)} minute(s).`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSec) },
        }
      );
    }

    const { searchParams } = new URL(request.url);
    const rawQuery = searchParams.get("q")?.trim() || "";
    const query = rawQuery.replace(/[^a-zA-Z0-9-]/g, "");

    if (!query || query.length < 6) {
      return NextResponse.json(
        {
          error:
            "Please enter your full Application Number (e.g. MIS-ADM-2027-XXXX) or 10-digit mobile number.",
        },
        { status: 400 }
      );
    }

    const supabase = getAdminSupabase();

    const { data: records, error } = await supabase
      .from("admission_applications")
      .select(`
        id,
        application_number,
        first_name,
        last_name,
        father_name,
        mother_name,
        guardian_name,
        status,
        created_at,
        applying_for_class_id,
        classes:applying_for_class_id(id, name, wing_name, stage_label, is_pre_primary),
        academic_sessions:academic_session_id(name)
      `)
      .eq("school_id", DEFAULT_SCHOOL_ID)
      .or(
        `application_number.ilike.%${query}%,father_phone.ilike.%${query}%,mother_phone.ilike.%${query}%,whatsapp_number.ilike.%${query}%,secondary_whatsapp_number.ilike.%${query}%,guardian_phone.ilike.%${query}%`
      )
      .order("created_at", { ascending: false })
      .limit(5);

    if (error) {
      console.error("[API: Admission Track] Query error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const enriched = (records || []).map((rec) => ({
      id: rec.id,
      application_number: rec.application_number,
      first_name: rec.first_name,
      last_name: rec.last_name,
      father_name: rec.father_name || rec.mother_name || rec.guardian_name || "Parent",
      status: rec.status,
      created_at: rec.created_at,
      session_name: rec.academic_sessions?.name || "2027-2028",
      applying_for_class_id: rec.applying_for_class_id,
      branded_class_name: rec.classes
        ? formatClassDisplayName(rec.classes)
        : getBrandedClassName(rec.applying_for_class_id),
    }));

    return NextResponse.json({ results: enriched });
  } catch (err) {
    console.error("[API: Admission Track] Exception:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
