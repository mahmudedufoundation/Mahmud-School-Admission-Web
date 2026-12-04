import React from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import AdmissionNavbar from "@/components/AdmissionNavbar";
import AdmissionFooter from "@/components/AdmissionFooter";
import {
  SCHOOL_HELPLINE_DISPLAY,
  SCHOOL_HELPLINE_SECONDARY,
} from "@/lib/constants";

export const metadata = {
  title: "Terms & Admission Regulations | Mahmud International School Admissions",
  description:
    "Official Terms, Conditions, and Admission Regulations for Academic Session 2027–2028 at Mahmud International School, Rupahi, Nagaon, Assam.",
};

export default function TermsPage() {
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
                Official Admission Regulations
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2024] tracking-tight">
                Terms &amp; Conditions
              </h1>
              <p className="text-xs sm:text-sm text-[#52555E]">
                Academic Session 2027–2028 · Mahmud International School, Rupahi, Nagaon, Assam
              </p>
            </header>

            <div className="space-y-7 text-xs sm:text-sm text-[#52555E] leading-relaxed">
              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#1F2024]">
                  1. Acceptance of Admission Terms
                </h2>
                <p>
                  By submitting an online admission registration form on{" "}
                  <strong className="text-[#1F2024]">admission.misrupahi.com</strong>, parents and legal guardians acknowledge that they have read, understood, and agreed to the admission rules, Practicing Islamic &amp; Modern Education code of conduct, and fee regulations established by the Mahmud Educational Foundation.
                </p>
              </section>

              <section className="space-y-2.5">
                <h2 className="text-base font-bold text-[#1F2024]">
                  2. Accuracy of Information &amp; Declaration
                </h2>
                <p>
                  All student details, dates of birth, category selections, parent contact information, and uploaded documents (Student Photo, Birth Certificate, Aadhaar Card) must be genuine and match official government records.
                </p>
                <div className="p-3.5 bg-[#F7ECF0] border border-[#6D1D3A]/30 rounded-lg text-[#55142B] text-xs flex items-start gap-2.5">
                  <AlertTriangle size={16} className="text-[#6D1D3A] shrink-0 mt-0.5" />
                  <p>
                    Submission of false, forged, or misleading information or documents will result in immediate cancellation of the application or admission at any stage.
                  </p>
                </div>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#1F2024]">
                  3. Campus Document Verification
                </h2>
                <p>
                  Receiving an Application Reference Number (
                  <code className="text-[#6D1D3A] bg-[#FAF7F2] border border-[#DFD4C1] px-1.5 py-0.5 rounded text-xs font-mono">
                    MIS-ADM-2027-XXXX
                  </code>
                  ) confirms online registration submission, not final enrolled admission. Final seat allotment requires in-person verification of originals at the Admissions Office:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Original Birth Certificate (Municipal Corporation / Registrar / Panchayat).</li>
                  <li>4 recent passport-size photographs of the child &amp; 1 each of parents.</li>
                  <li>Government Photo ID (Aadhaar / Voter ID) of Parent / Guardian (and Child, if available).</li>
                  <li>Previous Report Card &amp; countersigned Transfer Certificate (for Class II &amp; above).</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#1F2024]">
                  4. Wing Eligibility &amp; Seat Allotment
                </h2>
                <p>
                  Online admissions are open for <strong className="text-[#1F2024]">Iqra Wing</strong> (Pre-Primary Year 1, Age 3+), <strong className="text-[#1F2024]">Genesis Wing</strong> (Pre-Primary Year 2, Age 4+), and <strong className="text-[#1F2024]">Prism Wing</strong> (Class I–III). Higher wings (<strong className="text-[#1F2024]">Quantum Wing, Foundation Wing, MIS Ignite Wing &amp; Hifz-ul-Qur&apos;an</strong>) admit students through SCAT 2026 and seat availability. Age eligibility is calculated as of March 31, 2027.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-bold text-[#1F2024]">
                  5. Fees, Bus Transport &amp; Hostel Facilities
                </h2>
                <p>
                  Selected candidates must complete prescribed admission fees within the communicated deadline to confirm their seat. GPS bus transport and residential hostel boarding (for eligible senior wings) are optional services subject to route viability, seat availability, and campus safety rules.
                </p>
              </section>

              <section className="space-y-3 pt-5 border-t border-[#EAE2D3]">
                <h2 className="text-base font-bold text-[#1F2024]">
                  6. Admissions Office Contact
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
                      Office Hours
                    </span>
                    <span>Mon – Sat: 8:30 AM – 3:30 PM</span>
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
