"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import {
  IS_ADMISSION_FORM_OPEN,
  SCAT_REGISTRATION_URL,
  SCHOOL_HELPLINE_DISPLAY,
  SCHOOL_HELPLINE_SECONDARY,
  SCHOOL_HELPLINE_TEL,
} from "@/lib/constants";

export default function AdmissionFooter() {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="w-full border-t border-[#DFD4C1] bg-[#FFFDF8] pt-10 pb-8 text-[#52555E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-9 border-b border-[#EAE2D3]">
          {/* Col 1: School Identity */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#FAF7F2] border border-[#DFD4C1] p-1 flex items-center justify-center shrink-0">
                <img
                  src="/images/logo.png"
                  alt="Mahmud International School"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#1F2024] leading-tight">
                  Mahmud International School
                </h3>
                <p className="text-[10px] text-[#6D1D3A] font-bold tracking-wider uppercase mt-0.5">
                  Nurturing Iman · Shaping Futures
                </p>
              </div>
            </div>
            <p className="text-xs text-[#52555E] leading-relaxed">
              Uniting practicing Islamic values with modern English-medium education in Rupahi, Nagaon, Assam.
            </p>
            <p className="text-[11px] font-semibold text-[#2F3B59]">
              Iqra Wing · Genesis Wing · Prism Wing · Quantum · Foundation · MIS Ignite
            </p>
          </div>

          {/* Col 2: Main Website Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-[#1F2024] text-xs uppercase tracking-wider">
              Main Website
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { label: "School Home (misrupahi.com)", href: "https://www.misrupahi.com/" },
                { label: "About Campus & Vision", href: "https://www.misrupahi.com/about" },
                { label: "Academic Wings & Curriculum", href: "https://www.misrupahi.com/academics-info" },
                { label: "Labs & Infrastructure", href: "https://www.misrupahi.com/infrastructure" },
                { label: "Faculty Directory", href: "https://www.misrupahi.com/faculty" },
                { label: "Student & Staff Login", href: "https://www.misrupahi.com/login" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#6D1D3A] transition-colors inline-flex items-center gap-1"
                  >
                    <span>{link.label}</span>
                    <ExternalLink size={10} className="opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Admissions */}
          <div className="space-y-3">
            <h4 className="font-bold text-[#1F2024] text-xs uppercase tracking-wider">
              Admissions 2027–2028
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                {IS_ADMISSION_FORM_OPEN ? (
                  <button
                    type="button"
                    onClick={scrollToTop}
                    className="hover:text-[#6D1D3A] transition-colors cursor-pointer text-left"
                  >
                    Apply Online — Iqra, Genesis &amp; Prism Wing (Class I–III)
                  </button>
                ) : (
                  <a
                    href={SCAT_REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#6D1D3A] transition-colors inline-flex items-center gap-1"
                  >
                    <span>SCAT 2026 Exam Registration</span>
                    <ExternalLink size={10} className="opacity-50" />
                  </a>
                )}
              </li>
              <li>
                <a
                  href={SCAT_REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#6D1D3A] transition-colors inline-flex items-center gap-1"
                >
                  <span>SCAT 2026 (Higher Classes)</span>
                  <ExternalLink size={10} className="opacity-50" />
                </a>
              </li>
              <li>
                <Link href="/admission-rupahi" className="hover:text-[#6D1D3A] transition-colors">
                  Admissions in Rupahi
                </Link>
              </li>
              <li>
                <Link href="/class-11-admission-rupahi" className="hover:text-[#6D1D3A] transition-colors">
                  Class XI Science &amp; Arts (MIS Ignite)
                </Link>
              </li>
              <li>
                <Link href="/school-bus-routes-rupahi" className="hover:text-[#6D1D3A] transition-colors">
                  GPS Bus Routes
                </Link>
              </li>
              <li>
                <Link href="/hostel-school-rupahi" className="hover:text-[#6D1D3A] transition-colors">
                  Residential Boarding &amp; Hostel
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#6D1D3A] transition-colors">
                  Admission Terms &amp; Rules
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#6D1D3A] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Admissions Office */}
          <div className="space-y-3">
            <h4 className="font-bold text-[#1F2024] text-xs uppercase tracking-wider">
              Admissions Office
            </h4>
            <div className="space-y-2 text-xs">
              <p className="flex items-start gap-2">
                <MapPin size={14} className="text-[#6D1D3A] shrink-0 mt-0.5" />
                <span>Rupahi Town, Near BDO Office, Nagaon, Assam – 782125</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={14} className="text-[#6D1D3A] shrink-0" />
                <a href={SCHOOL_HELPLINE_TEL} className="hover:text-[#6D1D3A] transition-colors">
                  {SCHOOL_HELPLINE_DISPLAY} / {SCHOOL_HELPLINE_SECONDARY}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail size={14} className="text-[#6D1D3A] shrink-0" />
                <a href="mailto:admissions@misrupahi.com" className="hover:text-[#6D1D3A] transition-colors">
                  admissions@misrupahi.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock size={14} className="text-[#6D1D3A] shrink-0" />
                <span>Mon – Sat: 8:30 AM – 3:30 PM</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#52555E] gap-3">
          <p>© {new Date().getFullYear()} Mahmud Educational Foundation. All Rights Reserved.</p>

          <div className="flex items-center gap-4 font-medium">
            <Link href="/privacy" className="hover:text-[#6D1D3A] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-[#DFD4C1]">|</span>
            <Link href="/terms" className="hover:text-[#6D1D3A] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
