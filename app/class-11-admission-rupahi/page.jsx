import React from "react";
import Link from "next/link";
import {
  Beaker,
  BookOpen,
  ArrowUpRight,
  CheckCircle2,
  Phone,
  Stethoscope,
  Award,
} from "lucide-react";
import AdmissionNavbar from "@/components/AdmissionNavbar";
import AdmissionFooter from "@/components/AdmissionFooter";
import {
  SCAT_REGISTRATION_URL,
  SCHOOL_HELPLINE_DISPLAY,
  SCHOOL_HELPLINE_SECONDARY,
  SCHOOL_HELPLINE_TEL,
} from "@/lib/constants";

export const metadata = {
  title:
    "Class 11 Science & Arts Admission 2027–2028 (MIS Ignite Wing) | Mahmud International School Rupahi",
  description:
    "Apply for Class XI Science (PCM/PCB/PCMB) and Arts admissions under MIS Ignite Wing at Mahmud International School, Rupahi, Nagaon, Assam. Integrated NEET, JEE, UPSC & APSC coaching with modern labs and residential hostel.",
  keywords: [
    "class 11 science admission rupahi",
    "class 11 arts admission rupahi",
    "mis ignite wing mahmud international school",
    "senior secondary school rupahi nagaon",
    "neet jee coaching school rupahi",
    "upsc apsc foundation arts school nagaon",
    "best junior college rupahi nagaon",
  ],
  alternates: {
    canonical: "https://admission.misrupahi.com/class-11-admission-rupahi",
  },
  openGraph: {
    title:
      "Class 11 Science & Arts Admission (MIS Ignite Wing) | Mahmud International School Rupahi",
    description:
      "MIS Ignite Wing (Class XI–XII Science & Arts) in Rupahi, Nagaon — integrated NEET, JEE, UPSC & APSC preparation, modern laboratories, and residential hostel.",
    url: "https://admission.misrupahi.com/class-11-admission-rupahi",
    siteName: "Mahmud International School Admissions",
    locale: "en_IN",
    type: "article",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Course",
      name: "MIS Ignite Wing — Class 11 & 12 Senior Secondary (Science & Arts)",
      description:
        "Senior Secondary Science & Arts admissions in Rupahi, Nagaon, Assam with integrated NEET, JEE, UPSC & APSC preparation.",
      provider: {
        "@type": "School",
        name: "Mahmud International School",
        telephone: "+91-93650-34877",
        url: "https://admission.misrupahi.com",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Admission Portal",
          item: "https://admission.misrupahi.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Class 11 Science & Arts (MIS Ignite Wing)",
          item: "https://admission.misrupahi.com/class-11-admission-rupahi",
        },
      ],
    },
  ],
};

