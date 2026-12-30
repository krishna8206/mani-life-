"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ShieldCheck } from "lucide-react";

const FRAME_COUNT = 128;

const STAGE_DESCRIPTIONS = [
  "Unbranded matte lavender stock vessels awaiting bespoke formulation & custom branding.",
  "300 mL signature shampoo dispenser rotates seamlessly to reveal crisp rotary logo precision.",
  "Complete 3-color Haircare trio — Ice Blue Hair Mask, Rose Conditioner & Amethyst Shampoo from 500 MOQ.",
];

function getHaircareFramePath(index: number): string {
  const num = String(index + 1).padStart(3, "0");
  return `/frames/hero-haircare/frame_${num}.webp`;
}

interface HaircarePinnedStageProps {
  onOpenQuote: (categoryName?: string) => void;
}

export default function HaircarePinnedStage({
  onOpenQuote,
}: HaircarePinnedStageProps) {
  const [stageIdx, setStageIdx] = useState(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const canvasBoxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(FRAME_COUNT).fill(null)
  );
  const progressRef = useRef(0);
  const lastStageRef = useRef(0);

  const drawFrame = useCallback((normProgress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const frames = framesRef.current;
    const clamped = Math.min(1, Math.max(0, normProgress));
    const targetIdx = Math.min(
      FRAME_COUNT - 1,
      Math.max(0, Math.round(clamped * (FRAME_COUNT - 1)))
    );

    let img = frames[targetIdx];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        const left = frames[targetIdx - offset];
        if (left && left.complete && left.naturalWidth > 0) {
          img = left;
          break;
        }
        const right = frames[targetIdx + offset];
        if (right && right.complete && right.naturalWidth > 0) {
          img = right;
          break;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    if (cw === 0 || ch === 0) return;

    const targetW = Math.round(cw * dpr);
    const targetH = Math.round(ch * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.clearRect(0, 0, cw, ch);

    // Crop cleanly around the 3 vessels (removes excess side padding from 1920x1080)
    const sx = 370;
    const sy = 50;
    const sw = 1210;
    const sh = 1010;

    const cropRatio = sw / sh;
    const boxRatio = cw / ch;
    let drawW = cw;
    let drawH = ch;
    let offsetX = 0;
    let offsetY = 0;

    if (cropRatio > boxRatio) {
      drawW = cw;
      drawH = cw / cropRatio;
      offsetY = (ch - drawH) / 2;
    } else {
      drawH = ch;
      drawW = ch * cropRatio;
      offsetX = (cw - drawW) / 2;
    }

    ctx.drawImage(img, sx, sy, sw, sh, offsetX, offsetY, drawW, drawH);
  }, []);

  // Preload all 128 transparent Haircare frames (keyframes first)
  useEffect(() => {
    let cancelled = false;
    const frames = framesRef.current;

    const loadSingle = (idx: number) => {
      if (cancelled || frames[idx]) return;
      const img = new window.Image();
      img.decoding = "async";
      img.src = getHaircareFramePath(idx);
      img.onload = () => {
        if (cancelled) return;
        frames[idx] = img;
        if (idx === 0) {
          setFirstFrameReady(true);
          drawFrame(progressRef.current);
        } else {
          const curIdx = Math.round(progressRef.current * (FRAME_COUNT - 1));
          if (Math.abs(curIdx - idx) <= 2) {
            drawFrame(progressRef.current);
          }
        }
      };
    };

    loadSingle(0);
    loadSingle(Math.floor(FRAME_COUNT / 2));
    loadSingle(FRAME_COUNT - 1);

    for (let k = 8; k < FRAME_COUNT; k += 8) {
      loadSingle(k);
    }
    for (let i = 1; i < FRAME_COUNT - 1; i++) {
      if (i % 8 !== 0) loadSingle(i);
    }

    return () => {
      cancelled = true;
    };
  }, [drawFrame]);

  // GSAP ScrollTrigger Pin + Smooth 128-Frame Scrub
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: "+=1550",
          pin: true,
          pinSpacing: true,
          scrub: 0.3,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            progressRef.current = p;
            drawFrame(p);

            const nextStage = p < 0.36 ? 0 : p < 0.72 ? 1 : 2;
            if (nextStage !== lastStageRef.current) {
              lastStageRef.current = nextStage;
              setStageIdx(nextStage);
            }
          },
        },
      });

      if (canvasBoxRef.current) {
        tl.fromTo(
          canvasBoxRef.current,
          { scale: 0.96 },
          { scale: 1.03, duration: 0.65, ease: "power2.out" },
          0
        );
      }
    }, sectionRef);

    const handleResize = () => {
      drawFrame(progressRef.current);
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, [drawFrame]);

  return (
    <section
      id="haircare-showcase-stage"
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] lg:h-[100dvh] bg-gradient-to-b from-[#f3f6fb] via-[#f8fafc] to-[#ffffff] border-b border-slate-200/80 overflow-hidden flex items-center py-20 lg:py-0"
    >
      {/* Subtle Amethyst-Ice Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[12%] -translate-y-1/2 w-[620px] h-[520px] rounded-full bg-indigo-100/35 blur-[140px]"
      />

      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT: Editorial Story Copy, Vessel Swatches & CTA */}
          <div className="lg:col-span-5 flex flex-col items-start text-left gap-5 order-2 lg:order-1">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1.5px] bg-[#164666] shrink-0" />
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-[#164666] leading-none">
                Haircare Collection &bull; 3D Spin Reveal
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-heading font-semibold text-[#091e2f] tracking-[-0.028em] leading-[1.12]">
              From Blank Vessels to{" "}
              <span className="text-[#164666]">Iconic Shelf Presence.</span>
            </h2>

            <p className="text-sm sm:text-[15.5px] text-slate-600 leading-relaxed max-w-md min-h-[3.2rem]">
              {STAGE_DESCRIPTIONS[stageIdx]}
            </p>

            {/* Vessel Finish Swatches */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1">
              <span className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#9cc5e8] border border-slate-300" />
                <span>200 mL Hair Mask</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#d89aa5] border border-slate-300" />
                <span>150 mL Conditioner</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8c5bb8] border border-slate-300" />
                <span>300 mL Shampoo</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={() => onOpenQuote("Haircare Private Label Line")}
                className="group btn-pill-spring btn-shimmer-sweep px-7 py-3.5 rounded-full bg-gradient-to-b from-[#1a5880] to-[#0e344e] text-white text-xs sm:text-sm font-medium shadow-lg shadow-[#164666]/25 inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span className="relative z-10">Launch Haircare Line</span>
                <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
              </button>

              <div className="inline-flex items-center gap-2 text-xs text-slate-600 font-medium pl-1 border-l border-slate-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 ml-3" />
                <span>ISO 22716 &amp; WHO-GMP</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Transparent Borderless 128-Frame Scrubbing Stage (Zero White Box Overlap) */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div
              ref={canvasBoxRef}
              className="relative w-full h-[340px] sm:h-[440px] lg:h-[74vh] max-h-[680px] overflow-visible flex items-center justify-center"
            >
              {!firstFrameReady && (
                <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-400 font-mono uppercase tracking-[0.2em]">
                  Loading Haircare 3D transformation...
                </div>
              )}
              <canvas
                ref={canvasRef}
                className="w-full h-full block"
                aria-label="Haircare Trio transparent 3D rotation and custom color transformation"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

