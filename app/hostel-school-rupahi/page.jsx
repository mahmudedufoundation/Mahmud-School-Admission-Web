import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Utensils,
  Clock,
  CheckCircle2,
  Phone,
  ArrowUpRight,
  BookOpen,
  Lock,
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
    "School with Hostel in Rupahi, Nagaon | Residential Boarding 2027–2028 | Mahmud International School",
  description:
    "Safe, disciplined residential boarding school with separate boys and girls hostels in Rupahi, Nagaon, Assam. 24/7 CCTV, resident wardens, nutritious meals, Salah routine, and supervised study for Class IV–XII & Hifz-ul-Qur'an.",
  keywords: [
    "school with hostel in rupahi assam",
    "boarding school in rupahi nagaon",
    "hostel school in rupahi",
    "islamic residential school assam",
    "hifz ul quran hostel school nagaon",
    "hostel facility rupahihat nagaon",
  ],
  alternates: {
    canonical: "https://admission.misrupahi.com/hostel-school-rupahi",
  },
  openGraph: {
    title: "School with Hostel in Rupahi, Nagaon | Mahmud International School",
    description:
      "Separate on-campus residential boarding for boys and girls in Rupahi, Assam with 24/7 security, nutritious meals, and supervised evening study.",
    url: "https://admission.misrupahi.com/hostel-school-rupahi",
    siteName: "Mahmud International School Admissions",
    locale: "en_IN",
    type: "article",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Accommodation",
      name: "Mahmud International School Residential Hostel",
      description:
        "On-campus separate residential boarding for boys and girls in Rupahi, Nagaon, Assam with 24/7 security, resident wardens, Islamic routine, and evening academic mentorship.",
      telephone: "+91-93650-34877",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rupahi Town, Near BDO Office",
        addressLocality: "Rupahihat, Nagaon",
        addressRegion: "Assam",
        postalCode: "782125",
        addressCountry: "IN",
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
          name: "Residential Hostel & Boarding",
          item: "https://admission.misrupahi.com/hostel-school-rupahi",
        },
      ],
    },
  ],
};

const AMENITIES = [
  {
    icon: Lock,
    title: "Separate Boys & Girls Hostels",
    desc: "Strictly segregated residential blocks supervised round-the-clock by caring resident wardens.",
  },
  {
    icon: Utensils,
    title: "Hygienic & Nutritious Dining",
    desc: "Purified RO drinking water and 4 fresh, balanced daily meals prepared in a clean campus kitchen.",
  },
  {
    icon: Clock,
    title: "Supervised Study & Islamic Routine",
    desc: "Structured daily timetable uniting five-time Salah, Qur'an revision, and faculty-guided evening study.",
  },
  {
    icon: ShieldCheck,
    title: "24/7 Security & CCTV Coverage",
    desc: "Gated campus with perimeter security guards, controlled visitor entry, and 24/7 CCTV monitoring.",
  },
  {
    icon: BookOpen,
    title: "Quiet Study & Reading Hall",
    desc: "Dedicated distraction-free study hours with resident subject teachers for homework and exam prep.",
  },
  {
    icon: CheckCircle2,
    title: "Health & Medical Support",
    desc: "On-campus first-aid support with prompt access to nearby clinics and hospitals in Rupahi & Nagaon.",
  },
];

export default function HostelSchoolRupahiPage() {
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
              Residential Boarding &amp; Hostel
            </span>
          </nav>

          {/* Editorial Hero */}
          <section className="bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] border-t-[3px] border-t-[#6D1D3A] p-6 sm:p-10 text-center space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D1D3A]">
              Residential Campus · Session 2027–2028
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1F2024] tracking-tight leading-tight max-w-2xl mx-auto">
              Safe &amp; Disciplined Residential Hostel in Rupahi, Assam
            </h1>
            <p className="text-sm sm:text-[15px] text-[#52555E] max-w-2xl mx-auto leading-relaxed">
              A caring, disciplined Islamic and academic environment with separate hostels for boys and girls — available for{" "}
              <strong className="text-[#1F2024]">
                Quantum Wing (Class IV–V), Foundation Wing (VI–VIII), MIS Ignite Wing (XI–XII) &amp; Hifz-ul-Qur&apos;an
              </strong>
              .
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-3">
              <a
                href={SCAT_REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#6D1D3A] hover:bg-[#55142B] text-[#FFFDF8] text-sm font-semibold transition-colors"
              >
                <span>Apply for Boarding via SCAT 2026</span>
                <ArrowUpRight size={15} />
              </a>
              <a
                href={SCHOOL_HELPLINE_TEL}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FAF7F2] hover:bg-[#EAE2D3] border border-[#DFD4C1] text-[#1F2024] text-sm font-semibold transition-colors"
              >
                <Phone size={14} className="text-[#6D1D3A]" />
                <span>Hostel Desk: {SCHOOL_HELPLINE_DISPLAY}</span>
              </a>
            </div>
          </section>

          {/* 6 Amenities */}
          <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {AMENITIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] space-y-2"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#F7ECF0] border border-[#6D1D3A]/20 text-[#6D1D3A] flex items-center justify-center">
                    <Icon size={17} />
                  </div>
                  <h2 className="font-bold text-sm text-[#1F2024]">{item.title}</h2>
                  <p className="text-xs text-[#52555E] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </section>

          {/* Campus Visit Banner */}
          <section className="bg-[#2F3B59] text-[#FFFDF8] p-6 sm:p-8 rounded-xl text-center space-y-3">
            <h2 className="text-lg sm:text-xl font-extrabold">
              Plan a Campus &amp; Hostel Visit in Rupahi
            </h2>
            <p className="text-xs sm:text-sm text-[#EAE2D3] max-w-lg mx-auto leading-relaxed">
              Parents are welcome Monday to Saturday (08:30 AM – 03:30 PM) to inspect the dormitories, dining hall, and meet our resident wardens. Call{" "}
              <strong className="text-white">
                {SCHOOL_HELPLINE_DISPLAY} / {SCHOOL_HELPLINE_SECONDARY}
              </strong>
              .
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href={SCAT_REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#FFFDF8] hover:bg-[#EAE2D3] text-[#1F2024] font-bold rounded-lg text-xs sm:text-sm transition-colors"
              >
                <span>Register for SCAT 2026</span>
                <ArrowUpRight size={14} />
              </a>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-[#FFFDF8]/30 hover:bg-[#FFFDF8]/10 text-[#FFFDF8] font-semibold rounded-lg text-xs sm:text-sm transition-colors"
              >
                <span>Pre-Primary – Class III Form</span>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <AdmissionFooter />
    </div>
  );
}
