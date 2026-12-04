"use client";

import React, { useState } from "react";
import { Search, X, Loader2, AlertCircle } from "lucide-react";
import { getBrandedClassName } from "@/lib/constants";

export default function ApplicationTrackerModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      setLoading(true);
      setError("");
      setResults(null);

      const res = await fetch(
        `/api/admission/track?q=${encodeURIComponent(query.trim())}`
      );
      const json = await res.json();

      if (!res.ok || json.error) {
        throw new Error(json.error || "Failed to search application.");
      }

      setResults(json.results || []);
      if ((json.results || []).length === 0) {
        setError("No application found matching this reference or mobile number.");
      }
    } catch (err) {
      setError(err.message || "Search failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusLabel = (status) => {
    const s = (status || "").toLowerCase();
    if (s === "accepted") {
      return <span className="text-xs font-bold text-[#059669]">Selected / Accepted</span>;
    }
    if (s === "interview_scheduled") {
      return <span className="text-xs font-bold text-[#6D1D3A]">Interaction Scheduled</span>;
    }
    if (s === "under_review") {
      return <span className="text-xs font-bold text-[#D97706]">Under Review</span>;
    }
    if (s === "rejected") {
      return <span className="text-xs font-bold text-rose-700">Not Shortlisted</span>;
    }
    return <span className="text-xs font-bold text-[#2F3B59]">Application Submitted</span>;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F2024]/45 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#FFFDF8] rounded-xl shadow-xl border border-[#DFD4C1] border-t-[3px] border-t-[#6D1D3A] overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-[#FAF7F2] border-b border-[#DFD4C1] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Search size={16} className="text-[#6D1D3A]" />
            <h3 className="text-sm font-bold text-[#1F2024]">Track Application Status</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-7 h-7 rounded-lg bg-[#FFFDF8] border border-[#DFD4C1] text-[#52555E] hover:text-[#1F2024] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          <form onSubmit={handleSearch} className="space-y-2.5">
            <label className="text-xs font-semibold text-[#1F2024] block">
              Enter Application Number or Registered Mobile Number
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. MIS-ADM-2027-1048 or 9876543210"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 h-10 px-3 rounded-lg border border-[#DFD4C1] bg-[#FFFDF8] text-[#1F2024] text-sm focus:border-[#6D1D3A] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="px-4 h-10 rounded-lg bg-[#6D1D3A] text-[#FFFDF8] text-xs font-semibold hover:bg-[#55142B] disabled:opacity-50 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {loading ? <Loader2 size={13} className="animate-spin" /> : <Search size={13} />}
                <span>Search</span>
              </button>
            </div>
          </form>

          {error && (
            <div className="p-3 bg-[#F7ECF0] border border-[#6D1D3A]/30 rounded-lg text-xs font-medium text-[#55142B] flex items-center gap-2">
              <AlertCircle size={14} className="shrink-0 text-[#6D1D3A]" />
              <span>{error}</span>
            </div>
          )}

          {results && results.length > 0 && (
            <div className="space-y-2.5 max-h-80 overflow-y-auto pt-1">
              {results.map((app) => (
                <div
                  key={app.id}
                  className="p-4 rounded-lg bg-[#FAF7F2] border border-[#DFD4C1] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#6D1D3A] font-mono tracking-wider">
                      {app.application_number}
                    </span>
                    {getStatusLabel(app.status)}
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[#52555E] text-[10px] block">Student Name</span>
                      <span className="font-bold text-[#1F2024]">
                        {app.first_name} {app.last_name}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#52555E] text-[10px] block">Wing Applied</span>
                      <span className="font-bold text-[#1F2024]">
                        {app.branded_class_name ||
                          getBrandedClassName(
                            app.applying_for_class_id,
                            app.classes?.name
                          )}
                      </span>
                    </div>
                  </div>

                  <div className="text-[11px] text-[#52555E] pt-2 border-t border-[#EAE2D3] flex items-center justify-between gap-2">
                    <span>Parent: {app.father_name || "Parent"}</span>
                    <span>
                      Session {app.session_name || "2027-2028"} ·{" "}
                      {new Date(app.created_at).toLocaleDateString("en-IN")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
