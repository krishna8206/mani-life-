"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SpatialFormularyStageShowcaseProps {
  onOpenQuote: (categoryName?: string) => void;
  data?: {
    eyebrow?: string;
    title?: string;
    desc?: string;
    trustNodes?: Array<{ id?: string; title: string; desc: string }>;
    heroProducts?: Array<{
      id?: string;
      name: string;
      desc?: string;
      specLine?: string;
      revealNote?: string;
      href?: string;
      active?: boolean;
    }>;
  };
}

interface HeroBottleCard {
  num: string;
  title: string;
  desc: string;
  specLine: string;
  revealNote: string;
  href: string;
  bodySrc: string;
  capSrc: string;
  bodySize: { w: number; h: number };
  capSize: { w: number; h: number; bottomClosed: number; offsetX: number; clipBottomPx?: number };
  accentBg: string;
  glowColor: string;
}

const HERO_BOTTLES: HeroBottleCard[] = [
  {
    num: "01",
    title: "Face Serums",
    desc: "Precision dermal formulations for brightening, barrier repair, and anti-aging.",
    specLine: "20% Active Vit C • Liposomal Base",
    revealNote: "pH 3.5 • UV-Shield Amber Pipette",
    href: "/products/skincare-serums",
    bodySrc: "/images/v5-face-serum-body.png",
    capSrc: "/images/hero-face-serum-cap.png",
    bodySize: { w: 86, h: 156 },
    capSize: { w: 60, h: 76, bottomClosed: 151, offsetX: 0, clipBottomPx: 4 },
    accentBg: "from-[#f8fbfe] to-[#eef6fc]",
    glowColor: "rgba(217, 119, 6, 0.18)",
  },
  {
    num: "02",
    title: "Hair Serums",
    desc: "Advanced follicular nourishment for stronger, denser, and shinier hair.",
    specLine: "Pure Rosemary • 3% Redensyl Complex",
    revealNote: "Non-Greasy • Root-Targeted Dropper",
    href: "/products/haircare-treatments/hair-serums",
    bodySrc: "/images/v5-hair-serum-body.png",
    capSrc: "/images/hero-hair-serum-cap.png",
    bodySize: { w: 82, h: 156 },
    capSize: { w: 92, h: 97, bottomClosed: 148, offsetX: 0 },
    accentBg: "from-[#fffdf7] to-[#fef7e6]",
    glowColor: "rgba(22, 163, 74, 0.16)",
  },
  {
    num: "03",
    title: "Shampoos",
    desc: "Sulfate-free cleansing science engineered for Indian hair & scalp needs.",
    specLine: "100% Sulfate-Free • pH 5.5 Balanced",
    revealNote: "Amino Surfactants • Salon Pump",
    href: "/products/hair-care/shampoo",
    bodySrc: "/images/v5-shampoo-body.png",
    capSrc: "/images/v5-shampoo-pump.png",
    bodySize: { w: 72, h: 160 },
    capSize: { w: 94, h: 60, bottomClosed: 151, offsetX: 0, clipBottomPx: 4 },
    accentBg: "from-[#f6fbff] to-[#e9f4fc]",
    glowColor: "rgba(14, 165, 233, 0.18)",
  },
];

