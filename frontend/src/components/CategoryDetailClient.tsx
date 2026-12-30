"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Check,
  Phone,
  Send,
  ArrowRight,
} from "lucide-react";
import { CategoryMeta, ProductItem } from "@/data/products";
import { getCategoryShowcase } from "@/data/categoryShowcase";
import QuoteModal from "@/components/QuoteModal";
import { API_BASE_URL } from "@/lib/config";

interface CategoryDetailClientProps {
  categoryMeta: CategoryMeta;
  categoryProducts: ProductItem[];
}

export default function CategoryDetailClient({
  categoryMeta,
  categoryProducts,
}: CategoryDetailClientProps) {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const fallbackShowcase = getCategoryShowcase(categoryMeta.slug) || {
    slug: categoryMeta.slug,
    aliases: [],
    hero: {
      title: categoryMeta.shortTitle,
      subtitle: categoryMeta.tagline,
      bgImage: categoryMeta.image,
    },
    manufacturerSection: {
      title: `TOP ${categoryMeta.shortTitle.toUpperCase()} MANUFACTURERS IN INDIA`,
      subtitle: "Custom Formulations Tailored for Your Brand",
      image: categoryMeta.image,
      imageAlt: `${categoryMeta.title} Manufacturing`,
      plantBadge: "Ahmedabad Manufacturing Plant",
      moqBadge: "Flexible Low MOQ",
      paragraphs: [
        { text: categoryMeta.description },
        { text: categoryMeta.manufacturingOverview.leadSummary },
      ],
      highlights: categoryMeta.manufacturingOverview.capabilities,
    },
    productRange: {
      title: `${categoryMeta.shortTitle.toUpperCase()} PRODUCT RANGE`,
      description: "Explore our comprehensive formulation range available for custom OEM / ODM and private label production:",
      filterTags: ["All Formulations"],
      items: categoryProducts.map((p, idx) => ({
        id: `P-${idx + 1}`,
        name: p.name,
        slug: ("slug" in p && typeof (p as any).slug === "string" ? (p as any).slug : p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')),
        tag: "All Formulations",
        format: p.format || "Custom Formula",
        target: p.idealFor,
        moq: p.standardMOQ,
        image: ("image" in p && typeof (p as any).image === "string" ? (p as any).image : null),
      })),
    },
  };

  const [showcase, setShowcase] = useState(fallbackShowcase);
  const [isCmsLoaded, setIsCmsLoaded] = useState(false);

  // Live client-side hydration from MongoDB Atlas
  React.useEffect(() => {
    let isMounted = true;
    fetch(`${API_BASE_URL}/api/categories/${categoryMeta.slug}`, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load live category');
        return res.json();
      })
      .then((data) => {
        if (!isMounted || !data) return;
        setShowcase((prev) => ({
          ...prev,
          slug: data.slug || prev.slug,
          hero: {
            title: data.hero?.title || prev.hero.title,
            subtitle: data.hero?.subtitle || prev.hero.subtitle,
            bgImage: data.hero?.bgImage || prev.hero.bgImage,
          },
          manufacturerSection: {
            ...prev.manufacturerSection,
            title: data.manufacturerSection?.title || prev.manufacturerSection.title,
            subtitle: data.manufacturerSection?.subtitle || prev.manufacturerSection.subtitle,
            image: data.manufacturerSection?.image || prev.manufacturerSection.image,
            plantBadge: data.manufacturerSection?.plantBadge || (prev.manufacturerSection as any).plantBadge || "Ahmedabad Manufacturing Plant",
            moqBadge: data.manufacturerSection?.moqBadge || (prev.manufacturerSection as any).moqBadge || "Flexible Low MOQ",
            paragraphs:
              data.manufacturerSection?.paragraphs && data.manufacturerSection.paragraphs.length > 0
                ? data.manufacturerSection.paragraphs
                : prev.manufacturerSection.paragraphs,
            highlights:
              data.manufacturerSection?.highlights && data.manufacturerSection.highlights.length > 0
                ? data.manufacturerSection.highlights
                : prev.manufacturerSection.highlights,
          },
          productRange: {
            ...prev.productRange,
            title: data.productRange?.title || prev.productRange.title,
            description: data.productRange?.description || prev.productRange.description,
            items:
              data.products && data.products.length > 0
                ? data.products
                  .filter((p: any) => p.status !== 'DRAFT')
                  .map((p: any, idx: number) => ({
                    id: p.id || `P-${idx + 1}`,
                    name: p.name,
                    slug: ("slug" in p && typeof (p as any).slug === "string" ? (p as any).slug : p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')),
                    tag: p.tag || 'All Formulations',
                    format: p.format || p.texture || 'Custom Formula',
                    target: p.target || '',
                    moq: p.moq || '500 Units',
                    image: p.image || null,
                  }))
                  .sort((a: any, b: any) => (a.id || '').localeCompare(b.id || '', undefined, { numeric: true }))
                : prev.productRange.items,
          },
        }));
      })
      .catch(() => {
        // Fallback gracefully to existing static state
      })
      .finally(() => {
        if (isMounted) setIsCmsLoaded(true);
      });

    return () => {
      isMounted = false;
    };
  }, [categoryMeta.slug]);

  const handleOpenQuote = (productName?: string) => {
    setSelectedProduct(productName || null);
    setIsQuoteOpen(true);
  };

  // Split items evenly into 3 columns (or compact centered grid for 1-4 item categories)
  const allItems = [...showcase.productRange.items].sort((a, b) =>
    (a.id || '').localeCompare(b.id || '', undefined, { numeric: true })
  );
  const isCompactRange = allItems.length <= 4;
  const colSize = Math.ceil(allItems.length / 3);
  const col1 = allItems.slice(0, colSize);
  const col2 = allItems.slice(colSize, colSize * 2);
  const col3 = allItems.slice(colSize * 2);

  const renderRangeItem = (item: (typeof allItems)[number], idx: number) => {
    const itemSlug =
      ("slug" in item && typeof item.slug === "string" ? item.slug : "") ||
      item.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    if (isCompactRange) {
      return (
        <Link
          key={item.id || idx}
          href={`/products/${showcase.slug}/${itemSlug}`}
          className="group relative p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-white via-white to-[#f2f8fc] border border-slate-200/90 hover:border-[#164666]/50 shadow-xs hover:shadow-lg hover:shadow-sky-900/5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 flex flex-col justify-between gap-3 cursor-pointer"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-sky-50 text-[#164666] border border-sky-200/70">
                {item.tag || showcase.hero.title}
              </span>
              {item.moq && (
                <span className="text-[10.5px] font-mono font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/70">
                  {item.moq} MOQ
                </span>
              )}
            </div>
            <h3 className="text-lg sm:text-xl font-heading font-semibold text-[#091e2f] group-hover:text-[#164666] transition-colors">
              {item.name}
            </h3>
            {item.format && (
              <p className="text-xs sm:text-[13px] font-medium text-[#1b628b]">
                {item.format}
              </p>
            )}
            {item.target && (
              <p className="text-xs text-slate-600 leading-relaxed">
                Ideal for: {item.target}
              </p>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#164666]">
            <span>Explore Formulation</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </Link>
      );
    }

    return (
      <Link
        key={item.id || idx}
        href={`/products/${showcase.slug}/${itemSlug}`}
        className="w-full text-left py-3.5 px-2 flex items-center justify-between group hover:bg-sky-50/60 rounded-lg transition-all cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          {(item as any).image ? (
            <div className="relative w-8 h-8 rounded-lg overflow-hidden shrink-0 bg-slate-100 border border-slate-200/90 shadow-2xs group-hover:scale-105 transition-transform">
              <Image
                src={(item as any).image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="32px"
              />
            </div>
          ) : (
            <span className="text-[#1b628b] font-bold text-base group-hover:translate-x-1 transition-transform shrink-0">
              »
            </span>
          )}
          <span className="text-sm sm:text-[15px] font-medium text-slate-700 group-hover:text-[#164666] transition-colors truncate">
            {item.name}
          </span>
        </div>
        <span className="text-xs text-[#1b628b] opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity font-semibold shrink-0 ml-2">
          View Details →
        </span>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-white text-[#0f172a]">
      {/* ======================================================== */}
      {/* 1. HERO BANNER SECTION (Exact Match with Reference Mockup) */}
      {/* ======================================================== */}
      <section className="relative w-full h-[340px] sm:h-[400px] lg:h-[440px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          {isCmsLoaded && (
            <Image
              src={showcase.hero.bgImage}
              alt={showcase.hero.title}
              fill
              className="object-cover object-center scale-102"
              priority
              quality={95}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/45 backdrop-blur-[0.5px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-3 sm:space-y-4">
          {/* Master Category Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-heading font-medium text-white leading-[1.12] tracking-[-0.025em] drop-shadow-xl">
            {showcase.hero.title}
          </h1>

          {/* Subtitle - Unified Matching White */}
          <p className="text-base sm:text-lg lg:text-xl text-white/90 font-light leading-relaxed max-w-xl mx-auto drop-shadow-md">
            {showcase.hero.subtitle}
          </p>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. TOP MANUFACTURERS SECTION                            */}
      {/* ======================================================== */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Product Showcase Photo */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden bg-slate-50 border border-slate-200/90 shadow-lg group">
                <div className="relative w-full overflow-hidden bg-slate-100">
                  {isCmsLoaded ? (
                    <Image
                      src={showcase.manufacturerSection.image}
                      alt={showcase.manufacturerSection.imageAlt}
                      width={1000}
                      height={1000}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                      priority
                    />
                  ) : (
                    <div className="w-full aspect-square bg-slate-200/70 animate-pulse" />
                  )}
                  <div className="absolute top-3.5 left-3.5 max-w-[calc(100%-1.75rem)] truncate px-3 py-1 rounded-lg bg-white/95 backdrop-blur-md text-[11px] font-semibold text-[#164666] border border-slate-200 shadow-xs">
                    {(showcase.manufacturerSection as any).plantBadge || "Ahmedabad Manufacturing Plant"}
                  </div>
                  <div className="absolute bottom-3.5 right-3.5 max-w-[calc(100%-1.75rem)] truncate px-3 py-1 rounded-lg bg-white/95 backdrop-blur-md text-[11px] font-semibold text-emerald-700 border border-emerald-200 shadow-xs">
                    {(showcase.manufacturerSection as any).moqBadge || "Flexible Low MOQ"}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Manufacturer Information */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                {/* Brand Micro-header */}
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span className="w-8 h-[1.5px] bg-[#4a728e] shrink-0" />
                  <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-[#4a728e]">
                    Certified Cosmetics Manufacturer • Ahmedabad, India
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-[2.45rem] font-heading font-medium text-[#091e2f] leading-[1.18] tracking-[-0.025em]">
                  Top {showcase.hero.title.replace(/ & .*/, "")} Manufacturers{" "}
                  <span className="font-heading font-semibold text-[#164666]">
                    in India.
                  </span>
                </h2>
              </div>

              {/* Paragraphs */}
              <div className="space-y-3.5 text-xs sm:text-sm lg:text-[15px] text-[#475569] leading-relaxed font-normal">
                {showcase.manufacturerSection.paragraphs.map((p, idx) => (
                  <p key={idx}>
                    {p.text}
                  </p>
                ))}
              </div>

              {/* Highlight Bullets */}
              {showcase.manufacturerSection.highlights && (
                <div className="pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {showcase.manufacturerSection.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#164666]">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommended Formulations Quick-Jump Strip Right Inside Overview */}
              {allItems.length > 0 && (
                <div className="pt-3 border-t border-slate-100">
                  <div className="text-[10.5px] uppercase tracking-[0.2em] font-semibold text-[#4a728e] mb-2.5">
                    Recommended {showcase.hero.title} Formulations
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {allItems.slice(0, 6).map((item, idx) => {
                      const itemSlug =
                        ("slug" in item && typeof item.slug === "string" ? item.slug : "") ||
                        item.name
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/(^-|-$)/g, "");
                      return (
                        <Link
                          key={item.id || idx}
                          href={`/products/${showcase.slug}/${itemSlug}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-sky-50/80 hover:bg-[#164666] text-[#164666] hover:text-white border border-sky-200/90 hover:border-[#164666] text-xs font-semibold transition-colors shadow-2xs"
                        >
                          <span>{item.name}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => handleOpenQuote()}
                  className="px-6 py-3.5 bg-[#164666] hover:bg-[#10364f] text-white font-medium text-xs sm:text-sm rounded-lg flex items-center gap-2 shadow-md shadow-[#164666]/20 transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Request Custom Formulation Quote</span>
                </button>
                <a
                  href="tel:+919724681096"
                  className="px-5 py-3.5 bg-white hover:bg-slate-50 text-[#0f172a] font-medium text-xs sm:text-sm rounded-lg border border-[#c8d9e6] hover:border-[#164666] transition-all shadow-xs flex items-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-[#164666]" />
                  <span>Call: +91 97246 81096</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. PRODUCT RANGE / RECOMMENDATIONS SECTION              */}
      {/* ======================================================== */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header (Matching Website's Signature Style) */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div className="flex items-center justify-center gap-2.5 mb-2.5">
              <span className="w-8 h-[1.5px] bg-[#4a728e] shrink-0" />
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-[#4a728e]">
                {isCompactRange
                  ? `Recommended ${showcase.hero.title} Lines • Flexible Low MOQ`
                  : "Proven Cosmetic Formulations • Flexible Low MOQ"}
              </span>
              <span className="w-8 h-[1.5px] bg-[#4a728e] shrink-0" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-heading font-medium text-[#091e2f] leading-[1.18] tracking-[-0.025em]">
              {isCompactRange ? "Recommended " : ""}
              {showcase.hero.title}{" "}
              <span className="font-heading font-semibold text-[#164666]">
                {isCompactRange ? "Formulations." : "Product Range."}
              </span>
            </h2>

            <p className="text-xs sm:text-sm lg:text-[15px] text-[#475569] leading-relaxed font-normal mt-3 max-w-2xl mx-auto">
              Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes.
            </p>
          </div>

          {/* Product Range List (Compact Centered Grid for 1-4 Items, 3-Column Editorial List Otherwise) */}
          {isCompactRange ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {allItems.map((item, idx) => renderRangeItem(item, idx))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 lg:gap-x-16 gap-y-0">
              <div className="divide-y divide-slate-200/80">
                {col1.map((item, idx) => renderRangeItem(item, idx))}
              </div>
              <div className="divide-y divide-slate-200/80 border-t border-slate-200/80 md:border-t-0">
                {col2.map((item, idx) => renderRangeItem(item, idx))}
              </div>
              <div className="divide-y divide-slate-200/80 border-t border-slate-200/80 md:border-t-0">
                {col3.map((item, idx) => renderRangeItem(item, idx))}
              </div>
            </div>
          )}

          {/* Clean Editorial Bottom Note (Unboxed) */}
          <div className="mt-14 pt-8 border-t border-slate-100 text-center text-xs text-[#64748b]">
            <p>
              Looking for a custom active concentration, herbal blend, or packaging concept not listed above?{" "}
              <button
                onClick={() => handleOpenQuote("Custom Formulation Development")}
                className="text-[#164666] font-semibold underline underline-offset-4 hover:text-[#10364f] cursor-pointer"
              >
                Inquire with our Ahmedabad R&D laboratory →
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. CALL TO ACTION SECTION                               */}
      {/* ======================================================== */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-white to-[#f0f7fb] border-t border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#164666] via-[#10364f] to-[#164666] text-white text-center shadow-xl shadow-[#164666]/15 space-y-5">
            {/* Brand Micro-header */}
            <div className="flex items-center justify-center gap-2.5">
              <span className="w-8 h-[1.5px] bg-sky-300/80 shrink-0" />
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-sky-200">
                Ahmedabad Formulation Laboratory & Cleanroom Facility
              </span>
              <span className="w-8 h-[1.5px] bg-sky-300/80 shrink-0" />
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[2.4rem] font-heading font-medium text-white leading-[1.18] tracking-[-0.025em]">
              Ready to Build Your Dream<br />
              <span className="font-heading font-medium text-sky-200">Personal Care Brand Together?</span>
            </h2>

            <p className="text-xs sm:text-sm lg:text-[15px] text-sky-100 max-w-xl mx-auto leading-relaxed font-normal">
              Mani Lifestyle is a certified cosmetics manufacturing company based in Ahmedabad, India. We specialize in developing custom and white-label skincare and haircare products for startups, salons, and brands across India.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => handleOpenQuote()}
                className="px-6 py-3.5 bg-white text-[#164666] hover:bg-sky-50 font-medium text-xs sm:text-sm rounded-lg shadow-md transition-all hover:scale-[1.02] cursor-pointer"
              >
                Request Custom Formulation Quote
              </button>
              <a
                href="tel:+919724681096"
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-medium text-xs sm:text-sm rounded-lg border border-white/20 transition-all hover:scale-[1.02] flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-sky-200" />
                <span>Call: +91 97246 81096</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quote / RFQ Modal */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        preselectedCategory={selectedProduct || `${showcase.hero.title} Private Label`}
      />
    </div>
  );
}
