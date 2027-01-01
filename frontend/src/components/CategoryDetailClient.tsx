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

  // Live client-side hydration from MongoDB Atlas (checking Home Category detailPage first, then /api/categories)
  React.useEffect(() => {
    let isMounted = true;
    Promise.all([
      fetch(`${API_BASE_URL}/api/product-range-page`, { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch(`${API_BASE_URL}/api/home`, { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch(`${API_BASE_URL}/api/categories/${categoryMeta.slug}`, { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ])
      .then(([rangeData, homeData, data]) => {
        if (!isMounted) return;

        const rangeCards = [
          ...(rangeData?.personalCareSection?.cards || []),
          ...(rangeData?.skinCareSection?.categories || []),
        ];
        const rangeCard = rangeCards.find(
          (c: any) =>
            c.categorySlug === categoryMeta.slug ||
            c.id === categoryMeta.slug ||
            (categoryMeta.slug === "body-bath-wellness" && c.id === "essential-oil")
        );

        const homeCat = (homeData?.categoriesSection?.items || []).find(
          (c: any) =>
            c.slug === categoryMeta.slug ||
            (categoryMeta.slug === "skin-cream" &&
              /skin cream/i.test(c.name || ""))
        );
        const dp = rangeCard?.detailPage || homeCat?.detailPage;
        if (dp && (dp.hero?.title || dp.manufacturerSection?.title || dp.productRange?.items?.length)) {
          setShowcase((prev) => ({
            ...prev,
            hero: {
              title: dp.hero?.title || prev.hero.title,
              subtitle: dp.hero?.subtitle || prev.hero.subtitle,
              bgImage: dp.hero?.bgImage || prev.hero.bgImage,
            },
            manufacturerSection: {
              ...prev.manufacturerSection,
              title: dp.manufacturerSection?.title || prev.manufacturerSection.title,
              subtitle: dp.manufacturerSection?.subtitle || prev.manufacturerSection.subtitle,
              image: dp.manufacturerSection?.image || prev.manufacturerSection.image,
              quickJumpLabel: dp.manufacturerSection?.quickJumpLabel,
              primaryCtaText: dp.manufacturerSection?.primaryCtaText,
              phoneCtaText: dp.manufacturerSection?.phoneCtaText,
              phone: dp.manufacturerSection?.phone,
              paragraphs:
                dp.manufacturerSection?.paragraphs?.length > 0
                  ? dp.manufacturerSection.paragraphs
                  : prev.manufacturerSection.paragraphs,
              highlights:
                dp.manufacturerSection?.highlights?.length > 0
                  ? dp.manufacturerSection.highlights
                  : prev.manufacturerSection.highlights,
            },
            productRange: {
              ...prev.productRange,
              title: dp.productRange?.title || prev.productRange.title,
              description: dp.productRange?.description || prev.productRange.description,
              inquiryNote: dp.productRange?.inquiryNote,
              items:
                dp.productRange?.items?.length > 0
                  ? dp.productRange.items
                  : prev.productRange.items,
            },
            bottomCta: dp.bottomCta,
          }));
          return;
        }

        if (!data || (data.slug && data.slug !== categoryMeta.slug)) return;
        if (
          categoryMeta.slug === "suncare-moisturizers" &&
          data.hero?.title === "Skin Cream"
        ) {
          return;
        }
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
            items: (() => {
              const cmsItems =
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
                  : [];

              if (cmsItems.length === 0) return prev.productRange.items;

              // Preserve the exact curated Hair Oil and Skin Cream product ranges
              if (categoryMeta.slug === "haircare-treatments" || categoryMeta.slug === "skin-cream") {
                return prev.productRange.items;
              }

              return cmsItems;
            })(),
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
  const isCompactRange = allItems.length <= 4 && categoryMeta.slug !== "haircare-treatments";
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
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg sm:text-xl font-heading font-semibold text-[#091e2f] group-hover:text-[#164666] transition-colors">
                {item.name}
              </h3>
              {item.moq && (
                <span className="shrink-0 text-[10.5px] font-mono font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/70">
                  {item.moq} MOQ
                </span>
              )}
            </div>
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
          <span className="text-sm sm:text-[15px] font-medium text-slate-700 group-hover:text-[#164666] transition-colors leading-snug">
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
      {/* 1. CLEAN EDITORIAL CATEGORY HEADER (Clears Fixed Navbar) */}
      {/* ======================================================== */}
      <section className="relative w-full pt-24 pb-8 sm:pt-28 sm:pb-10 bg-gradient-to-b from-[#edf6fc] via-[#f6fafd] to-[#ffffff] border-b border-slate-200/80 overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[760px] h-[300px] bg-sky-100/50 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-2.5">
          <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-heading font-medium text-[#091e2f] leading-[1.14] tracking-[-0.025em]">
            {showcase.hero.title}
          </h1>

          <p className="text-xs sm:text-sm lg:text-[15px] text-slate-600 font-normal leading-relaxed max-w-xl mx-auto">
            {showcase.hero.subtitle}
          </p>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. TOP MANUFACTURERS SECTION                            */}
      {/* ======================================================== */}
      <section className="py-10 sm:py-12 lg:py-14 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Product Showcase Photo */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-md group">
                <div className="relative w-full aspect-[4/4.3] overflow-hidden bg-white">
                  {isCmsLoaded ? (
                    <Image
                      src={showcase.manufacturerSection.image}
                      alt={showcase.manufacturerSection.imageAlt}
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

            {/* Right Column: Manufacturer Information */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-[2.45rem] font-heading font-medium text-[#091e2f] leading-[1.18] tracking-[-0.025em]">
                  {showcase.manufacturerSection.title &&
                  !/^TOP\s+/i.test(showcase.manufacturerSection.title) &&
                  !/MANUFACTURER/i.test(showcase.manufacturerSection.title) ? (
                    showcase.manufacturerSection.title
                  ) : (
                    <>
                      Top {showcase.hero.title.replace(/ & .*/, "")} Manufacturers{" "}
                      <span className="font-heading font-semibold text-[#164666]">
                        in India.
                      </span>
                    </>
                  )}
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
                    {(showcase.manufacturerSection as any).quickJumpLabel ||
                      `Recommended ${showcase.hero.title} Formulations`}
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
                  <span>
                    {(showcase.manufacturerSection as any).primaryCtaText ||
                      "Request Custom Formulation Quote"}
                  </span>
                </button>
                <a
                  href={`tel:${((showcase.manufacturerSection as any).phone || "+919724681096").replace(/[^0-9+]/g, "")}`}
                  className="px-5 py-3.5 bg-white hover:bg-slate-50 text-[#0f172a] font-medium text-xs sm:text-sm rounded-lg border border-[#c8d9e6] hover:border-[#164666] transition-all shadow-xs flex items-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-[#164666]" />
                  <span>
                    {(showcase.manufacturerSection as any).phoneCtaText ||
                      "Call: +91 97246 81096"}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. PRODUCT RANGE / RECOMMENDATIONS SECTION              */}
      {/* ======================================================== */}
      <section className="py-10 sm:py-12 lg:py-14 bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header (Matching Website's Signature Style) */}
          <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-heading font-medium text-[#091e2f] leading-[1.18] tracking-[-0.025em]">
              {showcase.productRange.title &&
              !/PRODUCT RANGE$/i.test(showcase.productRange.title) &&
              !/RANGE$/i.test(showcase.productRange.title) ? (
                showcase.productRange.title
              ) : (
                <>
                  {isCompactRange ? "Recommended " : ""}
                  {showcase.hero.title}{" "}
                  <span className="font-heading font-semibold text-[#164666]">
                    {isCompactRange ? "Formulations." : "Product Range."}
                  </span>
                </>
              )}
            </h2>

            <p className="text-xs sm:text-sm lg:text-[15px] text-[#475569] leading-relaxed font-normal mt-3 max-w-2xl mx-auto">
              {(showcase.productRange as any).customDescription ||
                "Select any formulation below to request laboratory bench samples, COA documentation, and pilot batch quotes."}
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
              {(showcase.productRange as any).inquiryNote ||
                "Looking for a custom active concentration, herbal blend, or packaging concept not listed above?"}{" "}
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
      <section className="py-10 sm:py-12 bg-gradient-to-b from-white to-[#f0f7fb] border-t border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#164666] via-[#10364f] to-[#164666] text-white text-center shadow-xl shadow-[#164666]/15 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.4rem] font-heading font-medium text-white leading-[1.18] tracking-[-0.025em]">
              {(showcase as any).bottomCta?.title || "Ready to Build Your Dream"}
              <br />
              <span className="font-heading font-medium text-sky-200">
                {(showcase as any).bottomCta?.highlight || "Personal Care Brand Together?"}
              </span>
            </h2>

            <p className="text-xs sm:text-sm lg:text-[15px] text-sky-100 max-w-xl mx-auto leading-relaxed font-normal">
              {(showcase as any).bottomCta?.description ||
                "Mani Lifestyle is a certified cosmetics manufacturing company based in Ahmedabad, India. We specialize in developing custom and white-label skincare and haircare products for startups, salons, and brands across India."}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => handleOpenQuote()}
                className="px-6 py-3.5 bg-white text-[#164666] hover:bg-sky-50 font-medium text-xs sm:text-sm rounded-lg shadow-md transition-all hover:scale-[1.02] cursor-pointer"
              >
                {(showcase as any).bottomCta?.buttonText || "Request Custom Formulation Quote"}
              </button>
              <a
                href={`tel:${((showcase.manufacturerSection as any).phone || "+919724681096").replace(/[^0-9+]/g, "")}`}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-medium text-xs sm:text-sm rounded-lg border border-white/20 transition-all hover:scale-[1.02] flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-sky-200" />
                <span>
                  {(showcase.manufacturerSection as any).phoneCtaText ||
                    "Call: +91 97246 81096"}
                </span>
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
