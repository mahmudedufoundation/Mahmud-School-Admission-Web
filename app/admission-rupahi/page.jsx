import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Bus,
  Home,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
  Phone,
  Clock,
} from "lucide-react";
import AdmissionNavbar from "@/components/AdmissionNavbar";
import AdmissionFooter from "@/components/AdmissionFooter";
import {
  ACADEMIC_WING_MATRIX,
  SCAT_REGISTRATION_URL,
  SCHOOL_HELPLINE_DISPLAY,
  SCHOOL_HELPLINE_SECONDARY,
  SCHOOL_HELPLINE_TEL,
} from "@/lib/constants";

export const metadata = {
  title:
    "Best English Medium School in Rupahi | Admission 2027–2028 | Mahmud International School",
  description:
    "Mahmud International School, Rupahi, Nagaon, Assam unites practicing Islamic values with modern English-medium education across Iqra Wing, Genesis Wing, Prism Wing (Class I–III), Quantum Wing (IV–V), Foundation Wing (VI–VIII), MIS Ignite Wing (XI–XII Science & Arts), and Hifz-ul-Qur'an.",
  keywords: [
    "best school in rupahi",
    "school admission in rupahi",
    "english medium school in rupahi",
    "mahmud international school rupahi",
    "iqra wing genesis wing prism wing rupahi",
    "islamic modern school nagaon assam",
    "top schools in rupahihat nagaon",
    "school admission 2027 2028 rupahi",
  ],
  alternates: {
    canonical: "https://admission.misrupahi.com/admission-rupahi",
  },
  openGraph: {
    title: "Best English Medium School in Rupahi | Mahmud International School",
    description:
      "Admissions open for Session 2027–2028 at Mahmud International School, Rupahi — Iqra Wing, Genesis Wing & Prism Wing (Class I–III) online, plus SCAT 2026 for higher wings.",
    url: "https://admission.misrupahi.com/admission-rupahi",
    siteName: "Mahmud International School Admissions",
    locale: "en_IN",
    type: "article",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["School", "EducationalOrganization", "LocalBusiness"],
      "@id": "https://admission.misrupahi.com/#school",
      name: "Mahmud International School",
      alternateName: ["MIS Rupahi", "Mahmud School Rupahi"],
      url: "https://admission.misrupahi.com/admission-rupahi",
      telephone: "+91-93650-34877",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Rupahi Town, Near Block Development Office (BDO), Rupahi-Juria Road",
        addressLocality: "Rupahihat / Nagaon",
        addressRegion: "Assam",
        postalCode: "782125",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "26.4384",
        longitude: "92.6841",
      },
      areaServed: [
        "Rupahi",
        "Rupahihat",
        "Juria",
        "Batadrava",
        "Dhing",
        "Alitangani",
        "Samaguri",
        "Nagaon",
      ],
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
          name: "Admissions in Rupahi",
          item: "https://admission.misrupahi.com/admission-rupahi",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Which wings are open for online admission at Mahmud International School, Rupahi?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Direct online admission for Session 2027–2028 is open for Iqra Wing (Pre-Primary Year 1), Genesis Wing (Pre-Primary Year 2), and Prism Wing (Class I to Class III). Admissions for Quantum Wing (Class IV–V), Foundation Wing (VI–VIII), MIS Ignite Wing (Class XI–XII Science & Arts), and Hifz-ul-Qur'an are conducted via SCAT 2026.",
          },
        },
        {
          "@type": "Question",
          name: "What makes Mahmud International School unique in Rupahi, Nagaon?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Mahmud International School combines a practicing Islamic educational model (Tarbiyah, Adab, Nazra & Hifz-ul-Qur'an) with modern English-medium academics, smart classrooms, AI & Robotics literacy from Class IV, GPS school buses, and separate residential hostels.",
          },
        },
      ],
    },
  ],
};

const PILLARS = [
  {
    icon: GraduationCap,
    title: "Islamic & Modern English-Medium Model",
    desc: "Structured English-medium academics paired with daily Tarbiyah, Adab, Noorani Qaida, Nazra Qur'an, and STEM / AI literacy across every wing.",
  },
  {
    icon: Bus,
    title: "GPS School Bus Network",
    desc: "Daily supervised buses with female attendants covering Rupahi Town, Rupahihat, Juria, Batadrava, Dhing Gate, Alitangani, Samaguri & Nagaon.",
  },
  {
    icon: Home,
    title: "Disciplined Residential Boarding",
    desc: "Separate hostels for boys and girls (Class IV onwards & Hifz track) with 24/7 CCTV security, nutritious meals, and supervised evening study.",
  },
  {
    icon: ShieldCheck,
    title: "Fast 3-Step Online Admission",
    desc: "Apply from any mobile phone in 3 simple steps, upload documents securely, download your official PDF slip instantly, and track status anytime.",
  },
];

