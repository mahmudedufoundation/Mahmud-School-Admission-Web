"use client";

import React, { useState } from "react";
import { ChevronDown, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  IS_ADMISSION_FORM_OPEN,
  EARLY_WINGS_ONLY_MODE,
  SCAT_REGISTRATION_URL,
  ACADEMIC_WING_MATRIX,
} from "@/lib/constants";

const FAQ_ITEMS = [
  {
    q: "Which wings and classes are open for online admission (Session 2027–2028)?",
    a: "Online admission on this portal is open for Iqra Wing (Pre-Primary Year 1, Age 3–4), Genesis Wing (Pre-Primary Year 2, Age 4–5), and Prism Wing (Class I, Class II & Class III). Admissions for Quantum Wing (Class IV–V), Foundation Wing (Class VI–VIII), MIS Ignite Wing (Class XI–XII), and Hifz-ul-Qur'an are conducted through SCAT 2026 at www.misrupahi.com/scat.",
  },
  {
    q: "What is the difference between Iqra Wing, Genesis Wing, and Prism Wing?",
    a: "Iqra Wing (Age 3–4) is Pre-Primary Year 1 focusing on joyful English phonics, early numbers, daily Duas, Adab, and Noorani Qaida basics. Genesis Wing (Age 4–5) is Pre-Primary Year 2 building reading, writing, numeracy, Arabic literacy, and Class I readiness. Prism Wing covers Class I to Class III with strong English, Mathematics, EVS, early computer literacy, and Nazra Qur'an preparing students for Quantum Wing (Class IV–V).",
  },
  {
    q: "How are the higher classes structured at Mahmud International School?",
    a: "After Prism Wing (Class I–III), students progress into Quantum Wing (Class IV–V, with AI & Robotics literacy), Foundation Wing (Class VI–VIII, STEM & Olympiad readiness), Secondary (Class IX–X), and MIS Ignite Wing (Class XI–XII Science & Arts with NEET/JEE/UPSC/APSC mentoring). Hifz-ul-Qur'an runs as an integrated spiritual and modern track.",
  },
  {
    q: "What documents can I upload or bring for campus verification?",
    a: "You can securely upload a clear photo of the Student Photo (JPG/PNG up to 2 MB), Birth Certificate (JPG/PNG/PDF up to 3 MB), and Aadhaar Card (JPG/PNG/PDF up to 3 MB) directly in Step 2, or bring originals during campus verification along with 4 passport photos and previous Report Card/TC for Class II–III.",
  },
  {
    q: "Which areas are covered by school bus transport?",
    a: "Our GPS-tracked school buses with female attendants cover Rupahi Town, Rupahihat, BDO Road, Juria, Batadrava, Dhing Gate, Alitangani, Samaguri, Khatowal, and Nagaon Sadar.",
  },
  {
    q: "How can I track my submitted application?",
    a: "Click 'Track Status' in the top bar anytime and enter either your Application Reference Number (MIS-ADM-2027-XXXX) or your registered parent mobile number.",
  },
];

const BUS_COVERAGE_AREAS = [
  "Rupahi Town",
  "Rupahihat BDO Road",
  "Juria Bazar",
  "Batadrava",
  "Dhing Gate",
  "Alitangani",
  "Samaguri",
  "Khatowal",
  "Nagaon Sadar",
];