export default function SpatialFormularyStageShowcase({
  onOpenQuote,
  data,
}: SpatialFormularyStageShowcaseProps) {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const defaultSpecs = [
    { title: "500+", desc: "Validated Formulas" },
    { title: "WHO-GMP", desc: "Pilot Cleanroom" },
    { title: "500 Units", desc: "Starting MOQ" },
  ];
  const isLegacySpecs =
    data?.trustNodes?.[0]?.title === "Formulation Expertise";
  const specStrip =
    data?.trustNodes && data.trustNodes.length >= 3 && !isLegacySpecs
      ? data.trustNodes.slice(0, 3)
      : defaultSpecs;

  const isLegacyProducts =
    data?.heroProducts?.[0]?.name === "Clinical Face Serum";
  const resolvedBottles = HERO_BOTTLES.map((base, idx) => {
    const cmsProd =
      !isLegacyProducts && data?.heroProducts?.[idx]
        ? data.heroProducts[idx]
        : undefined;
    if (!cmsProd) return base;
    return {
      ...base,
      title: cmsProd.name || base.title,
      desc: cmsProd.desc || base.desc,
      specLine: cmsProd.specLine || base.specLine,
      revealNote: cmsProd.revealNote || base.revealNote,
      href: cmsProd.href || base.href,
    };
  });

  return (
    <section
      id="hero-categories"
      className="relative py-12 sm:py-14 lg:py-16 bg-gradient-to-b from-[#f4f9fd] via-[#f9fcfe] to-[#ffffff] border-b border-slate-200/80 overflow-hidden"
    >
      {/* Soft Studio Glow */}
      <div
        aria-hidden="true"
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[820px] h-[340px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(224, 242, 254, 0.5) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header + Inline Architectural Spec Bar */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-heading font-medium text-[#091e2f] leading-[1.14] tracking-[-0.025em]">
            {data?.title || (
              <>
                Our 3 Hero Product{" "}
                <span className="text-[#164666]">Categories.</span>
              </>
            )}
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {data?.desc ||
              "Proprietary formulation, in-house cleanroom R&D compounding, and certified contract bottling — engineered for instant market performance."}
          </p>

          {/* Clean Inline Hairline Spec Strip (Zero Stacked Boxes) */}
          <div className="pt-3 max-w-xl mx-auto grid grid-cols-3 divide-x divide-slate-200/90 border-y border-slate-200/80 py-3">
            {specStrip.map((spec, idx) => (
              <div key={idx}>
                <div
                  className={`text-sm sm:text-base font-heading font-semibold ${
                    idx === 1 ? "text-[#164666]" : "text-[#091e2f]"
                  }`}
                >
                  {spec.title}
                </div>
                <div className="text-[10.5px] text-slate-500">{spec.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Perfectly Aligned Equal-Height Interactive Bottle Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {resolvedBottles.map((item) => {
            const isUncapped = activeCard === item.num;
            return (
              <div
                key={item.num}
                onMouseEnter={() => setActiveCard(item.num)}
                onMouseLeave={() => setActiveCard(null)}
                onClick={() =>
                  setActiveCard((prev) => (prev === item.num ? null : item.num))
                }
                className={`group relative flex flex-col justify-between rounded-3xl bg-gradient-to-b ${item.accentBg} border border-slate-200/85 p-6 sm:p-7 shadow-[0_14px_38px_rgba(15,23,42,0.05)] hover:shadow-[0_24px_55px_rgba(22,70,102,0.12)] hover:border-[#164666]/35 transition-all duration-500`}
              >
                {/* Top Text Block */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#164666]">
                        {item.num}
                      </span>
                      <span className="w-5 h-[1px] bg-[#164666]/40" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400 group-hover:text-[#164666] transition-colors">
                      {isUncapped ? "Formula Open" : "Hover to Uncap"}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-heading font-medium text-[#091e2f] group-hover:text-[#164666] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed min-h-[2.4rem]">
                    {item.desc}
                  </p>

                  <div className="pt-1 text-[11px] font-mono font-semibold text-[#164666] tracking-tight border-t border-slate-200/70">
                    {item.specLine}
                  </div>
                </div>

                {/* Middle Fixed-Height Bottle Uncap Stage */}
                <div className="relative h-[306px] w-full flex items-end justify-center my-2 overflow-visible">
                  {/* Ambient Aura Under Bottle */}
                  <div
                    className="absolute bottom-3 w-36 h-36 rounded-full blur-2xl transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle, ${item.glowColor} 0%, transparent 72%)`,
                      opacity: isUncapped ? 1 : 0.45,
                    }}
                  />

                  {/* Subtle Reveal Callout When Uncapped (Positioned cleanly above max cap lift) */}
                  <div
                    className={`absolute top-0 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-md bg-white/95 border border-slate-200/90 shadow-xs text-[10px] font-mono font-semibold text-[#164666] transition-all duration-400 pointer-events-none z-40 ${
                      isUncapped
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2"
                    }`}
                  >
                    {item.revealNote}
                  </div>

                  {/* Seated Cap + Body Assembly */}
                  <div className="relative w-36 h-[220px] flex items-end justify-center">
                    {/* Bottle Body */}
                    <div
                      className="relative z-20 transition-transform duration-500"
                      style={{
                        width: `${item.bodySize.w}px`,
                        height: `${item.bodySize.h}px`,
                      }}
                    >
                      <Image
                        src={item.bodySrc}
                        alt={item.title}
                        fill
                        sizes="96px"
                        className="object-contain mix-blend-multiply drop-shadow-[0_14px_22px_rgba(15,23,42,0.14)]"
                      />
                    </div>

                    {/* Attached Nozzle / Glass Pipette Stem (z-10: hidden inside bottle when closed, lifts with cap) */}
                    <div
                      className="absolute left-1/2 z-10 pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        bottom: `${item.capSize.bottomClosed - 50}px`,
                        width: item.num === "03" ? "5px" : "6.5px",
                        height: "56px",
                        transformOrigin: "center top",
                        transform: isUncapped
                          ? `translateX(calc(-50% + ${item.capSize.offsetX}px)) translateY(-28px)`
                          : `translateX(calc(-50% + ${item.capSize.offsetX}px)) translateY(0px)`,
                        borderRadius: "9999px",
                        background:
                          item.num === "03"
                            ? "linear-gradient(90deg, rgba(255,255,255,0.85) 0%, rgba(186,230,253,0.55) 50%, rgba(255,255,255,0.85) 100%)"
                            : "linear-gradient(90deg, rgba(255,255,255,0.92) 0%, rgba(245,158,11,0.35) 55%, rgba(255,255,255,0.92) 100%)",
                        border: "0.75px solid rgba(255,255,255,0.85)",
                        boxShadow: "0 2px 6px rgba(15,23,42,0.12)",
                      }}
                    >
                      {item.num !== "03" && (
                        <div className="absolute inset-x-0 bottom-0 h-5 rounded-b-full bg-gradient-to-t from-amber-500/75 to-transparent" />
                      )}
                    </div>

                    {/* Dropper Cap / Pump Head (Closed at rest, smoothly lifts on hover/tap) */}
                    <div
                      className="absolute left-1/2 z-30 pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        bottom: `${item.capSize.bottomClosed}px`,
                        width: `${item.capSize.w}px`,
                        height: `${item.capSize.h}px`,
                        transform: isUncapped
                          ? `translateX(calc(-50% + ${item.capSize.offsetX}px)) translateY(-28px)`
                          : `translateX(calc(-50% + ${item.capSize.offsetX}px)) translateY(0px)`,
                        clipPath: item.capSize.clipBottomPx
                          ? `inset(0 0 ${item.capSize.clipBottomPx}px 0)`
                          : undefined,
                      }}
                    >
                      <Image
                        src={item.capSrc}
                        alt={`${item.title} cap`}
                        fill
                        sizes="72px"
                        className="object-contain mix-blend-multiply drop-shadow-[0_8px_14px_rgba(15,23,42,0.14)]"
                      />
                    </div>
                  </div>
                </div>

                {/* Bottom Aligned Action Row */}
                <div
                  className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => onOpenQuote(item.title)}
                    className="text-xs font-semibold text-slate-600 hover:text-[#164666] transition-colors cursor-pointer"
                  >
                    Request Sample
                  </button>

                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#164666] hover:bg-[#10364f] text-white text-xs font-medium shadow-xs transition-colors"
                  >
                    <span>Explore Range</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
