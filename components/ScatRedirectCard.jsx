"use client";

import React from "react";
import { ArrowUpRight, ExternalLink, Phone } from "lucide-react";
import {
  SCAT_REGISTRATION_URL,
  SCHOOL_HELPLINE_DISPLAY,
  SCHOOL_HELPLINE_TEL,
} from "@/lib/constants";

const SCAT_HIGHLIGHTS = [
  {
    title: "Merit Scholarships",
    description:
      "Scholarships up to ₹ 1,50,000/- for meritorious students joining Session 2027–2028.",
  },
  {
    title: "Eligible Wings",
    description:
      "Hifz-ul-Qur'an, Quantum Wing (IV–V), Foundation Wing (VI–VIII) & MIS Ignite Wing (Class XI).",
  },
  {
    title: "Campus Exam & Admit Card",
    description:
      "Offline test at Rupahi Campus with online registration and instant admit card download.",
  },
];

export default function ScatRedirectCard() {
  return (
    <div id="admission-wizard-card" className="w-full max-w-3xl mx-auto px-4 sm:px-6">
      <div className="bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] border-t-[3px] border-t-[#6D1D3A] overflow-hidden">
        <div className="bg-[#FAF7F2] border-b border-[#DFD4C1] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-[#1F2024]">
            Regular Admission Form (2027–2028) — Currently Paused
          </span>
          <span className="font-bold uppercase tracking-wider text-[#6D1D3A]">
            SCAT 2026 Open
          </span>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2 text-center max-w-xl mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6D1D3A]">
              Scholarship cum Admission Test
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1F2024]">
              Apply for SCAT 2026 Exam Registration
            </h2>
            <p className="text-sm text-[#52555E] leading-relaxed">
              Registrations are open for the{" "}
              <strong className="font-semibold text-[#1F2024]">
                Scholarship cum Admission Test (SCAT 2026)
              </strong>{" "}
              on our official school portal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[#EAE2D3] py-5">
            {SCAT_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="space-y-1">
                <h3 className="text-sm font-bold text-[#1F2024]">{item.title}</h3>
                <p className="text-xs text-[#52555E] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a
              href={SCAT_REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#6D1D3A] hover:bg-[#55142B] text-[#FFFDF8] text-sm font-semibold transition-colors"
            >
              <span>Register for SCAT 2026</span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href={SCHOOL_HELPLINE_TEL}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FAF7F2] hover:bg-[#EAE2D3] text-[#1F2024] text-sm font-semibold border border-[#DFD4C1] transition-colors"
            >
              <Phone size={15} className="text-[#6D1D3A]" />
              <span>Helpline: {SCHOOL_HELPLINE_DISPLAY}</span>
            </a>
          </div>

          <div className="text-center">
            <a
              href="https://www.misrupahi.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52555E] hover:text-[#6D1D3A] transition-colors"
            >
              <span>Visit official website (misrupahi.com)</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
