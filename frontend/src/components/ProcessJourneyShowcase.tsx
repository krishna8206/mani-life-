"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface RawStep {
  step?: string | number;
  label?: string;
  title: string;
  desc?: string;
  summary?: string;
  deliverables?: string[];
}

interface ProcessJourneyShowcaseProps {
  header: {
    eyebrow: string;
    title: string;
    desc: string;
  };
  steps: RawStep[];
  ctaText?: string;
  onOpenQuote: (topic?: string) => void;
}

interface StepEnrichment {
  summary: string;
  deliverables: string[];
}

const STEP_ENRICHMENTS: StepEnrichment[] = [
  {
    summary:
      "We align on your brand positioning, target skin/hair concerns, desired textures, benchmark references, and batch volume goals.",
    deliverables: [
      "Mutual NDA & Confidentiality Sign-Off",
      "Target SKU & Active Ingredient Brief",
      "Estimated MOQ & Costing Roadmap",
    ],
  },
  {
    summary:
      "Our in-house cosmetic chemists compound custom bench samples, calibrating pH, viscosity, active percentages, and sensory feel.",
    deliverables: [
      "Iterative Lab Bench Sample Rounds",
      "pH, Viscosity & Texture Calibration",
      "Preliminary Stability Screening",
    ],
  },
  {
    summary:
      "We source compatible primary vessels (airless pumps, droppers, tubes, jars) and verify regulatory INCI labeling for your artwork.",
    deliverables: [
      "Container-Formula Compatibility Check",
      "Die-Cut Artwork & INCI Compliance Review",
      "Custom Finish & Print Specification",
    ],
  },
  {
    summary:
      "You review and sign off on the finalized golden sample, fragrance profile, and pre-production packaging mockups.",
    deliverables: [
      "Golden Sample Sign-Off Record",
      "Locked Bill of Materials (BOM)",
      "Production Batch Schedule Confirmation",
    ],
  },
  {
    summary:
      "Your batch is compounded in our Class 100,000 WHO-GMP cleanroom using vacuum homogenizers and automated sterile filling lines.",
    deliverables: [
      "RO / EDI Purified Water Compounding",
      "Automated Filling, Capping & Batch Coding",
      "In-Process Weight & Seal Checks",
    ],
  },
  {
    summary:
      "Every batch undergoes rigorous physicochemical QC, microbiological testing, and outer carton inspection before release.",
    deliverables: [
      "Batch Certificate of Analysis (COA)",
      "Microbiological Limit & Safety Clearance",
      "Shrink-Wrap & Drop-Test Verification",
    ],
  },
  {
    summary:
      "Finished retail-ready units are palletized, documented, and dispatched across India or prepared for international export.",
    deliverables: [
      "Barcode & Master Carton Labeling",
      "Pan-India Logistics & Dispatch Tracking",
      "Dedicated Post-Launch Reorder Support",
    ],
  },
];

const VB_WIDTH = 100;
const VB_HEIGHT = 1000;