export default function AdmissionFaqSection({ onScrollToForm }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="admission-faq-section"
      className="w-full bg-[#EAE2D3]/55 border-t border-[#DFD4C1] py-10 sm:py-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
        {/* 1. Complete Academic Wings & Eligibility Matrix */}
        <div id="academic-wings-matrix" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D1D3A]">
                Academic Architecture · Session 2027–2028
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1F2024] tracking-tight mt-1">
                All School Wings &amp; Age Eligibility
              </h2>
            </div>

            {IS_ADMISSION_FORM_OPEN ? (
              <button
                type="button"
                onClick={onScrollToForm}
                className="px-4 py-2.5 sm:py-2 bg-[#6D1D3A] hover:bg-[#55142B] text-[#FFFDF8] text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto shrink-0"
              >
                <span>Apply Online (Pre-Primary – Class III)</span>
                <ArrowRight size={13} />
              </button>
            ) : (
              <a
                href={SCAT_REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 sm:py-2 bg-[#6D1D3A] hover:bg-[#55142B] text-[#FFFDF8] text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto shrink-0"
              >
                <span>Register for SCAT</span>
                <ArrowUpRight size={13} />
              </a>
            )}
          </div>

          {/* Mobile Card Layout (100% Zero Horizontal Overflow on Phones) */}
          <div className="sm:hidden space-y-2.5">
            {ACADEMIC_WING_MATRIX.map((row) => {
              const isOpen = !EARLY_WINGS_ONLY_MODE || row.openNow;
              return (
                <div
                  key={row.wing}
                  className={`p-4 rounded-xl border ${
                    isOpen
                      ? "bg-[#FFFDF8] border-[#6D1D3A]/35 border-l-[3px] border-l-[#6D1D3A]"
                      : "bg-[#FFFDF8] border-[#DFD4C1]"
                  } space-y-1.5`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-extrabold text-[#1F2024]">{row.wing}</h3>
                      <p className="text-xs text-[#52555E]">{row.level}</p>
                    </div>
                    {isOpen ? (
                      <span className="text-xs font-bold text-[#6D1D3A] whitespace-nowrap">
                        Open Online
                      </span>
                    ) : (
                      <a
                        href={SCAT_REGISTRATION_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#2F3B59] underline underline-offset-2 whitespace-nowrap"
                      >
                        Via SCAT 2026
                      </a>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-[#2F3B59]">
                    Age: {row.age} &nbsp;·&nbsp; {row.timing}
                  </p>
                  <p className="text-xs text-[#52555E] leading-relaxed">{row.focus}</p>
                </div>
              );
            })}
          </div>

          {/* Desktop Table Layout */}
          <div className="hidden sm:block bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F2] text-[#2F3B59] font-bold border-b border-[#DFD4C1] uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Wing &amp; Classes</th>
                    <th className="py-3 px-4">Min. Age (31 Mar)</th>
                    <th className="py-3 px-4">Hours</th>
                    <th className="py-3 px-4">Islamic &amp; Modern Focus</th>
                    <th className="py-3 px-4">Admission</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE2D3] text-[#1F2024]">
                  {ACADEMIC_WING_MATRIX.map((row) => (
                    <tr
                      key={row.wing}
                      className={
                        EARLY_WINGS_ONLY_MODE && row.openNow
                          ? "bg-[#F7ECF0]/45"
                          : "hover:bg-[#FAF7F2]/80 transition-colors"
                      }
                    >
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-[#1F2024] block">{row.wing}</span>
                        <span className="text-[11px] text-[#52555E]">{row.level}</span>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#1F2024] whitespace-nowrap">
                        {row.age}
                      </td>
                      <td className="py-3.5 px-4 text-[#52555E] whitespace-nowrap">
                        {row.timing}
                      </td>
                      <td className="py-3.5 px-4 text-[#52555E] leading-relaxed">
                        {row.focus}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap font-bold">
                        {!EARLY_WINGS_ONLY_MODE || row.openNow ? (
                          <span className="text-[#6D1D3A]">Open Online</span>
                        ) : (
                          <a
                            href={SCAT_REGISTRATION_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#2F3B59] hover:text-[#6D1D3A] underline underline-offset-2 font-semibold"
                          >
                            Via SCAT 2026
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 2. Frequently Asked Questions */}
        <div className="space-y-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D1D3A]">
              Parent Guidelines
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1F2024] tracking-tight mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] divide-y divide-[#EAE2D3]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full text-left px-4 sm:px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#FAF7F2]/80 transition-colors cursor-pointer"
                  >
                    <span className="font-bold text-[#1F2024] text-sm leading-snug">
                      {item.q}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`text-[#6D1D3A] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-4 text-[#52555E] text-xs sm:text-[13px] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Plain Editorial School Bus Coverage Note */}
        <div className="p-5 rounded-xl bg-[#FFFDF8] border border-[#DFD4C1] space-y-2">
          <h3 className="text-sm font-bold text-[#1F2024]">Daily GPS School Bus Coverage</h3>
          <p className="text-xs sm:text-[13px] text-[#52555E] leading-relaxed">
            Supervised daily pickup and drop routes with female attendants serve:{" "}
            <span className="font-semibold text-[#1F2024]">
              {BUS_COVERAGE_AREAS.join(" · ")}
            </span>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