export default function Class11AdmissionRupahiPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F3EEE5] text-[#1F2024]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AdmissionNavbar />

      <main className="flex-1 py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-[#52555E]"
          >
            <Link href="/" className="hover:text-[#6D1D3A] transition-colors">
              Admission Portal
            </Link>
            <span className="text-[#C9BEA9]">/</span>
            <span className="text-[#1F2024] font-semibold">
              Class XI Science &amp; Arts (MIS Ignite Wing)
            </span>
          </nav>

          {/* Editorial Hero */}
          <section className="bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] border-t-[3px] border-t-[#6D1D3A] p-6 sm:p-10 text-center space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D1D3A]">
              MIS Ignite Wing · Senior Secondary Admissions 2027–2028
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1F2024] tracking-tight leading-tight max-w-2xl mx-auto">
              Class XI Science &amp; Arts Admissions in Rupahi
            </h1>
            <p className="text-sm sm:text-[15px] text-[#52555E] max-w-2xl mx-auto leading-relaxed">
              Focused board preparation in <strong className="text-[#1F2024]">Science &amp; Arts</strong> with expert faculty, hands-on laboratories, practicing Islamic values, and integrated{" "}
              <strong className="text-[#1F2024]">NEET, JEE, UPSC &amp; APSC</strong> mentorship.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-3">
              <a
                href={SCAT_REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#6D1D3A] hover:bg-[#55142B] text-[#FFFDF8] text-sm font-semibold transition-colors"
              >
                <span>Register for Class XI via SCAT 2026</span>
                <ArrowUpRight size={15} />
              </a>
              <a
                href={SCHOOL_HELPLINE_TEL}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FAF7F2] hover:bg-[#EAE2D3] border border-[#DFD4C1] text-[#1F2024] text-sm font-semibold transition-colors"
              >
                <Phone size={14} className="text-[#6D1D3A]" />
                <span>Stream Counseling: {SCHOOL_HELPLINE_DISPLAY}</span>
              </a>
            </div>
          </section>

          {/* 2 Official Streams: Science & Arts */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Science Stream */}
            <div className="p-6 bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#F7ECF0] border border-[#6D1D3A]/20 text-[#6D1D3A] flex items-center justify-center shrink-0">
                  <Beaker size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-[#1F2024] leading-tight">
                    Science Stream
                  </h2>
                  <p className="text-xs font-semibold text-[#6D1D3A]">
                    PCM / PCB / PCMB · Integrated NEET &amp; JEE
                  </p>
                </div>
              </div>

              <ul className="text-xs sm:text-[13px] text-[#52555E] space-y-2.5 pt-1">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-[#6D1D3A] shrink-0 mt-0.5" />
                  <span>Physics, Chemistry, Mathematics, Biology &amp; Computer Science</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-[#6D1D3A] shrink-0 mt-0.5" />
                  <span>Dedicated experimental Physics, Chemistry &amp; Biology laboratories</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-[#6D1D3A] shrink-0 mt-0.5" />
                  <span>Structured NEET &amp; JEE test series built directly into daily timetable</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-[#6D1D3A] shrink-0 mt-0.5" />
                  <span>Separate residential hostel &amp; evening doubt-clearing mentorship</span>
                </li>
              </ul>
            </div>

            {/* Arts Stream */}
            <div className="p-6 bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#EAE2D3]/70 border border-[#DFD4C1] text-[#2F3B59] flex items-center justify-center shrink-0">
                  <BookOpen size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-[#1F2024] leading-tight">
                    Arts &amp; Humanities
                  </h2>
                  <p className="text-xs font-semibold text-[#2F3B59]">
                    Civil Services Focus · UPSC &amp; APSC Foundation
                  </p>
                </div>
              </div>

              <ul className="text-xs sm:text-[13px] text-[#52555E] space-y-2.5 pt-1">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-[#2F3B59] shrink-0 mt-0.5" />
                  <span>Political Science, History, Economics, Sociology &amp; Geography</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-[#2F3B59] shrink-0 mt-0.5" />
                  <span>Integrated UPSC, APSC &amp; CUET foundation orientation seminars</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-[#2F3B59] shrink-0 mt-0.5" />
                  <span>Essay writing, debate, public speaking &amp; analytical reasoning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-[#2F3B59] shrink-0 mt-0.5" />
                  <span>Personalised board mentorship &amp; ethical character development</span>
                </li>
              </ul>
            </div>
          </section>

          {/* SCAT Scholarship Banner */}
          <section className="bg-[#2F3B59] text-[#FFFDF8] rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-xl">
              <div className="flex items-center gap-2 text-[#F59E0B] text-xs font-bold uppercase tracking-wider">
                <Award size={15} />
                <span>Merit Scholarships via SCAT 2026</span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold">
                Appear in SCAT 2026 for Class XI Admission &amp; Scholarships
              </h2>
              <p className="text-xs sm:text-sm text-[#EAE2D3] leading-relaxed">
                Open to Class X students from SEBA, CBSE, and ICSE boards. Scholarships up to ₹ 1,50,000/- for top performers. Call{" "}
                <strong className="text-white">
                  {SCHOOL_HELPLINE_DISPLAY} / {SCHOOL_HELPLINE_SECONDARY}
                </strong>{" "}
                for stream guidance.
              </p>
            </div>
            <a
              href={SCAT_REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-lg bg-[#FFFDF8] hover:bg-[#EAE2D3] text-[#1F2024] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Register on SCAT</span>
              <ArrowUpRight size={15} />
            </a>
          </section>

          {/* Note for Younger Siblings */}
          <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#DFD4C1] text-xs text-[#52555E] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <Stethoscope size={15} className="text-[#6D1D3A] shrink-0" />
              <span>
                Looking for Pre-Primary or Primary admission (Iqra Wing, Genesis Wing, or Prism Wing Class I–III)?
              </span>
            </span>
            <Link
              href="/#admission-wizard-card"
              className="font-bold text-[#6D1D3A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Apply Online Here →
            </Link>
          </div>
        </div>
      </main>

      <AdmissionFooter />
    </div>
  );
}