export default function AdmissionRupahiPage() {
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
            <span className="text-[#1F2024] font-semibold">Admissions in Rupahi</span>
          </nav>

          {/* Editorial Hero Card */}
          <section className="bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] border-t-[3px] border-t-[#6D1D3A] p-6 sm:p-10 text-center space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D1D3A]">
              Nurturing Iman · Shaping Futures · Rupahi, Nagaon (Assam)
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1F2024] tracking-tight leading-tight max-w-2xl mx-auto">
              Mahmud International School, Rupahi
            </h1>
            <p className="text-sm sm:text-[15px] text-[#52555E] max-w-2xl mx-auto leading-relaxed">
              Premier English-medium and residential institution uniting practicing Islamic values with modern academics — from{" "}
              <strong className="text-[#1F2024]">Iqra Wing</strong> to{" "}
              <strong className="text-[#1F2024]">MIS Ignite Wing (Class XII Science &amp; Arts)</strong>.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-3">
              <Link
                href="/#admission-wizard-card"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#6D1D3A] hover:bg-[#55142B] text-[#FFFDF8] text-sm font-semibold transition-colors"
              >
                <span>Apply Online (Pre-Primary – Class III)</span>
                <ArrowRight size={15} />
              </Link>
              <a
                href={SCHOOL_HELPLINE_TEL}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FAF7F2] hover:bg-[#EAE2D3] border border-[#DFD4C1] text-[#1F2024] text-sm font-semibold transition-colors"
              >
                <Phone size={14} className="text-[#6D1D3A]" />
                <span>Helpline: {SCHOOL_HELPLINE_DISPLAY}</span>
              </a>
            </div>
          </section>

          {/* 4 Institutional Pillars */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 sm:p-6 bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] space-y-2.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F7ECF0] border border-[#6D1D3A]/20 text-[#6D1D3A] flex items-center justify-center">
                    <Icon size={19} />
                  </div>
                  <h2 className="text-base font-bold text-[#1F2024]">{item.title}</h2>
                  <p className="text-xs sm:text-[13px] text-[#52555E] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </section>

          {/* Complete Academic Wings Directory */}
          <section className="bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] p-5 sm:p-8 space-y-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D1D3A]">
                Academic Session 2027–2028
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1F2024] mt-1">
                Official School Wings (Iqra Wing to Class XII)
              </h2>
            </div>

            <div className="divide-y divide-[#EAE2D3]">
              {ACADEMIC_WING_MATRIX.map((row) => (
                <div
                  key={row.wing}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-bold text-sm sm:text-base text-[#1F2024]">
                        {row.wing}
                      </span>
                      <span className="text-xs font-semibold text-[#2F3B59]">
                        ({row.level} · {row.age})
                      </span>
                    </div>
                    <p className="text-xs text-[#52555E] leading-relaxed">{row.focus}</p>
                  </div>

                  {row.openNow ? (
                    <Link
                      href="/#admission-wizard-card"
                      className="text-xs font-bold text-[#6D1D3A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      Open Online →
                    </Link>
                  ) : (
                    <a
                      href={SCAT_REGISTRATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2F3B59] hover:text-[#6D1D3A] underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>Apply via SCAT 2026</span>
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Campus Location & Direct CTA */}
          <section className="bg-[#2F3B59] text-[#FFFDF8] rounded-xl p-6 sm:p-8 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
              Campus Location &amp; Visiting Hours
            </p>
            <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight">
              Visit Mahmud International School, Rupahi
            </h2>
            <p className="text-xs sm:text-sm text-[#EAE2D3] leading-relaxed max-w-2xl">
              Conveniently located in Rupahi Town near the Block Development Office (BDO) on Rupahi–Juria Road, connected across Nagaon district.
            </p>
            <div className="pt-1 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#FFFDF8]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-[#F59E0B] shrink-0" />
                <span>Rupahi Town, Near BDO Office, Nagaon, Assam – 782125</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} className="text-[#F59E0B] shrink-0" />
                <span>Mon – Sat: 08:30 AM – 03:30 PM</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone size={14} className="text-[#F59E0B] shrink-0" />
                <span>
                  {SCHOOL_HELPLINE_DISPLAY} / {SCHOOL_HELPLINE_SECONDARY}
                </span>
              </span>
            </div>

            <div className="pt-4 border-t border-[#FFFDF8]/15 flex flex-wrap gap-3">
              <Link
                href="/#admission-wizard-card"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FFFDF8] hover:bg-[#EAE2D3] text-[#1F2024] text-xs sm:text-sm font-bold transition-colors"
              >
                <span>Start Online Admission Form</span>
                <ArrowRight size={14} />
              </Link>
              <a
                href={SCAT_REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg border border-[#FFFDF8]/30 hover:bg-[#FFFDF8]/10 text-[#FFFDF8] text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>SCAT 2026 (Class IV–XII)</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </section>
        </div>
      </main>

      <AdmissionFooter />
    </div>
  );
}
