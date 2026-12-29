"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface RawStep {
  step?: string | number;
  label?: string;
  title: string;
  desc?: string;
}

interface ProcessJourneyShowcaseProps {
  header: {
    eyebrow: string;
    title: string;
    desc: string;
  };
  steps: RawStep[];
  onOpenQuote: (topic?: string) => void;
}

interface StepEnrichment {
  duration: string;
  summary: string;
  deliverables: string[];
  image: string;
}

const STEP_ENRICHMENTS: StepEnrichment[] = [
  {
    duration: "Day 1 – 2",
    summary:
      "We align on your brand positioning, target skin/hair concerns, desired textures, benchmark references, and batch volume goals.",
    deliverables: [
      "Mutual NDA & Confidentiality Sign-Off",
      "Target SKU & Active Ingredient Brief",
      "Estimated MOQ & Costing Roadmap",
    ],
    image: "/images/services/requirement-gathering.png",
  },
  {
    duration: "Day 3 – 10",
    summary:
      "Our in-house cosmetic chemists compound custom bench samples, calibrating pH, viscosity, active percentages, and sensory feel.",
    deliverables: [
      "Iterative Lab Bench Sample Rounds",
      "pH, Viscosity & Texture Calibration",
      "Preliminary Stability Screening",
    ],
    image: "/images/services/modulation.jpg",
  },
  {
    duration: "Day 11 – 15",
    summary:
      "We source compatible primary vessels (airless pumps, droppers, tubes, jars) and verify regulatory INCI labeling for your artwork.",
    deliverables: [
      "Container-Formula Compatibility Check",
      "Die-Cut Artwork & INCI Compliance Review",
      "Custom Finish & Print Specification",
    ],
    image: "/images/services/custom-packaging.png",
  },
  {
    duration: "Day 16 – 18",
    summary:
      "You review and sign off on the finalized golden sample, fragrance profile, and pre-production packaging mockups.",
    deliverables: [
      "Golden Sample Sign-Off Record",
      "Locked Bill of Materials (BOM)",
      "Production Batch Schedule Confirmation",
    ],
    image: "/images/services/choose-your-product.png",
  },
  {
    duration: "Day 19 – 25",
    summary:
      "Your batch is compounded in our Class 100,000 WHO-GMP cleanroom using vacuum homogenizers and automated sterile filling lines.",
    deliverables: [
      "RO / EDI Purified Water Compounding",
      "Automated Filling, Capping & Batch Coding",
      "In-Process Weight & Seal Checks",
    ],
    image: "/images/services/contract-manufacturing.png",
  },
  {
    duration: "Day 26 – 28",
    summary:
      "Every batch undergoes rigorous physicochemical QC, microbiological testing, and outer carton inspection before release.",
    deliverables: [
      "Batch Certificate of Analysis (COA)",
      "Microbiological Limit & Safety Clearance",
      "Shrink-Wrap & Drop-Test Verification",
    ],
    image: "/images/cleanroom-lab.jpg",
  },
  {
    duration: "Day 29 – 30",
    summary:
      "Finished retail-ready units are palletized, documented, and dispatched across India or prepared for international export.",
    deliverables: [
      "Barcode & Master Carton Labeling",
      "Pan-India Logistics & Dispatch Tracking",
      "Dedicated Post-Launch Reorder Support",
    ],
    image: "/images/services/your-packaging.jpg",
  },
];

