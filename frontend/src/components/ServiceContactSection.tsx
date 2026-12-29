"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

interface ServiceContactSectionProps {
  serviceTitle: string;
}

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzWRCmWe0G4_I7MpDhdwo_Tm_Vokm2g6BiR14bvRpTPaPDo_deU_wSh99iGSfnSZZGhtA/exec";

export default function ServiceContactSection({
  serviceTitle,
}: ServiceContactSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    targetMoq: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const whatsappMessage = encodeURIComponent(
    `Hello Mani Lifestyle, I would like to discuss ${serviceTitle} for my brand.`
  );
  const whatsappUrl = `https://wa.me/919724681096?text=${whatsappMessage}`;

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
    const sourceTag = `Service Detail — ${serviceTitle}`;

    try {
      const web3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `${serviceTitle} Inquiry from ${formData.name} — Mani Lifestyle`,
          from_name: "Mani Lifestyle Website",
          replyto: formData.email,
          service: serviceTitle,
          target_moq: formData.targetMoq || "Not specified",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message || `Inquiry regarding ${serviceTitle}.`,
          source: sourceTag,
        }),
      });

      const web3Data = await web3Res.json();
      if (!web3Res.ok || !web3Data?.success) {
        throw new Error(
          web3Data?.message || "Failed to send your inquiry. Please try again."
        );
      }

      const sheetData = new FormData();
      sheetData.append("Full Name", formData.name);
      sheetData.append("Email Address", formData.email);
      sheetData.append("Contact Number", formData.phone);
      sheetData.append(
        "Message",
        `[Service: ${serviceTitle}${formData.targetMoq ? ` | Target MOQ: ${formData.targetMoq}` : ""}] ${formData.message || ""}`
      );
      sheetData.append("Source Form", sourceTag);
      fetch(SCRIPT_URL, {
        method: "POST",
        body: sheetData,
        mode: "no-cors",
      }).catch(() => {});

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        targetMoq: "",
        message: "",
      });
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to send your inquiry right now. Please call +91 97246 81096 or message on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="service-contact"
      className="py-14 sm:py-20 bg-gradient-to-b from-[#f8fafc] to-[#eef6fb] border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Service-Specific Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-[1.5px] bg-[#164666] shrink-0" />
                <span className="text-[10.5px] font-mono uppercase tracking-[0.18em] font-semibold text-[#164666]">
                  Dedicated Service Desk
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-medium text-[#091e2f] tracking-[-0.02em] leading-tight">
                Start Your <span className="text-[#164666]">{serviceTitle}</span>{" "}
                Project.
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Connect directly with our Ahmedabad formulation &amp; manufacturing
                specialists for batch pricing, packaging compatibility, and sample
                timelines for {serviceTitle}.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="tel:+919724681096"
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-[#164666]/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#f0f7fb] text-[#164666] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
                    Direct Phone
                  </div>
                  <div className="text-sm font-semibold text-[#091e2f] group-hover:text-[#164666]">
                    +91 97246 81096
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#164666]" />
              </a>

              <a
                href={`mailto:info@manilifestyle.com?subject=${encodeURIComponent(`${serviceTitle} Inquiry`)}`}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-[#164666]/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#f0f7fb] text-[#164666] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
                    Official Email
                  </div>
                  <div className="text-sm font-semibold text-[#091e2f] group-hover:text-[#164666] truncate">
                    info@manilifestyle.com
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#164666]" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-emerald-500/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
                    Instant WhatsApp Desk
                  </div>
                  <div className="text-sm font-semibold text-[#091e2f] group-hover:text-emerald-700">
                    Chat about {serviceTitle}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700" />
              </a>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#f0f7fb] text-[#164666] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
                    Ahmedabad Cleanroom Facility
                  </div>
                  <div className="text-xs font-medium text-slate-700 leading-relaxed mt-0.5">
                    Plot No. C5, Road No. 5, Gopal Charan Industrial Hub, Bakrol
                    Bajrang, 382430, Ahmedabad, Gujarat
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Inline Service-Specific Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-[0_20px_50px_rgba(15,23,42,0.06)]">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-[#091e2f]">
                    Inquiry Received for {serviceTitle}
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you for reaching out. Our technical and business team
                    will respond promptly with formulation and MOQ details.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-lg bg-[#164666] hover:bg-[#10364f] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#1b628b] font-semibold">
                        Service Request Form
                      </span>
                      <h3 className="text-xl font-heading font-medium text-[#091e2f]">
                        Request {serviceTitle} Proposal
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-[#164666] bg-[#f0f7fb] px-3 py-1 rounded-md border border-[#c8d9e6]">
                      {serviceTitle}
                    </span>
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#091e2f] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Enter Your Name"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#091e2f] focus:outline-none focus:border-[#164666] focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#091e2f] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="Enter Your Email"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#091e2f] focus:outline-none focus:border-[#164666] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#091e2f] mb-1.5">
                        Contact Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="Enter Your Contact Number"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#091e2f] focus:outline-none focus:border-[#164666] focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#091e2f] mb-1.5">
                        Estimated Batch Volume
                      </label>
                      <input
                        type="text"
                        value={formData.targetMoq}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            targetMoq: e.target.value,
                          })
                        }
                        placeholder="e.g. 500 - 2,000 units"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#091e2f] focus:outline-none focus:border-[#164666] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#091e2f] mb-1.5">
                      Project Requirements ({serviceTitle})
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder={`Tell us about your ${serviceTitle.toLowerCase()} goals, target SKUs, or packaging preferences...`}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#091e2f] focus:outline-none focus:border-[#164666] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#164666] hover:bg-[#10364f] disabled:opacity-60 text-white text-sm font-medium shadow-md shadow-[#164666]/20 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>
                      {isSubmitting ? "Submitting..." : `Submit ${serviceTitle} Inquiry`}
                    </span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
