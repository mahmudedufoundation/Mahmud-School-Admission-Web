import React from "react";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import AdmissionNavbar from "@/components/AdmissionNavbar";
import AdmissionFooter from "@/components/AdmissionFooter";
import {
  SCHOOL_HELPLINE_DISPLAY,
  SCHOOL_HELPLINE_SECONDARY,
} from "@/lib/constants";

export const metadata = {
  title: "Student Data Privacy Policy | Mahmud International School Admissions",
  description:
    "Official Privacy Policy for Mahmud International School Online Admission Portal. Learn how student information and uploaded documents are stored securely and safeguarded.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F3EEE5] text-[#1F2024]">
      <AdmissionNavbar />

      <main className="flex-1 py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F2024] hover:text-[#6D1D3A] transition-colors bg-[#FFFDF8] px-3.5 py-2 rounded-lg border border-[#DFD4C1]"
            >
              <ArrowLeft size={14} />
              <span>Back to Admission Portal</span>
            </Link>
          </div>

          <article className="bg-[#FFFDF8] rounded-xl border border-[#DFD4C1] border-t-[3px] border-t-[#6D1D3A] p-6 sm:p-10 space-y-8">
            <header className="pb-6 border-b border-[#EAE2D3] space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D1D3A]">
                Student Data Protection Policy
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2024] tracking-tight">
                Privacy Policy
              </h1>
              <p className="text-xs sm:text-sm text-[#52555E]">
                Academic Session 2027–2028 · Mahmud International School, Rupahi, Nagaon, Assam
              </p>
            </header>

            <div className="space-y-7 text-xs sm:text-sm text-[#52555E] leading-relaxed">
              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#1F2024]">
                  1. Commitment to Student &amp; Family Privacy
                </h2>
                <p>
                  Mahmud International School (MIS), Rupahi, Nagaon, Assam is committed to safeguarding the personal data of children, parents, and guardians who apply via{" "}
                  <code className="text-[#6D1D3A] bg-[#FAF7F2] border border-[#DFD4C1] px-1.5 py-0.5 rounded text-xs font-mono">
                    admission.misrupahi.com
                  </code>
                  , in accordance with India&apos;s Digital Personal Data Protection (DPDP) Act and strict institutional privacy standards.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-base font-bold text-[#1F2024]">
                  2. Information &amp; Documents Collected
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#EAE2D3] space-y-1">
                    <h3 className="font-bold text-[#1F2024] text-xs">
                      Child Demographics
                    </h3>
                    <p className="text-xs text-[#52555E]">
                      Full name, date of birth, gender, category, optional blood group, and chosen wing/class (Iqra, Genesis, or Prism Wing).
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#EAE2D3] space-y-1">
                    <h3 className="font-bold text-[#1F2024] text-xs">
                      Parent &amp; Guardian Contacts
                    </h3>
                    <p className="text-xs text-[#52555E]">
                      Father, mother, or guardian names, mobile numbers, optional email/occupation, and residential address.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#EAE2D3] space-y-1">
                    <h3 className="font-bold text-[#1F2024] text-xs">
                      Uploaded Verification Files
                    </h3>
                    <p className="text-xs text-[#52555E]">
                      Optional Student Photo, Birth Certificate, and Aadhaar Card — verified for file integrity and stored privately.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#EAE2D3] space-y-1">
                    <h3 className="font-bold text-[#1F2024] text-xs">
                      Transport &amp; Prior Schooling
                    </h3>
                    <p className="text-xs text-[#52555E]">
                      Optional school bus pickup point and previous school details for Class I–III applicants.
                    </p>
                  </div>
                </div>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#1F2024]">
                  3. Private Storage, Access Control &amp; Security
                </h2>
                <div className="p-4 bg-[#FAF7F2] border border-[#DFD4C1] border-l-[3px] border-l-[#6D1D3A] rounded-lg space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-[#1F2024] text-xs">
                    <Lock size={14} className="text-[#6D1D3A]" />
                    <span>Zero Public Exposure &amp; Zero Commercial Sharing</span>
                  </div>
                  <p className="text-xs text-[#52555E] leading-relaxed">
                    All submitted records are protected by HTTPS encryption, Row-Level Security (RLS) restricted strictly to authorized school administrators, rate limiting, and private non-public cloud document storage. Student and parent data is never sold, shared, or rented to third parties.
                  </p>
                </div>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#1F2024]">
                  4. How Your Data Is Used
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Processing Session 2027–2028 admission eligibility and generating your official PDF receipt slip.</li>
                  <li>Contacting parents via phone, SMS, or WhatsApp for campus document verification and interaction dates.</li>
                  <li>Planning safe GPS school bus routes and student enrollment records upon final confirmation.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#1F2024]">
                  5. Parent Rights &amp; Corrections
                </h2>
                <p>
                  Parents and guardians may inspect their submitted record, request spelling or phone corrections, or withdraw an application anytime by contacting the Admissions Office with their Application Reference Number.
                </p>
              </section>

              <section className="space-y-3 pt-5 border-t border-[#EAE2D3]">
                <h2 className="text-base font-bold text-[#1F2024]">
                  6. Privacy &amp; Admissions Contact
                </h2>
                <div className="p-4 bg-[#FAF7F2] rounded-lg border border-[#DFD4C1] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="font-bold text-[#1F2024] block mb-0.5">
                      Admissions Helpline
                    </span>
                    <span>
                      {SCHOOL_HELPLINE_DISPLAY} / {SCHOOL_HELPLINE_SECONDARY}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-[#1F2024] block mb-0.5">
                      Official Email
                    </span>
                    <span>admissions@misrupahi.com</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#1F2024] block mb-0.5">
                      Campus Address
                    </span>
                    <span>Rupahi Town, Nagaon, Assam – 782125</span>
                  </div>
                </div>
              </section>
            </div>
          </article>
        </div>
      </main>

      <AdmissionFooter />
    </div>
  );
}
