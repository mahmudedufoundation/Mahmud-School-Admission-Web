import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Phone,
  ArrowRight,
  Radio,
  Navigation,
} from "lucide-react";
import AdmissionNavbar from "@/components/AdmissionNavbar";
import AdmissionFooter from "@/components/AdmissionFooter";
import {
  SCHOOL_HELPLINE_DISPLAY,
  SCHOOL_HELPLINE_SECONDARY,
  SCHOOL_HELPLINE_TEL,
} from "@/lib/constants";

export const metadata = {
  title:
    "School Bus Transport Routes Across Rupahi & Nagaon | Mahmud International School",
  description:
    "Explore GPS-tracked school bus routes covering Rupahi Town, Juria, Batadrava, Dhing Gate, Alitangani, Samaguri, and Nagaon Sadar at Mahmud International School. Safe transport with speed governors and female attendants.",
  keywords: [
    "school bus transport rupahi juria",
    "school bus facility rupahi nagaon",
    "gps bus route rupahihat batadrava",
    "school bus nagaon assam",
    "safe student transport rupahi",
  ],
  alternates: {
    canonical: "https://admission.misrupahi.com/school-bus-routes-rupahi",
  },
  openGraph: {
    title: "School Bus Transport Routes | Mahmud International School Rupahi",
    description:
      "Safe, GPS-tracked daily student transportation with female attendants across Rupahi, Juria, Batadrava, Samaguri, and Nagaon.",
    url: "https://admission.misrupahi.com/school-bus-routes-rupahi",
    siteName: "Mahmud International School Admissions",
    locale: "en_IN",
    type: "article",
  },
};

const ROUTES_DATA = [
  {
    name: "Route 1 — Rupahi Town & Rupahihat Circular",
    stoppages: [
      "Rupahi BDO Office",
      "Rupahihat Main Market",
      "Chowk Bazar",
      "Khatowal Tiniali",
      "MIS Campus Gate",
    ],
    timing: "Morning: 07:45 AM · Afternoon: 03:15 PM",
  },
  {
    name: "Route 2 — Juria Corridor",
    stoppages: [
      "Juria Bazar",
      "Telia Bebejia",
      "Bhangamur",
      "Dagaon",
      "Rupahi College Point",
      "MIS Campus Gate",
    ],
    timing: "Morning: 07:30 AM · Afternoon: 03:30 PM",
  },
  {
    name: "Route 3 — Batadrava & Dhing Gate",
    stoppages: [
      "Batadrava Than Chariali",
      "Kujidah",
      "Dhing Gate",
      "Rupahi Bypass",
      "MIS Campus Gate",
    ],
    timing: "Morning: 07:25 AM · Afternoon: 03:40 PM",
  },
  {
    name: "Route 4 — Alitangani & Samaguri Link",
    stoppages: [
      "Alitangani Bazar",
      "Balisatra",
      "Samaguri Tiniali",
      "Rupahi North Gate",
      "MIS Campus Gate",
    ],
    timing: "Morning: 07:20 AM · Afternoon: 03:45 PM",
  },
  {
    name: "Route 5 — Nagaon Town Express",
    stoppages: [
      "Nagaon Police Point",
      "Haiborgaon",
      "Khutikatia",
      "Purana Gudaam",
      "MIS Campus Gate",
    ],
    timing: "Morning: 07:15 AM · Afternoon: 03:50 PM",
  },
];

const SAFETY_FEATURES = [
  {
    icon: Radio,
    title: "Live GPS Fleet Tracking",
    desc: "Every bus is GPS-enabled so routes and arrival timings remain closely monitored by the school desk.",
  },
  {
    icon: ShieldCheck,
    title: "Female Bus Attendants",
    desc: "Dedicated female attendants assist young Iqra Wing, Genesis Wing & Prism Wing children while boarding.",
  },
  {
    icon: Navigation,
    title: "Speed Governors & First Aid",
    desc: "Regulated 40 km/h speed limits, verified drivers, fire safety equipment, and first-aid kits on every bus.",
  },
];

export default function SchoolBusRoutesRupahiPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F3EEE5] text-[#1F2024]">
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
              School Bus Routes (Rupahi &amp; Nagaon)
            </span>
          </nav>

          {/* Editorial Hero */}
          <section className="bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] border-t-[3px] border-t-[#6D1D3A] p-6 sm:p-10 text-center space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D1D3A]">
              GPS School Transport Network · Session 2027–2028
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1F2024] tracking-tight leading-tight max-w-2xl mx-auto">
              School Bus Transport Routes in Rupahi, Juria &amp; Nagaon
            </h1>
            <p className="text-sm sm:text-[15px] text-[#52555E] max-w-2xl mx-auto leading-relaxed">
              Safe daily pickup and drop with live GPS tracking, speed governors, certified drivers, and female attendants for children from{" "}
              <strong className="text-[#1F2024]">Iqra Wing to Class XII</strong>.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-3">
              <Link
                href="/#admission-wizard-card"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#6D1D3A] hover:bg-[#55142B] text-[#FFFDF8] text-sm font-semibold transition-colors"
              >
                <span>Apply &amp; Select Bus Transport</span>
                <ArrowRight size={15} />
              </Link>
              <a
                href={SCHOOL_HELPLINE_TEL}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FAF7F2] hover:bg-[#EAE2D3] border border-[#DFD4C1] text-[#1F2024] text-sm font-semibold transition-colors"
              >
                <Phone size={14} className="text-[#6D1D3A]" />
                <span>Transport Desk: {SCHOOL_HELPLINE_DISPLAY}</span>
              </a>
            </div>
          </section>

          {/* Safety Standards */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {SAFETY_FEATURES.map((item) => {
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

          {/* Active Routes List (Clean Editorial Cards — Zero Emoji Chips or Pill Badges) */}
          <section className="space-y-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D1D3A]">
                Daily Coverage
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1F2024] mt-1">
                Active Bus Routes &amp; Stoppage Schedule
              </h2>
            </div>

            <div className="bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] divide-y divide-[#EAE2D3]">
              {ROUTES_DATA.map((route) => (
                <div key={route.name} className="p-5 space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="font-bold text-sm sm:text-base text-[#1F2024]">
                      {route.name}
                    </h3>
                    <span className="text-xs font-semibold text-[#6D1D3A]">
                      {route.timing}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#52555E] leading-relaxed">
                    <span className="font-semibold text-[#2F3B59]">Stops: </span>
                    {route.stoppages.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Direct CTA */}
          <section className="bg-[#2F3B59] text-[#FFFDF8] p-6 sm:p-8 rounded-xl text-center space-y-3">
            <h2 className="text-lg sm:text-xl font-extrabold">
              Reserve Your Child&apos;s Bus Seat for Session 2027–2028
            </h2>
            <p className="text-xs sm:text-sm text-[#EAE2D3] max-w-lg mx-auto leading-relaxed">
              Simply choose &ldquo;Yes, we need school bus transport&rdquo; in{" "}
              <strong className="text-white">Step 2</strong> of the online admission form and enter your nearest pickup point. For custom stop enquiries, call{" "}
              <strong className="text-white">
                {SCHOOL_HELPLINE_DISPLAY} / {SCHOOL_HELPLINE_SECONDARY}
              </strong>
              .
            </p>
            <div className="pt-2">
              <Link
                href="/#admission-wizard-card"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFFDF8] hover:bg-[#EAE2D3] text-[#1F2024] font-bold rounded-lg text-xs sm:text-sm transition-colors"
              >
                <span>Open Online Admission Form</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <AdmissionFooter />
    </div>
  );
}
