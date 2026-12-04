"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import {
  IS_ADMISSION_FORM_OPEN,
  EARLY_WINGS_ONLY_MODE,
  SCAT_REGISTRATION_URL,
} from "@/lib/constants";

export default function AdmissionHero() {
  return (
    <section className="w-full bg-[#FAF7F2] border-b border-[#DFD4C1] pt-7 pb-6 sm:pt-10 sm:pb-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        {/* Clean Editorial Kicker — Zero Pill Badges */}
        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#6D1D3A]">
          Academic Session 2027–2028 &nbsp;·&nbsp; Rupahi, Nagaon (Assam)
        </p>

        {/* Dignified Page Heading */}
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1F2024] tracking-tight leading-tight mt-2">
          {IS_ADMISSION_FORM_OPEN && EARLY_WINGS_ONLY_MODE
            ? "Online Admission Registration"
            : "Online Student Admission Registration"}
        </h1>

        {/* Clear, Easy-to-Read Subtitle */}
        <p className="text-sm sm:text-[15px] text-[#52555E] max-w-2xl mx-auto mt-2.5 leading-relaxed">
          {IS_ADMISSION_FORM_OPEN && EARLY_WINGS_ONLY_MODE
            ? "Admissions are open for Iqra Wing, Genesis Wing, and Prism Wing (Class I to Class III) — uniting practicing Islamic values with modern English-medium education. Complete the form below in 3 simple steps."
            : "Mahmud International School, Rupahi — uniting practicing Islamic values with modern English-medium academics."}
        </p>

        {/* Quiet Editorial Wing Strip (Plain Typography + Hairline Dividers, Zero Pill Badges) */}
        <div className="mt-5 pt-4 border-t border-[#DFD4C1] flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs font-semibold text-[#2F3B59]">
          <span>Iqra Wing (Pre-Primary 1)</span>
          <span className="text-[#DFD4C1] hidden sm:inline" aria-hidden="true">|</span>
          <span>Genesis Wing (Pre-Primary 2)</span>
          <span className="text-[#DFD4C1] hidden sm:inline" aria-hidden="true">|</span>
          <span>Prism Wing (Class I – III)</span>
          <span className="text-[#DFD4C1] hidden sm:inline" aria-hidden="true">|</span>
          <span>Islamic &amp; Modern Curriculum</span>
        </div>

        {/* Higher Wings / SCAT Cross-Link */}
        {IS_ADMISSION_FORM_OPEN && EARLY_WINGS_ONLY_MODE && (
          <p className="mt-3.5 text-xs text-[#52555E]">
            Applying for{" "}
            <span className="font-semibold text-[#1F2024]">
              Quantum Wing (IV–V), Foundation Wing (VI–VIII), MIS Ignite Wing (XI–XII)
            </span>{" "}
            or Hifz-ul-Qur&apos;an?{" "}
            <a
              href={SCAT_REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-bold text-[#6D1D3A] hover:text-[#55142B] underline underline-offset-4"
            >
              <span>Register via SCAT 2026</span>
              <ArrowUpRight size={12} />
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
