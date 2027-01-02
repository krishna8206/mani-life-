"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, Send, CheckCircle2, MessageSquare } from "lucide-react";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedCategory?: string;
}

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzWRCmWe0G4_I7MpDhdwo_Tm_Vokm2g6BiR14bvRpTPaPDo_deU_wSh99iGSfnSZZGhtA/exec";

export default function QuoteModal({
  isOpen,
  onClose,
  preselectedCategory,
}: QuoteModalProps) {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const rawKey = (process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "")
      .trim()
      .replace(/^["']|["']$/g, "");
    const isUuid =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        rawKey
      );
    const accessKey = isUuid ? rawKey : "444155b3-93d2-4724-b9fc-ce418b41fce4";
    const sourceTag = preselectedCategory
      ? `Quote Modal — ${preselectedCategory}`
      : "Header Request Custom Quote";

    try {
      const web3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Custom Quote Enquiry from ${formData.name} — Mani Lifestyle`,
          from_name: "Mani Lifestyle Website",
          replyto: formData.email,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message:
            formData.message ||
            (preselectedCategory
              ? `Enquiry regarding ${preselectedCategory}.`
              : "No message provided."),
          source: sourceTag,
        }),
      });

      const web3Data = await web3Res.json();
      if (!web3Res.ok || !web3Data?.success) {
        throw new Error(
          web3Data?.message || "Failed to send your enquiry. Please try again."
        );
      }

      const sheetData = new FormData();
      sheetData.append("Full Name", formData.name);
      sheetData.append("Email Address", formData.email);
      sheetData.append("Contact Number", formData.phone);
      sheetData.append(
        "Message",
        `${preselectedCategory ? `[${preselectedCategory}] ` : ""}${formData.message || "No message provided."}`
      );
      sheetData.append("Source Form", sourceTag);
      fetch(SCRIPT_URL, {
        method: "POST",
        body: sheetData,
        mode: "no-cors",
      }).catch(() => {});

      // 3. Persist inquiry to MongoDB Atlas backend so it appears in Admin CRM
      const backendOrigin = (
        process.env.NEXT_PUBLIC_API_URL || "https://mani-life-1n34.vercel.app"
      ).replace(/\/api\/?$/, "");
      await fetch(`${backendOrigin}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name,
          companyName: "Website Lead",
          email: formData.email,
          phone: formData.phone,
          category: preselectedCategory || "Custom Formulation",
          serviceType: "Private Label",
          batchSize: "500 - 1,000 units",
          notes:
            sourceTag && sourceTag !== "Quote Modal"
              ? `[${sourceTag}] ${formData.message || "No message provided."}`
              : formData.message || "No message provided.",
          source: "Quote Modal",
        }),
      }).catch(() => {});

      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to send your enquiry right now. Please call +91 97246 81096 or message on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || !mounted) return null;

  const modalNode = (
    <div className="fixed inset-0 z-[999999] overflow-y-auto font-sans">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />

      {/* Centered Dialog */}
      <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          className="relative w-full max-w-[520px] rounded-3xl bg-white border border-slate-200/90 shadow-[0_28px_70px_rgba(15,23,42,0.22)] p-5 sm:p-7 text-left"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry modal"
            className="absolute top-4 right-4 w-8 h-8 rounded-lg border border-slate-200 hover:border-[#164666] text-slate-500 hover:text-[#164666] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2
                id="quote-modal-title"
                className="text-2xl font-heading font-medium text-[#091e2f]"
              >
                Success! Your query has been submitted.
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you for reaching out to Mani Lifestyle. Our technical and
                business team has received your inquiry and will contact you
                shortly.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="https://wa.me/919724681096?text=Hello%20Mani%20Lifestyle,%20I%20have%20submitted%20the%20custom%20quote%20enquiry%20form."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Connect via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-lg border border-slate-200 hover:border-[#164666] text-[#091e2f] text-xs font-medium transition-colors cursor-pointer"
                >
                  Submit Another Query
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Header matching /contact Enquiry Form */}
              <div className="space-y-1.5 pb-1 pr-8">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-[1.5px] bg-[#164666] shrink-0" />
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] font-semibold text-[#164666]">
                    Send an Inquiry
                  </span>
                </div>
                <h2
                  id="quote-modal-title"
                  className="text-2xl sm:text-[1.75rem] font-heading font-medium text-[#091e2f] tracking-[-0.02em]"
                >
                  Request Custom{" "}
                  <span className="text-[#164666]">Quote.</span>
                </h2>
                <div className="w-12 h-[2px] bg-[#164666] rounded-full" />
                <p className="text-xs text-slate-600 leading-relaxed pt-1">
                  Fill in the details below and our formulation compounding team
                  will contact you promptly.
                </p>
              </div>

              {submitError && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                  {submitError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#091e2f] mb-1">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter Your Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-slate-200 text-sm text-[#091e2f] placeholder:text-slate-400 focus:outline-none focus:border-[#164666] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#091e2f] mb-1">
                  E-mail <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="Enter Your Email"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-slate-200 text-sm text-[#091e2f] placeholder:text-slate-400 focus:outline-none focus:border-[#164666] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#091e2f] mb-1">
                  Contact Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="Enter Your Contact Number"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-slate-200 text-sm text-[#091e2f] placeholder:text-slate-400 focus:outline-none focus:border-[#164666] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#091e2f] mb-1">
                  About Your Project
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell Us About Your Project"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#f8fafc] border border-slate-200 text-sm text-[#091e2f] placeholder:text-slate-400 focus:outline-none focus:border-[#164666] focus:bg-white transition-colors resize-none"
                />
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400 font-medium">
                  Direct Factory Response
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-xl text-xs font-medium text-slate-600 hover:text-[#091e2f] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-xl bg-[#164666] hover:bg-[#10364f] disabled:opacity-60 text-white text-xs sm:text-sm font-medium shadow-md shadow-[#164666]/20 transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modalNode, document.body);
}
