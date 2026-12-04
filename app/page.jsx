"use client";

import React, { useState } from "react";
import AdmissionNavbar from "@/components/AdmissionNavbar";
import AdmissionHero from "@/components/AdmissionHero";
import AdmissionWizard from "@/components/AdmissionWizard";
import ScatRedirectCard from "@/components/ScatRedirectCard";
import AdmissionFaqSection from "@/components/AdmissionFaqSection";
import AdmissionSuccessModal from "@/components/AdmissionSuccessModal";
import ApplicationTrackerModal from "@/components/ApplicationTrackerModal";
import AdmissionFooter from "@/components/AdmissionFooter";
import { IS_ADMISSION_FORM_OPEN } from "@/lib/constants";

export default function AdmissionHomePage() {
  const [successData, setSuccessData] = useState(null);
  const [trackerOpen, setTrackerOpen] = useState(false);

  const handleScrollToForm = () => {
    const el = document.getElementById("admission-wizard-card");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#F3EEE5] text-[#1F2024]">
      {/* Top Navigation */}
      <AdmissionNavbar
        onOpenTracker={() => setTrackerOpen(true)}
        onScrollToForm={handleScrollToForm}
      />

      {/* Editorial Hero Header */}
      <AdmissionHero onScrollToForm={handleScrollToForm} />

      {/* Main Simplified Admission Form */}
      <section className="py-6 sm:py-10 flex-1">
        {IS_ADMISSION_FORM_OPEN ? (
          <AdmissionWizard onSuccess={(data) => setSuccessData(data)} />
        ) : (
          <ScatRedirectCard />
        )}
      </section>

      {/* Academic Wing Matrix & Admission FAQs */}
      <AdmissionFaqSection onScrollToForm={handleScrollToForm} />

      {/* Footer */}
      <AdmissionFooter />

      {/* Success Acknowledgment Slip Modal */}
      {successData && (
        <AdmissionSuccessModal
          data={successData}
          onClose={() => setSuccessData(null)}
        />
      )}

      {/* Application Status Tracker Modal */}
      <ApplicationTrackerModal
        isOpen={trackerOpen}
        onClose={() => setTrackerOpen(false)}
      />
    </main>
  );
}
