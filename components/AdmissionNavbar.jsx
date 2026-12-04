"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Menu,
  X,
  Phone,
} from "lucide-react";
import {
  IS_ADMISSION_FORM_OPEN,
  PRE_PRIMARY_ONLY_MODE,
  SCAT_REGISTRATION_URL,
  SCHOOL_HELPLINE_DISPLAY,
  SCHOOL_HELPLINE_TEL,
} from "@/lib/constants";

export default function AdmissionNavbar({ onOpenTracker, onScrollToForm }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleApplyClick = () => {
    setMobileMenuOpen(false);
    if (onScrollToForm) {
      onScrollToForm();
    } else if (typeof window !== "undefined") {
      window.location.href = "/#admission-wizard-card";
    }
  };

  const handleScrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    if (typeof window !== "undefined") {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = `/#${sectionId}`;
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FFFDF8]/95 backdrop-blur-sm border-b border-[#DFD4C1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* School Logo & Identity */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group cursor-pointer">
          <div className="w-9 h-9 rounded-lg bg-[#FAF7F2] border border-[#DFD4C1] p-1 flex items-center justify-center shrink-0">
            <img
              src="/images/logo.png"
              alt="Mahmud International School Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="shrink-0">
            <span className="font-bold text-sm sm:text-[15px] text-[#1F2024] tracking-tight whitespace-nowrap block leading-tight">
              Mahmud International School
            </span>
            <span className="text-[11px] text-[#6D1D3A] font-semibold whitespace-nowrap block leading-none mt-1">
              {IS_ADMISSION_FORM_OPEN && PRE_PRIMARY_ONLY_MODE
                ? "Admissions · Session 2027–2028"
                : "Online Admissions · 2027–2028"}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-[13px] font-semibold text-[#52555E]">
          <a
            href="https://www.misrupahi.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#6D1D3A] transition-colors inline-flex items-center gap-1 py-1 whitespace-nowrap"
          >
            <span>Main Website</span>
            <ExternalLink size={12} className="opacity-60" />
          </a>
          <button
            type="button"
            onClick={() => handleScrollToSection("academic-wings-matrix")}
            className="hover:text-[#6D1D3A] transition-colors cursor-pointer py-1 whitespace-nowrap"
          >
            Wings &amp; Age Guide
          </button>
          <button
            type="button"
            onClick={() => handleScrollToSection("admission-faq-section")}
            className="hover:text-[#6D1D3A] transition-colors cursor-pointer py-1 whitespace-nowrap"
          >
            FAQs
          </button>
          <a
            href={SCHOOL_HELPLINE_TEL}
            className="hover:text-[#6D1D3A] transition-colors inline-flex items-center gap-1.5 py-1 whitespace-nowrap"
          >
            <Phone size={13} className="text-[#6D1D3A]" />
            <span>{SCHOOL_HELPLINE_DISPLAY}</span>
          </a>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {onOpenTracker && (
            <button
              type="button"
              onClick={onOpenTracker}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#1F2024] bg-[#FAF7F2] hover:bg-[#EAE2D3] border border-[#DFD4C1] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Search size={13} className="text-[#6D1D3A]" />
              <span className="hidden sm:inline">Track Status</span>
              <span className="sm:hidden">Track</span>
            </button>
          )}

          {IS_ADMISSION_FORM_OPEN ? (
            <button
              type="button"
              onClick={handleApplyClick}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#6D1D3A] hover:bg-[#55142B] text-[#FFFDF8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Apply Now</span>
              <ArrowRight size={13} />
            </button>
          ) : (
            <a
              href={SCAT_REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#6D1D3A] hover:bg-[#55142B] text-[#FFFDF8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Register for SCAT</span>
              <ArrowUpRight size={13} />
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden p-2 rounded-lg text-[#1F2024] hover:bg-[#EAE2D3]/60 transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#DFD4C1] bg-[#FFFDF8] px-4 py-4 space-y-3">
          <div className="divide-y divide-[#EAE2D3] text-sm font-medium text-[#1F2024]">
            <a
              href="https://www.misrupahi.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-2.5 hover:text-[#6D1D3A] transition-colors"
            >
              <span>Visit Main Website (misrupahi.com)</span>
              <ExternalLink size={13} className="text-[#52555E]" />
            </a>

            <button
              type="button"
              onClick={() => handleScrollToSection("academic-wings-matrix")}
              className="w-full text-left py-2.5 hover:text-[#6D1D3A] transition-colors cursor-pointer"
            >
              Academic Wings &amp; Age Guide
            </button>

            <button
              type="button"
              onClick={() => handleScrollToSection("admission-faq-section")}
              className="w-full text-left py-2.5 hover:text-[#6D1D3A] transition-colors cursor-pointer"
            >
              Admission FAQs
            </button>

            <Link
              href="/terms"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 hover:text-[#6D1D3A] transition-colors"
            >
              Terms &amp; Admission Rules
            </Link>

            <Link
              href="/privacy"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 hover:text-[#6D1D3A] transition-colors"
            >
              Privacy Policy
            </Link>
          </div>

          <div className="pt-2 border-t border-[#DFD4C1] flex items-center justify-between gap-2 text-xs">
            <a
              href={SCHOOL_HELPLINE_TEL}
              className="flex items-center gap-1.5 text-[#1F2024] font-semibold py-1.5"
            >
              <Phone size={13} className="text-[#6D1D3A]" />
              <span>{SCHOOL_HELPLINE_DISPLAY}</span>
            </a>

            {IS_ADMISSION_FORM_OPEN ? (
              <button
                type="button"
                onClick={handleApplyClick}
                className="px-4 py-2 bg-[#6D1D3A] text-[#FFFDF8] rounded-lg font-semibold hover:bg-[#55142B] transition-colors cursor-pointer"
              >
                Start Application
              </button>
            ) : (
              <a
                href={SCAT_REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1 px-4 py-2 bg-[#6D1D3A] text-[#FFFDF8] rounded-lg font-semibold"
              >
                <span>Register for SCAT</span>
                <ArrowUpRight size={12} />
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