export default function ProcessJourneyShowcase({
  header,
  steps,
  ctaText,
  onOpenQuote,
}: ProcessJourneyShowcaseProps) {
  const safeSteps = steps.length > 0 ? steps : [];
  const total = safeSteps.length;

  const [activeIdx, setActiveIdx] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const dropletRef = useRef<HTMLDivElement>(null);
  const wakeRef = useRef<HTMLDivElement>(null);
  const activeIdxRef = useRef(0);

  // Build smooth serpentine zigzag coordinates & SVG path for `total` steps
  const { zigzagPath, nodePoints } = useMemo(() => {
    if (total === 0) return { zigzagPath: "", nodePoints: [] as { x: number; y: number }[] };

    const pts = Array.from({ length: total }, (_, idx) => ({
      x: idx % 2 === 0 ? 26 : 74,
      y: total > 1 ? 55 + (idx / (total - 1)) * 890 : 500,
    }));

    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const curr = pts[i];
      const next = pts[i + 1];
      const midY = (curr.y + next.y) / 2;
      d += ` C ${curr.x} ${midY}, ${next.x} ${midY}, ${next.x} ${next.y}`;
    }

    return { zigzagPath: d, nodePoints: pts };
  }, [total]);

  useEffect(() => {
    if (total === 0) return;

    const ctx = gsap.context(() => {
      const timelineEl = timelineRef.current;
      const pathEl = activePathRef.current;
      const dropletEl = dropletRef.current;
      const wakeEl = wakeRef.current;

      if (!timelineEl || !pathEl || !dropletEl) return;

      const totalLen = pathEl.getTotalLength();
      pathEl.style.strokeDasharray = `${totalLen}`;
      pathEl.style.strokeDashoffset = `${totalLen}`;

      const updateDropletPosition = (progress: number) => {
        const clamped = Math.max(0, Math.min(1, progress));
        pathEl.style.strokeDashoffset = `${totalLen * (1 - clamped)}`;

        const len = clamped * totalLen;
        const pt = pathEl.getPointAtLength(len);
        const ptAhead = pathEl.getPointAtLength(Math.min(totalLen, len + 5));

        const rawAngle =
          Math.atan2(ptAhead.y - pt.y, ptAhead.x - pt.x) * (180 / Math.PI) - 90;
        const tilt = Math.max(-28, Math.min(28, rawAngle));

        dropletEl.style.left = `${(pt.x / VB_WIDTH) * 100}%`;
        dropletEl.style.top = `${(pt.y / VB_HEIGHT) * 100}%`;
        dropletEl.style.transform = `translate(-50%, -50%) rotate(${tilt}deg)`;

        if (wakeEl) {
          const wakeLen = Math.max(0, len - 24);
          const wakePt = pathEl.getPointAtLength(wakeLen);
          wakeEl.style.left = `${(wakePt.x / VB_WIDTH) * 100}%`;
          wakeEl.style.top = `${(wakePt.y / VB_HEIGHT) * 100}%`;
          wakeEl.style.opacity = clamped > 0.02 && clamped < 0.99 ? "0.85" : "0";
        }
      };

      // Initialize at step 0
      updateDropletPosition(0);

      const state = { progress: 0 };

      gsap.to(state, {
        progress: 1,
        ease: "none",
        scrollTrigger: {
          trigger: timelineEl,
          start: "top 58%",
          end: "bottom 64%",
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          updateDropletPosition(state.progress);
          const nextIdx = Math.min(
            total - 1,
            Math.max(0, Math.round(state.progress * (total - 1)))
          );
          if (nextIdx !== activeIdxRef.current) {
            activeIdxRef.current = nextIdx;
            setActiveIdx(nextIdx);
          }
        },
      });
    }, timelineRef);

    return () => ctx.revert();
  }, [total, zigzagPath]);

  if (total === 0) return null;

  return (
    <section
      id="process"
      className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#f8fafc] via-[#f1f8fd] to-[#ffffff] border-b border-slate-200/80 overflow-x-clip"
    >
      {/* Ambient cosmetic hydration glow (GPU-free radial gradients) */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/4 w-[680px] h-[440px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(224, 242, 254, 0.55) 0%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 right-1/6 w-[520px] h-[380px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(207, 250, 254, 0.45) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* ========================================================= */}
          {/* LEFT COLUMN: VERTICALLY CENTERED STICKY EDITORIAL ANCHOR  */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 lg:sticky lg:top-[calc(50vh-130px)] text-center flex flex-col items-center space-y-5">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.95rem] font-heading font-medium text-[#091e2f] leading-[1.12] tracking-[-0.025em]">
              {header.title}
            </h2>

            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-md mx-auto">
              {header.desc}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenQuote("Custom Cosmetic Manufacturing Process")}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#164666] hover:bg-[#091e2f] text-white text-sm font-semibold shadow-[0_10px_28px_rgba(22,70,102,0.22)] hover:shadow-[0_14px_34px_rgba(9,30,47,0.28)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group"
              >
                <span>{ctaText || "Request Custom Quote"}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT COLUMN: ZIGZAG WATER STREAM + 7 STEP CARDS          */}
          {/* ========================================================= */}
          <div ref={timelineRef} className="lg:col-span-7 relative flex gap-3 sm:gap-5">
            {/* Zigzag Serpentine Fluid Channel */}
            <div className="relative w-16 sm:w-24 shrink-0 select-none" aria-hidden="true">
              <svg
                viewBox={`0 0 ${VB_WIDTH} ${VB_HEIGHT}`}
                preserveAspectRatio="none"
                className="w-full h-full overflow-visible"
              >
                <defs>
                  <linearGradient id="zigzagWaterGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7dd3fc" />
                    <stop offset="50%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#164666" />
                  </linearGradient>
                  <filter id="waterGlow" x="-40%" y="-10%" width="180%" height="120%">
                    <feGaussianBlur stdDeviation="2.4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Base dry glass channel */}
                <path
                  d={zigzagPath}
                  fill="none"
                  stroke="#cbd5e1"
                  strokeOpacity="0.65"
                  strokeWidth="3"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Active GSAP-scrubbed liquid stream */}
                <path
                  ref={activePathRef}
                  d={zigzagPath}
                  fill="none"
                  stroke="url(#zigzagWaterGrad)"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  filter="url(#waterGlow)"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Step Nodes seated on the zigzag peaks & valleys */}
              {nodePoints.map((pt, idx) => {
                const numLabel = String(safeSteps[idx]?.step || idx + 1).padStart(2, "0");
                const isReached = idx <= activeIdx;
                const isCurrent = idx === activeIdx;

                return (
                  <div
                    key={idx}
                    style={{
                      left: `${(pt.x / VB_WIDTH) * 100}%`,
                      top: `${(pt.y / VB_HEIGHT) * 100}%`,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                  >
                    {isCurrent && (
                      <span className="absolute -inset-2 rounded-full bg-sky-400/35 animate-ping" />
                    )}
                    <div
                      className={`relative w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-sans text-[11px] font-semibold border transition-all duration-300 ${
                        isCurrent
                          ? "bg-[#164666] text-white border-[#7dd3fc] shadow-[0_0_16px_rgba(14,165,233,0.55)] scale-110"
                          : isReached
                            ? "bg-[#e0f2fe] text-[#164666] border-[#38bdf8] shadow-xs"
                            : "bg-white text-slate-400 border-slate-200"
                      }`}
                    >
                      {numLabel}
                    </div>
                  </div>
                );
              })}

              {/* Trailing micro-droplet wake */}
              <div
                ref={wakeRef}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 w-2.5 h-2.5 rounded-full bg-sky-300/90 blur-[0.5px] shadow-[0_0_8px_rgba(56,189,248,0.8)] pointer-events-none opacity-0"
              />

              {/* Leading Glossy 3D Water / Serum Droplet */}
              <div
                ref={dropletRef}
                className="absolute z-30 pointer-events-none will-change-transform"
              >
                <div className="relative flex items-center justify-center w-9 h-9">
                  <span className="absolute inset-0.5 rounded-full bg-sky-400/35 blur-[6px]" />
                  <svg
                    viewBox="0 0 32 40"
                    className="relative w-7 h-8 drop-shadow-[0_6px_12px_rgba(14,165,233,0.45)]"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient
                        id="heroDropletGrad"
                        x1="16"
                        y1="2"
                        x2="16"
                        y2="37"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#bae6fd" />
                        <stop offset="45%" stopColor="#0ea5e9" />
                        <stop offset="100%" stopColor="#164666" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M16 2C16 2 5 15.5 5 24.5C5 31.4036 9.92487 37 16 37C22.0751 37 27 31.4036 27 24.5C27 15.5 16 2 16 2Z"
                      fill="url(#heroDropletGrad)"
                      stroke="#ffffff"
                      strokeWidth="1.6"
                    />
                    {/* Glossy liquid specular highlight */}
                    <path
                      d="M11.4 20.5C10.3 22.8 10.2 25.6 11.4 27.9"
                      stroke="#ffffff"
                      strokeOpacity="0.9"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="19.5" cy="29" r="1.4" fill="#ffffff" fillOpacity="0.55" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 7 Clean Aligned Step Cards */}
            <div className="flex-1 space-y-5 sm:space-y-6">
              {safeSteps.map((step, idx) => {
                const meta = STEP_ENRICHMENTS[idx % STEP_ENRICHMENTS.length];
                const numLabel = String(step.step || idx + 1).padStart(2, "0");
                const isReached = idx <= activeIdx;
                const isCurrent = idx === activeIdx;

                return (
                  <div
                    key={step.step || idx}
                    className={`group relative rounded-2xl p-6 sm:p-7 transition-all duration-500 border ${
                      isCurrent
                        ? "bg-white border-[#38bdf8]/70 shadow-[0_18px_44px_rgba(22,70,102,0.12)] scale-[1.01]"
                        : isReached
                          ? "bg-white/95 border-sky-200/80 shadow-sm"
                          : "bg-white/85 border-slate-200/80 opacity-85"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-block font-sans text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                            isCurrent
                              ? "text-[#0ea5e9]"
                              : isReached
                                ? "text-[#164666]"
                                : "text-slate-400"
                          }`}
                        >
                          STEP {numLabel}
                        </span>
                        {isCurrent && (
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                        )}
                      </div>

                      <h3 className="text-lg sm:text-xl font-heading font-medium text-[#091e2f] tracking-[-0.02em]">
                        {step.title}
                      </h3>

                      <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                        {step.summary || meta.summary}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-3 border-t border-slate-100">
                        {(step.deliverables && step.deliverables.length > 0
                          ? step.deliverables
                          : meta.deliverables
                        ).map((item, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start gap-2 text-xs text-slate-700"
                          >
                            <CheckCircle2
                              className={`w-3.5 h-3.5 shrink-0 mt-0.5 transition-colors ${
                                isReached ? "text-[#0ea5e9]" : "text-slate-400"
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
