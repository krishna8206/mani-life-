"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { API_BASE_URL } from "@/lib/config";
import {
  Send,
  Phone,
  Check,
  ShieldCheck,
  ArrowRight,
  ChevronLeft,
  Sparkles,
  Droplet,
  Layers,
  FlaskConical,
  Award,
} from "lucide-react";
import { FormulationDetail } from "@/data/productFormulations";
import QuoteModal from "@/components/QuoteModal";

interface FormulationDetailClientProps {
  formulation: FormulationDetail;
  activeCategorySlug?: string;
  relatedFormulations?: { name: string; slug: string }[];
}

export default function FormulationDetailClient({
  formulation,
  activeCategorySlug,
  relatedFormulations = [],
}: FormulationDetailClientProps) {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [data, setData] = useState(formulation);
  const [isCmsLoaded, setIsCmsLoaded] = useState(false);
  const catSlug = activeCategorySlug || data.categorySlug;

  React.useEffect(() => {
    let isMounted = true;
    Promise.all([
      fetch(`${API_BASE_URL}/api/product-range-page`, { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch(`${API_BASE_URL}/api/home`, { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch(`${API_BASE_URL}/api/products/${formulation.slug}`, { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ])
      .then(([rangeData, homeData, live]) => {
        if (!isMounted) return;

        // Check Product Range (Personal Care / Skin Care) sub-category detail override first
        const rangeCards = [
          ...(rangeData?.personalCareSection?.cards || []),
          ...(rangeData?.skinCareSection?.categories || []),
        ];
        const rangeCard = rangeCards.find(
          (c: any) =>
            c.categorySlug === catSlug ||
            c.id === catSlug ||
            (catSlug === "body-bath-wellness" && c.id === "essential-oil")
        );
        const rangeSubItem = (rangeCard?.detailPage?.productRange?.items || []).find(
          (it: any) => it.slug === formulation.slug
        );

        // Check Home 9. Products sub-category detail override next
        const homeCat = (homeData?.categoriesSection?.items || []).find(
          (c: any) =>
            c.slug === catSlug ||
            (catSlug === "skin-cream" && /skin cream/i.test(c.name || ""))
        );
        const homeSubItem = (homeCat?.detailPage?.productRange?.items || []).find(
          (it: any) => it.slug === formulation.slug
        );
        const subItem = rangeSubItem?.detail ? rangeSubItem : homeSubItem;
        const hd = subItem?.detail;
        if (hd && (hd.headline || hd.overviewParagraphs?.length || hd.keyActives?.length)) {
          setData((prev) => ({
            ...prev,
            name: subItem.name || prev.name,
            headline: hd.headline || prev.headline,
            titleLine1: hd.titleLine1 || prev.titleLine1,
            titleLine2: hd.titleLine2 || prev.titleLine2,
            tagline: hd.tagline || prev.tagline,
            image: hd.image || prev.image,
            imageAlt: hd.imageAlt || prev.imageAlt,
            format: hd.format || prev.format,
            pH: hd.pH || prev.pH,
            overviewParagraphs: hd.overviewParagraphs?.length ? hd.overviewParagraphs : prev.overviewParagraphs,
            keyActives: hd.keyActives?.length ? hd.keyActives : prev.keyActives,
            skinTypes: hd.skinTypes?.length ? hd.skinTypes : prev.skinTypes,
            packagingOptions: hd.packagingOptions?.length ? hd.packagingOptions : prev.packagingOptions,
            whyChoosePoints: hd.whyChoosePoints?.length
              ? hd.whyChoosePoints.map((pt: any) =>
                  typeof pt === "string"
                    ? { title: pt, description: "" }
                    : { title: pt?.title || "", description: pt?.description || "" }
                )
              : prev.whyChoosePoints,
            whyChooseHeading: hd.whyChooseHeading,
            primaryCtaText: hd.primaryCtaText,
            phoneCtaText: hd.phoneCtaText,
            phone: hd.phone,
            inquireBtnText: hd.inquireBtnText,
            backBtnText: hd.backBtnText,
            expandHeadline: hd.expandHeadline || prev.expandHeadline,
            expandParagraphs: hd.expandParagraphs?.length ? hd.expandParagraphs : prev.expandParagraphs,
          }));
          return;
        }

        if (!live) return;
        setData((prev) => ({
          ...prev,
          name: live.name || prev.name,
          eyebrow: live.eyebrow || prev.eyebrow,
          titleLine1: live.titleLine1 || prev.titleLine1,
          titleLine2: live.titleLine2 || prev.titleLine2,
          cleanroomBadge: live.cleanroomBadge || prev.cleanroomBadge,
          moqBadge: live.moqBadge || prev.moqBadge,
          headline: live.headline || prev.headline,
          tagline: live.tagline || prev.tagline,
          image: live.image || prev.image,
          imageAlt: live.imageAlt || prev.imageAlt,
          format: live.format || prev.format,
          pH: live.pH || prev.pH,
          keyActives:
            Array.isArray(live.keyActives) && live.keyActives.length > 0
              ? live.keyActives
              : Array.isArray(live.actives) && live.actives.length > 0
                ? live.actives
                : prev.keyActives,
          skinTypes:
            Array.isArray(live.skinTypes) && live.skinTypes.length > 0
              ? live.skinTypes
              : prev.skinTypes,
          packagingOptions:
            Array.isArray(live.packagingOptions) && live.packagingOptions.length > 0
              ? live.packagingOptions
              : Array.isArray(live.packagingTypes) && live.packagingTypes.length > 0
                ? live.packagingTypes
                : prev.packagingOptions,
          overviewParagraphs:
            Array.isArray(live.overviewParagraphs) && live.overviewParagraphs.length > 0
              ? live.overviewParagraphs
              : prev.overviewParagraphs,
          whyChoosePoints:
            Array.isArray(live.whyChoosePoints) && live.whyChoosePoints.length > 0
              ? live.whyChoosePoints
              : prev.whyChoosePoints,
          expandHeadline: live.expandHeadline || prev.expandHeadline,
          expandParagraphs:
            Array.isArray(live.expandParagraphs) && live.expandParagraphs.length > 0
              ? live.expandParagraphs
              : prev.expandParagraphs,
        }));
      })
      .catch(() => {
        // Fallback to static formulation data
      })
      .finally(() => {
        if (isMounted) setIsCmsLoaded(true);
      });

    return () => {
      isMounted = false;
    };
  }, [formulation.slug]);

  return (
    <div className="min-h-screen bg-white text-[#0f172a]">
      {/* Breadcrumb Top Bar */}
      <section className="bg-slate-50 border-b border-slate-200/80 py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-[#164666] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#164666] transition-colors">
              Product Range
            </Link>
            <span>/</span>
            <Link
              href={`/products/${catSlug}`}
              className="hover:text-[#164666] transition-colors"
            >
              {data.categoryTitle}
            </Link>
            <span>/</span>
            <span className="text-[#164666] font-semibold">{data.name}</span>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 1. MAIN FORMULATION SHOWCASE (Matching Image 1)         */}
      {/* ======================================================== */}
      <section className="py-10 sm:py-12 lg:py-14 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Product Studio Mockup Photo */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-md group">
                <div className="relative w-full aspect-[4/4.3] overflow-hidden bg-white">
                  {isCmsLoaded ? (
                    <Image
                      src={data.image}
                      alt={data.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                      priority
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-100 animate-pulse" />
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Detailed Manufacturing Narrative */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.7rem] font-heading font-medium text-[#0f172a] leading-[1.16] tracking-[-0.025em]">
                  {data.titleLine1 || (data.headline ? data.headline.replace(/ Manufacturer.*/, "") : data.name)}{" "}
                  <span className="font-heading font-semibold text-[#1b628b]">
                    {data.titleLine2 || "Manufacturer in India."}
                  </span>
                </h1>

                {/* Subtitle / Tagline */}
                <p className="text-xs sm:text-sm font-medium text-[#1b628b] mt-1.5 uppercase tracking-wider">
                  {data.tagline}
                </p>

                {/* Center Accent Underline */}
                <div className="w-20 h-1 bg-[#1b628b] rounded-full mt-3.5 mb-5" />
              </div>

              {/* 3 Detailed Technical Paragraphs */}
              <div className="space-y-4 text-xs sm:text-sm lg:text-[15px] text-[#475569] leading-relaxed font-normal">
                {data.overviewParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Technical Specifications Pills */}
              <div className="pt-2 border-t border-slate-100 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="font-bold text-[#0f172a] uppercase tracking-wider text-[10px] text-[#64748b] mb-1">
                      Key Active Ingredients
                    </div>
                    <div className="font-medium text-[#164666]">
                      {data.keyActives.join(", ")}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                    <div className="font-bold text-[#0f172a] uppercase tracking-wider text-[10px] text-[#64748b] mb-1">
                      Suitable Skin Types
                    </div>
                    <div className="font-medium text-[#164666]">
                      {data.skinTypes.join(" • ")}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setIsQuoteOpen(true)}
                  className="px-6 py-3.5 bg-[#164666] hover:bg-[#10364f] text-white font-medium text-xs sm:text-sm rounded-lg flex items-center gap-2 shadow-md shadow-[#164666]/20 transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{(data as any).primaryCtaText || "Request Custom Formulation Quote"}</span>
                </button>
                <a
                  href={`tel:${((data as any).phone || "+919724681096").replace(/[^0-9+]/g, "")}`}
                  className="px-5 py-3.5 bg-white hover:bg-slate-50 text-[#0f172a] font-medium text-xs sm:text-sm rounded-lg border border-[#c8d9e6] hover:border-[#164666] transition-all shadow-xs flex items-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-[#164666]" />
                  <span>{(data as any).phoneCtaText || "Call: +91 97246 81096"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. WHY CHOOSE MANI LIFESTYLE (Matching Image 2)         */}
      {/* ======================================================== */}
      <section className="py-10 sm:py-12 lg:py-14 bg-gradient-to-b from-white via-sky-50/30 to-white border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.3rem] font-heading font-medium text-[#0f172a] leading-[1.18] tracking-[-0.02em] uppercase">
              {(data as any).whyChooseHeading ? (
                (data as any).whyChooseHeading
              ) : (
                <>
                  WHY CHOOSE MANI LIFESTYLE AS YOUR{" "}
                  <span className="font-heading font-semibold text-[#1b628b]">
                    {data.name.toUpperCase()} MANUFACTURER?
                  </span>
                </>
              )}
            </h2>

            {/* Accent Underline */}
            <div className="w-24 h-1 bg-[#164666] mx-auto mt-4" />
          </div>

          {/* 5 Features List */}
          <div className="space-y-4 max-w-4xl mx-auto">
            {data.whyChoosePoints.map((point, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-[#164666]/40 hover:shadow-md transition-all flex items-start gap-4 group"
              >
                <div className="w-8 h-8 rounded-xl bg-sky-50 text-[#164666] border border-sky-200 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Check className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0f172a] group-hover:text-[#164666] transition-colors">
                    {point.title}:
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mt-1 font-normal">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* ======================================================== */}
          {/* 3. EXPAND YOUR LINE SECTION (Matching Image 2 lower)    */}
          {/* ======================================================== */}
          <div className="mt-16 pt-12 border-t border-slate-200/80 max-w-4xl mx-auto space-y-5">
            <h3 className="text-xl sm:text-2xl font-heading font-medium text-[#0f172a] leading-snug tracking-[-0.02em]">
              {data.expandHeadline}
            </h3>

            <div className="space-y-4 text-xs sm:text-sm lg:text-[15px] text-[#475569] leading-relaxed font-normal">
              {data.expandParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsQuoteOpen(true)}
                className="px-6 py-3.5 bg-[#164666] hover:bg-[#10364f] text-white font-medium text-xs sm:text-sm rounded-lg shadow-md transition-all hover:scale-[1.02] cursor-pointer"
              >
                {(data as any).inquireBtnText || "Inquire Formulation & Samples"}
              </button>
              <Link
                href={`/products/${catSlug}`}
                className="px-5 py-3.5 bg-white hover:bg-slate-50 text-[#0f172a] font-medium text-xs sm:text-sm rounded-lg border border-[#c8d9e6] hover:border-[#164666] transition-all shadow-xs flex items-center gap-1.5"
              >
                <ChevronLeft className="w-4 h-4 text-[#164666]" />
                <span>{(data as any).backBtnText || `Back to ${data.categoryTitle} Range`}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. EXPLORE OTHER FORMULATIONS IN THIS CATEGORY           */}
      {/* ======================================================== */}
      {relatedFormulations.length > 0 && (
        <section className="py-10 sm:py-12 bg-slate-50 border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#4a728e] font-semibold">
                  Recommended in {formulation.categoryTitle}
                </span>
                <h3 className="text-xl sm:text-2xl font-heading font-medium text-[#0f172a] tracking-[-0.02em] mt-0.5">
                  More {formulation.categoryTitle} Formulations
                </h3>
              </div>
              <Link
                href={`/products/${catSlug}`}
                className="text-xs font-semibold text-[#164666] hover:text-[#10364f] flex items-center gap-1 shrink-0"
              >
                <span>View All {formulation.categoryTitle}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 min-[400px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
              {relatedFormulations.map((rel, idx) => (
                <Link
                  key={idx}
                  href={`/products/${catSlug}/${rel.slug}`}
                  className="p-3.5 rounded-xl bg-white border border-slate-200/80 hover:border-[#164666] shadow-2xs hover:shadow-md transition-all group flex items-center justify-between"
                >
                  <span className="text-xs font-medium text-slate-700 group-hover:text-[#164666] transition-colors truncate">
                    {rel.name}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#1b628b] opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity shrink-0 ml-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quote / RFQ Modal */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        preselectedCategory={`${formulation.name} Private Label`}
      />
    </div>
  );
}