export default function ProcessJourneyShowcase({
  header,
  steps,
  onOpenQuote,
}: ProcessJourneyShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  const safeSteps = steps.length > 0 ? steps : [];
  const total = safeSteps.length;
  const clampedIdx = total > 0 ? Math.min(activeIdx, total - 1) : 0;

  if (total === 0) return null;

  return (
    <section
      id="process"
      className="relative py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-[#f8fafc] via-[#f2f8fc] to-[#ffffff] border-b border-slate-200/80 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-sky-100/45 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-3">
          <div className="flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-[#164666]/45" />
            <span className="text-[10.5px] font-mono uppercase tracking-[0.2em] font-semibold text-[#164666]">
              {header.eyebrow}
            </span>
            <span className="w-8 h-[1px] bg-[#164666]/45" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-heading font-medium text-[#091e2f] leading-[1.14] tracking-[-0.025em]">
            {header.title}
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {header.desc}
          </p>
        </div>

        {/* DESKTOP: 7 Kinetic Expanding Atelier Panels */}
        <div className="hidden lg:flex h-[470px] w-full gap-2.5 items-stretch">
          {safeSteps.map((step, idx) => {
            const isActive = idx === clampedIdx;
            const meta = STEP_ENRICHMENTS[idx % STEP_ENRICHMENTS.length];
            const numLabel = String(step.step || idx + 1).padStart(2, "0");

            return (
              <div
                key={step.step || idx}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`relative rounded-3xl overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                  isActive
                    ? "flex-[4.8] shadow-[0_24px_60px_rgba(15,23,42,0.14)] border border-[#164666]/25 bg-[#091e2f]"
                    : "flex-[0.72] bg-white hover:bg-[#f0f7fb] border border-slate-200/90 hover:border-[#164666]/35 shadow-xs"
                }`}
              >
                {/* Collapsed Spine State */}
                {!isActive && (
                  <div className="h-full w-full flex flex-col items-center justify-between py-6 px-2 select-none">
                    <span className="font-mono text-xs font-bold text-[#164666] bg-[#f0f7fb] w-9 h-9 rounded-lg flex items-center justify-center">
                      {numLabel}
                    </span>

                    <span className="text-xs font-heading font-medium text-[#091e2f] tracking-wide whitespace-nowrap [writing-mode:vertical-rl] rotate-180">
                      {step.title}
                    </span>

                    <span className="w-1.5 h-1.5 rounded-full bg-[#164666]/30" />
                  </div>
                )}

                {/* Expanded Active Panel */}
                {isActive && (
                  <div className="relative w-full h-full">
                    <Image
                      src={meta.image}
                      alt={step.title}
                      fill
                      className="object-cover object-center"
                      sizes="55vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#091e2f]/95 via-[#091e2f]/55 to-[#091e2f]/20" />

                    <div className="relative z-10 h-full p-8 flex flex-col justify-between text-white">
                      {/* Top Meta Row */}
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-md bg-white/95 text-[#091e2f] text-[10.5px] font-mono font-bold tracking-[0.14em]">
                          STAGE {numLabel} OF 0{total}
                        </span>
                      </div>

                      {/* Bottom Content & Deliverables */}
                      <div className="space-y-4 max-w-xl">
                        <div>
                          <h3 className="text-3xl font-heading font-medium text-white tracking-[-0.02em] leading-tight">
                            {step.title}
                          </h3>
                          <p className="mt-2 text-xs sm:text-sm text-slate-200 leading-relaxed">
                            {step.desc || meta.summary}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 gap-1.5 pt-1">
                          {meta.deliverables.map((deliv, dIdx) => (
                            <div
                              key={dIdx}
                              className="flex items-center gap-2 text-xs text-slate-100 font-medium"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              <span>{deliv}</span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenQuote(step.title);
                            }}
                            className="px-6 py-2.5 rounded-lg bg-white hover:bg-sky-50 text-[#091e2f] text-xs font-semibold shadow-md transition-colors inline-flex items-center gap-2 cursor-pointer"
                          >
                            <span>Start Step {numLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* MOBILE / TABLET: Clean Expandable Atelier Accordion */}
        <div className="flex flex-col gap-3 lg:hidden">
          {safeSteps.map((step, idx) => {
            const isActive = idx === clampedIdx;
            const meta = STEP_ENRICHMENTS[idx % STEP_ENRICHMENTS.length];
            const numLabel = String(step.step || idx + 1).padStart(2, "0");

            return (
              <div
                key={step.step || idx}
                onClick={() => setActiveIdx(idx)}
                className={`rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-white border-[#164666]/35 shadow-lg"
                    : "bg-white/85 border-slate-200/90"
                }`}
              >
                <div className="flex items-center justify-between px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-8 h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center ${
                        isActive
                          ? "bg-[#164666] text-white"
                          : "bg-[#f0f7fb] text-[#164666]"
                      }`}
                    >
                      {numLabel}
                    </span>
                    <span className="text-sm font-heading font-medium text-[#091e2f]">
                      {step.title}
                    </span>
                  </div>
                </div>

                {isActive && (
                  <div className="border-t border-slate-100">
                    <div className="relative h-44 w-full bg-slate-100">
                      <Image
                        src={meta.image}
                        alt={step.title}
                        fill
                        className="object-cover"
                        sizes="100vw"
                      />
                    </div>
                    <div className="p-4 space-y-3">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {step.desc || meta.summary}
                      </p>
                      <div className="space-y-1.5">
                        {meta.deliverables.map((deliv, dIdx) => (
                          <div
                            key={dIdx}
                            className="flex items-center gap-2 text-xs text-[#091e2f] font-medium"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{deliv}</span>
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenQuote(step.title);
                        }}
                        className="w-full py-2.5 rounded-lg bg-[#164666] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Start Step {numLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
