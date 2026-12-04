import { NextResponse } from "next/server";
import { getAdminSupabase } from "@/lib/supabase";
import {
  DEFAULT_SCHOOL_ID,
  ACTIVE_SESSION_NAME,
  OPEN_ADMISSION_CLASSES,
  formatClassDisplayName,
} from "@/lib/constants";

export const dynamic = "force-dynamic";

function toRomanClassLabel(name = "") {
  const m = String(name).trim().match(/^class\s+(\d+)$/i);
  if (!m) return name;
  const map = { "1": "Class I", "2": "Class II", "3": "Class III", "4": "Class IV", "5": "Class V" };
  return map[m[1]] || name;
}

export async function GET() {
  try {
    const supabase = getAdminSupabase();

    const [{ data: classRows, error: classErr }, { data: sessionRows }] =
      await Promise.all([
        supabase
          .from("classes")
          .select(
            "id, name, code, numeric_level, wing_name, stage_label, age_criteria, min_age_short, school_hours, curriculum_summary, is_admission_open, is_pre_primary, display_order"
          )
          .eq("school_id", DEFAULT_SCHOOL_ID)
          .eq("is_admission_open", true)
          .order("display_order", { ascending: true })
          .order("numeric_level", { ascending: true }),
        supabase
          .from("academic_sessions")
          .select("id, name, start_date, end_date, is_active")
          .eq("school_id", DEFAULT_SCHOOL_ID)
          .eq("name", ACTIVE_SESSION_NAME)
          .limit(1),
      ]);

    if (classErr || !Array.isArray(classRows) || classRows.length === 0) {
      console.warn("[API: Admission Classes] Falling back to static list:", classErr?.message);
      return NextResponse.json({
        source: "fallback",
        session: { name: ACTIVE_SESSION_NAME },
        classes: OPEN_ADMISSION_CLASSES,
      });
    }

    const formatted = classRows.map((row) => {
      const shortLabel = row.is_pre_primary
        ? row.name
        : toRomanClassLabel(row.name);
      const displayName = formatClassDisplayName(row);

      return {
        id: row.id,
        name: displayName,
        dbName: row.name,
        shortLabel,
        code: row.code,
        wingName: row.wing_name || row.name,
        stageLabel: row.stage_label || row.wing_name || "",
        ageLabel: row.age_criteria || "",
        minAgeShort: row.min_age_short || "",
        timing: row.school_hours || "",
        summary: row.curriculum_summary || "",
        isPrePrimary: !!row.is_pre_primary,
        isAdmissionOpen: !!row.is_admission_open,
        numeric_level: row.numeric_level,
        display_order: row.display_order,
      };
    });

    return NextResponse.json(
      {
        source: "supabase",
        session: sessionRows?.[0] || { name: ACTIVE_SESSION_NAME },
        classes: formatted,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
        },
      }
    );
  } catch (err) {
    console.error("[API: Admission Classes] Exception:", err);
    return NextResponse.json({
      source: "fallback",
      session: { name: ACTIVE_SESSION_NAME },
      classes: OPEN_ADMISSION_CLASSES,
    });
  }
}
