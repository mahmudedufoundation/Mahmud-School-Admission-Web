"use client";

import React, { useState } from "react";
import { Printer, Share2, Copy, X, Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { generateReceiptPdf } from "@/lib/generateReceiptPdf";

export default function AdmissionSuccessModal({ data, onClose }) {
  const [downloading, setDownloading] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [printing, setPrinting] = useState(false);

  if (!data) return null;

  const handleCopyRef = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(data.applicationNumber);
      toast.success("Application number copied!");
    }
  };

  const handleDownloadPdf = async () => {
    try {
      setDownloading(true);
      const receipt = await generateReceiptPdf(data);
      receipt.download();
      toast.success("Official Admission Receipt PDF downloaded!");
    } catch (err) {
      console.error("Download PDF error:", err);
      toast.error("Could not generate PDF download. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  const handleShareWhatsApp = async () => {
    try {
      setSharing(true);
      const receipt = await generateReceiptPdf(data);

      if (
        typeof navigator !== "undefined" &&
        navigator.canShare &&
        navigator.canShare({ files: [receipt.file] })
      ) {
        await navigator.share({
          title: `MIS Admission Slip - ${data.applicationNumber}`,
          text: `Official Admission Slip for ${data.studentName} (${data.className}) at Mahmud International School. Application No: ${data.applicationNumber}`,
          files: [receipt.file],
        });
        toast.success("Document shared successfully!");
      } else {
        receipt.download();
        const text = encodeURIComponent(
          `Mahmud International School — Online Admission Confirmation\n\n` +
            `*Application No:* ${data.applicationNumber}\n` +
            `*Student:* ${data.studentName}\n` +
            `*Wing:* ${data.className}\n` +
            `*Parent:* ${data.fatherName || "Parent"}\n` +
            `*Mobile:* ${data.contactPhone}\n\n` +
            `Track online: https://admission.misrupahi.com`
        );
        window.open(`https://wa.me/?text=${text}`, "_blank");
        toast.info("PDF saved & WhatsApp opened!");
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error("Share error:", err);
        toast.error("Could not share document. Please download the PDF instead.");
      }
    } finally {
      setSharing(false);
    }
  };

  const handlePrint = async () => {
    try {
      setPrinting(true);
      const receipt = await generateReceiptPdf(data);
      const blobUrl = URL.createObjectURL(receipt.blob);

      const isMobile =
        typeof navigator !== "undefined" &&
        /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

      if (isMobile) {
        const newWin = window.open(blobUrl, "_blank");
        if (!newWin) window.print();
      } else {
        const iframe = document.createElement("iframe");
        iframe.style.position = "fixed";
        iframe.style.right = "0";
        iframe.style.bottom = "0";
        iframe.style.width = "0";
        iframe.style.height = "0";
        iframe.style.border = "none";
        iframe.src = blobUrl;
        document.body.appendChild(iframe);

        iframe.onload = () => {
          setTimeout(() => {
            try {
              iframe.contentWindow?.focus();
              iframe.contentWindow?.print();
            } catch {
              window.print();
            }
            setTimeout(() => {
              if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
              URL.revokeObjectURL(blobUrl);
            }, 60000);
          }, 300);
        };
      }
    } catch {
      window.print();
    } finally {
      setPrinting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F2024]/50 backdrop-blur-xs animate-fadeIn print-modal-container">
      <div className="relative w-full max-w-lg bg-[#FFFDF8] rounded-xl shadow-xl border border-[#DFD4C1] border-t-[3px] border-t-[#6D1D3A] overflow-hidden print-slip">
        {/* Header */}
        <div className="p-5 bg-[#FAF7F2] border-b border-[#DFD4C1] text-center relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="no-print absolute top-3.5 right-3.5 w-8 h-8 rounded-lg bg-[#FFFDF8] border border-[#DFD4C1] text-[#52555E] hover:text-[#1F2024] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={15} />
          </button>

          <div className="w-12 h-12 mx-auto mb-2 p-1 rounded-lg bg-[#FFFDF8] border border-[#DFD4C1] flex items-center justify-center">
            <img
              src="/images/logo.png"
              alt="Mahmud International School"
              className="w-full h-full object-contain"
            />
          </div>

          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#059669]">
            Application Submitted Successfully
          </p>
          <h3 className="text-base font-extrabold text-[#1F2024] mt-0.5">
            Mahmud International School, Rupahi
          </h3>
          <p className="text-xs text-[#52555E]">
            Session 2027–2028 · Official Acknowledgment Slip
          </p>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <div className="p-4 rounded-lg bg-[#FAF7F2] border border-[#DFD4C1] text-center space-y-1">
            <span className="text-[10px] font-bold text-[#52555E] uppercase tracking-wider block">
              Application Reference Number
            </span>
            <div className="flex items-center justify-center gap-2">
              <span className="text-xl sm:text-2xl font-black text-[#6D1D3A] font-mono tracking-wider">
                {data.applicationNumber}
              </span>
              <button
                type="button"
                onClick={handleCopyRef}
                title="Copy Reference Number"
                className="no-print p-1.5 rounded-md text-[#52555E] hover:text-[#1F2024] hover:bg-[#EAE2D3] transition-colors cursor-pointer"
              >
                <Copy size={15} />
              </button>
            </div>
            <p className="text-[11px] text-[#52555E]">
              Keep this number safe to track your application and for campus verification.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 p-3.5 rounded-lg bg-[#FAF7F2] border border-[#EAE2D3] text-xs">
            <div>
              <span className="text-[10px] text-[#52555E] block">Student Name</span>
              <span className="font-bold text-[#1F2024]">{data.studentName}</span>
            </div>
            <div>
              <span className="text-[10px] text-[#52555E] block">Wing Applied For</span>
              <span className="font-bold text-[#6D1D3A]">{data.className}</span>
            </div>
            <div>
              <span className="text-[10px] text-[#52555E] block">Parent / Guardian</span>
              <span className="font-bold text-[#1F2024]">{data.fatherName || "Parent"}</span>
            </div>
            <div>
              <span className="text-[10px] text-[#52555E] block">Mobile Number</span>
              <span className="font-bold text-[#1F2024]">{data.contactPhone}</span>
            </div>
          </div>

          <p className="text-xs text-[#52555E] leading-relaxed">
            <strong className="text-[#1F2024]">Next Step:</strong> Our Admissions Office will contact you within 2–3 business days on your registered mobile number with the campus interaction schedule.
          </p>

          {/* Action Buttons */}
          <div className="no-print pt-1 space-y-2">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="w-full py-2.5 px-4 rounded-lg bg-[#6D1D3A] hover:bg-[#55142B] text-[#FFFDF8] text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {downloading ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Preparing PDF Slip...</span>
                </>
              ) : (
                <>
                  <Download size={15} />
                  <span>Download Official Receipt (PDF)</span>
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleShareWhatsApp}
                disabled={sharing}
                className="py-2.5 px-3 rounded-lg bg-[#FAF7F2] hover:bg-[#EAE2D3] border border-[#DFD4C1] text-[#1F2024] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
              >
                {sharing ? <Loader2 size={14} className="animate-spin" /> : <Share2 size={14} />}
                <span>Share via WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                disabled={printing}
                className="py-2.5 px-3 rounded-lg bg-[#FAF7F2] hover:bg-[#EAE2D3] border border-[#DFD4C1] text-[#1F2024] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
              >
                {printing ? <Loader2 size={14} className="animate-spin" /> : <Printer size={14} />}
                <span>Print Slip</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
