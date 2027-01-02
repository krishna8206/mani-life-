"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ChevronLeft,
  ShieldCheck,
  FileCheck2,
  Users,
  ArrowDown,
} from "lucide-react";
import { ServiceDetail } from "@/data/services";
import ServiceContactSection from "@/components/ServiceContactSection";
import { API_BASE_URL } from "@/lib/config";

interface ServiceDetailClientProps {
  initialService: ServiceDetail;
  isServerHydrated?: boolean;
}

export default function ServiceDetailClient({
  initialService,
  isServerHydrated = false,
}: ServiceDetailClientProps) {
  const [service, setService] = useState<ServiceDetail>(initialService);
  const [isImageReady, setIsImageReady] = useState<boolean>(isServerHydrated);
  const [ipOwnership, setIpOwnership] = useState<string>("100% Client Owned");
  const [facility, setFacility] = useState<string>("Ahmedabad, Gujarat");

  useEffect(() => {
    let isMounted = true;
    fetch(`${API_BASE_URL}/api/home`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const list = data?.servicesSection?.items || [];
        if (!isMounted || !Array.isArray(list) || list.length === 0) {
          return;
        }
        const match = list.find((s: any) => {
          const linkSlug = (s.link || "").split("/").filter(Boolean).pop();
          return linkSlug === initialService.slug || s.slug === initialService.slug;
        });
        if (!match) return;
        setService((prev) => ({
          ...prev,
          title: match.title || prev.title,
          tagline: match.tagline || prev.tagline,
          shortDesc: match.desc || prev.shortDesc,
          fullDesc: match.fullDesc || prev.fullDesc,
          features:
            Array.isArray(match.features) && match.features.length > 0
              ? match.features
              : prev.features,
          deliverables:
            Array.isArray(match.deliverables) && match.deliverables.length > 0
              ? match.deliverables
              : prev.deliverables,
          suitableFor:
            Array.isArray(match.suitableFor) && match.suitableFor.length > 0
              ? match.suitableFor
              : prev.suitableFor,
          timeline: match.timeline || prev.timeline,
          moq: match.moq || prev.moq,
          image: match.image || prev.image,
        }));
        if (match.ipOwnership) setIpOwnership(match.ipOwnership);
        if (match.facility) setFacility(match.facility);
      })
      .catch(() => {
        // Fallback gracefully to static service data
      })
      .finally(() => {
        if (isMounted) setIsImageReady(true);
      });

    return () => {
      isMounted = false;
    };
  }, [initialService.slug]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a]">
      {/* Breadcrumb & Header */}
      <section className="pt-24 pb-14 sm:pt-28 sm:pb-16 bg-gradient-to-b from-[#edf6fc] via-[#f6fafd] to-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs text-[#164666] hover:text-[#091e2f] font-semibold mb-6 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Back to All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-[1.5px] bg-[#164666] shrink-0" />
                <span className="text-[10.5px] font-mono uppercase tracking-[0.18em] font-semibold text-[#164666]">
                  {service.tagline}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-heading font-medium text-[#091e2f] tracking-[-0.025em] leading-[1.12]">
                {service.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-normal">
                {service.fullDesc}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#service-contact"
                  className="px-6 py-3 rounded-lg bg-[#164666] hover:bg-[#10364f] text-white text-xs sm:text-sm font-medium shadow-md shadow-[#164666]/15 transition-all inline-flex items-center gap-2"
                >
                  <span>Inquire About {service.title}</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-slate-200/80 shadow-[0_20px_50px_rgba(15,23,42,0.1)] bg-[#edf4f9]">
              {isImageReady ? (
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              ) : (
                <div className="w-full h-full animate-pulse bg-[#e2edf5]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#091e2f]/30 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Scope, Deliverables & Ideal For */}
          <div className="lg:col-span-8 space-y-8">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xs space-y-5">
              <h2 className="text-2xl font-heading font-medium text-[#091e2f]">
                Manufacturing Scope &amp; Capabilities
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {service.features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#f8fafc] border border-slate-200/80"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs font-medium text-slate-700 leading-relaxed">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Deliverables Included */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs space-y-4">
                <div className="flex items-center gap-2.5">
                  <FileCheck2 className="w-5 h-5 text-[#164666]" />
                  <h3 className="text-lg font-heading font-medium text-[#091e2f]">
                    Deliverables Included
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {service.deliverables.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#164666] mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ideal For */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs space-y-4">
                <div className="flex items-center gap-2.5">
                  <Users className="w-5 h-5 text-[#164666]" />
                  <h3 className="text-lg font-heading font-medium text-[#091e2f]">
                    Ideal For
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {service.suitableFor.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3 className="text-xl font-heading font-medium text-[#091e2f]">
                  Regulatory &amp; Quality Assurance
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Every batch produced under {service.title} includes formal
                Certificates of Analysis (COA), microbiological challenge assays,
                container-closure compatibility documentation, and dossiers
                complying with US FDA, EU 1223/2009, and domestic CDSCO
                statutory guidelines.
              </p>
              <div className="pt-2 flex flex-wrap gap-2 text-[11px] font-semibold text-[#164666]">
                <span className="bg-[#f0f7fb] px-3 py-1 rounded-md border border-[#c8d9e6]">
                  WHO-GMP Certified
                </span>
                <span className="bg-[#f0f7fb] px-3 py-1 rounded-md border border-[#c8d9e6]">
                  ISO 22716 Cleanroom
                </span>
                <span className="bg-[#f0f7fb] px-3 py-1 rounded-md border border-[#c8d9e6]">
                  Zero Animal Testing
                </span>
                <span className="bg-[#f0f7fb] px-3 py-1 rounded-md border border-[#c8d9e6]">
                  Full INCI Traceability
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Service Parameters Box */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs space-y-6 sticky top-24">
              <h3 className="text-lg font-heading font-medium text-[#091e2f] pb-3 border-b border-slate-100">
                Production Parameters
              </h3>

              <div className="space-y-4 text-xs">
                <div>
                  <div className="text-slate-500">Minimum Order Quantity (MOQ)</div>
                  <div className="font-semibold text-[#091e2f] text-sm mt-0.5">
                    {service.moq}
                  </div>
                </div>

                <div>
                  <div className="text-slate-500">Standard Batch Turnaround</div>
                  <div className="font-semibold text-[#164666] text-sm mt-0.5">
                    {service.timeline}
                  </div>
                </div>

                <div>
                  <div className="text-slate-500">Formulation IP Ownership</div>
                  <div className="font-semibold text-emerald-700 text-sm mt-0.5">
                    {ipOwnership}
                  </div>
                </div>

                <div>
                  <div className="text-slate-500">Compounding Facility</div>
                  <div className="font-semibold text-[#091e2f] text-sm mt-0.5">
                    {facility}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <a
                  href="#service-contact"
                  className="block text-center w-full py-3 rounded-xl bg-[#164666] hover:bg-[#10364f] text-white text-xs font-semibold shadow-md transition-colors"
                >
                  Request Production Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Service-Specific Contact & Inquiry Section */}
      <ServiceContactSection serviceTitle={service.title} />
    </div>
  );
}
