"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, ArrowDown, ShieldCheck } from "lucide-react";

// Frames 001..119 go cleanly from blank emerald shampoo vessel -> gold foil stamp -> grouped 4-SKU lineup
const FRAME_COUNT = 119;

function getBotanicalFramePath(index: number): string {
  const num = String(index + 1).padStart(3, "0");
  return `/frames/hero-botanical/frame_${num}.webp`;
}

function getMobileCropRect(progress: number) {
  const t = Math.min(1, Math.max(0, progress / 0.55));
  const sx = Math.round(680 * (1 - t));
  const sw = Math.round(460 + (1280 - 460) * t);
  return { sx, sy: 0, sw, sh: 720 };
}

const SECTION2_DESCRIPTIONS = [
  "Your 300 mL matte-emerald shampoo vessel glides seamlessly forward, locking precision gold-foil silk-screen branding onto the bottle.",
  "Custom botanical formulations expand into your complete 4-SKU signature lineup — Cream Hair Mask, Sage Conditioner, Emerald Shampoo & Amber Hair Serum.",
];

interface HighlightItem {
  id?: string;
  title: string;
  subtitle: string;
  icon?: string;
  link?: string;
}

interface HeroBotanicalDualStageProps {
  heroKicker: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroHighlights: HighlightItem[];
  onOpenQuote: (categoryOrProduct?: string) => void;
}

export default function HeroBotanicalDualStage({
  heroHeadline,
  heroSubheadline,
  heroPrimaryCta,
  heroSecondaryCta,
  heroHighlights,
  onOpenQuote,
}: HeroBotanicalDualStageProps) {
  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [sec2Stage, setSec2Stage] = useState(0);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyCanvasLayerRef = useRef<HTMLDivElement>(null);
  const bottleMoverRef = useRef<HTMLDivElement>(null);
  const desktopCanvasRef = useRef<HTMLCanvasElement>(null);
  const mobileCanvas1Ref = useRef<HTMLCanvasElement>(null);
  const mobileCanvas2Ref = useRef<HTMLCanvasElement>(null);

  // Section 1 refs
  const sec1CopyRef = useRef<HTMLDivElement>(null);
  const sec1BottomBarRef = useRef<HTMLDivElement>(null);
  const scrollPulseRef = useRef<HTMLSpanElement>(null);

  // Section 2 right-column copy ref
  const sec2CopyRef = useRef<HTMLDivElement>(null);

  // Store pre-decoded GPU ImageBitmaps alongside HTMLImageElement fallbacks
  const bitmapsRef = useRef<(ImageBitmap | null)[]>(
    new Array(FRAME_COUNT).fill(null)
  );
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(FRAME_COUNT).fill(null)
  );
  const lastDrawnFrameRef = useRef<WeakMap<HTMLCanvasElement, number>>(new WeakMap());
  const progressRef = useRef(0);
  const lastSec2StageRef = useRef(0);
  const playedEntranceRef = useRef(false);

  const drawToCanvas = useCallback(
    (
      canvas: HTMLCanvasElement | null,
      normProgress: number,
      forceRedraw = false,
      cropRect?: { sx: number; sy: number; sw: number; sh: number }
    ) => {
      if (!canvas) return;
      const clamped = Math.min(1, Math.max(0, normProgress));
      const targetIdx = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.round(clamped * (FRAME_COUNT - 1)))
      );

      // Find best decoded source (prefer GPU ImageBitmap for zero main-thread decode lag)
      let sourceIdx = targetIdx;
      let source: CanvasImageSource | null = bitmapsRef.current[targetIdx] || imagesRef.current[targetIdx];

      const isReady = (idx: number) => {
        if (bitmapsRef.current[idx]) return true;
        const im = imagesRef.current[idx];
        return Boolean(im && im.complete && im.naturalWidth > 0);
      };

      if (!isReady(targetIdx)) {
        source = null;
        for (let offset = 1; offset < FRAME_COUNT; offset++) {
          if (targetIdx - offset >= 0 && isReady(targetIdx - offset)) {
            sourceIdx = targetIdx - offset;
            source = bitmapsRef.current[sourceIdx] || imagesRef.current[sourceIdx];
            break;
          }
          if (targetIdx + offset < FRAME_COUNT && isReady(targetIdx + offset)) {
            sourceIdx = targetIdx + offset;
            source = bitmapsRef.current[sourceIdx] || imagesRef.current[sourceIdx];
            break;
          }
        }
      }

      if (!source) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      if (cw === 0 || ch === 0) return;

      const targetW = Math.round(cw * dpr);
      const targetH = Math.round(ch * dpr);
      const resized = canvas.width !== targetW || canvas.height !== targetH;
      if (resized) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      if (!cropRect && !forceRedraw && !resized && lastDrawnFrameRef.current.get(canvas) === sourceIdx) {
        return;
      }
      lastDrawnFrameRef.current.set(canvas, sourceIdx);

      const ctx = canvas.getContext("2d", { alpha: true });
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "medium";
      ctx.clearRect(0, 0, cw, ch);

      const srcW = source instanceof ImageBitmap ? source.width : (source as HTMLImageElement).naturalWidth;
      const srcH = source instanceof ImageBitmap ? source.height : (source as HTMLImageElement).naturalHeight;
      if (srcW === 0 || srcH === 0) return;

      const sx = cropRect?.sx ?? 0;
      const sy = cropRect?.sy ?? 0;
      const sw = cropRect?.sw ?? srcW;
      const sh = cropRect?.sh ?? srcH;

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

      ctx.drawImage(source, sx, sy, sw, sh, offsetX, offsetY, drawW, drawH);
    },
    []
  );

  // Throttled off-main-thread WebP + ImageBitmap preloader (zero network flood & zero scroll frame decode hitches)
  useEffect(() => {
    let cancelled = false;
    const images = imagesRef.current;
    const bitmaps = bitmapsRef.current;
    const started = new Set<number>();

    // Priority order: keyframes first, then stride-3 sweep, then remaining frames
    const queue: number[] = [];
    const enqueue = (idx: number) => {
      if (idx >= 0 && idx < FRAME_COUNT && !started.has(idx)) {
        started.add(idx);
        queue.push(idx);
      }
    };
    [0, 32, 68, FRAME_COUNT - 1].forEach(enqueue);
    for (let k = 3; k < FRAME_COUNT; k += 3) enqueue(k);
    for (let i = 1; i < FRAME_COUNT; i++) enqueue(i);

    let cursor = 0;
    const MAX_CONCURRENCY = 5;

    const loadNext = () => {
      if (cancelled || cursor >= queue.length) return;
      const idx = queue[cursor++];
      const img = new window.Image();
      img.decoding = "async";
      img.src = getBotanicalFramePath(idx);

      img.onload = () => {
        if (cancelled) return;
        images[idx] = img;

        const finishBitmap = (bmp: ImageBitmap | null) => {
          if (cancelled) {
            bmp?.close();
            return;
          }
          if (bmp) bitmaps[idx] = bmp;

          if (idx === 0) {
            setFirstFrameReady(true);
            drawToCanvas(desktopCanvasRef.current, progressRef.current, true);
            drawToCanvas(mobileCanvas1Ref.current, 0, true, getMobileCropRect(0));
            drawToCanvas(
              mobileCanvas2Ref.current,
              progressRef.current,
              true,
              getMobileCropRect(progressRef.current)
            );
          } else {
            const curIdx = Math.round(progressRef.current * (FRAME_COUNT - 1));
            if (Math.abs(curIdx - idx) <= 2) {
              drawToCanvas(desktopCanvasRef.current, progressRef.current, true);
              drawToCanvas(
                mobileCanvas2Ref.current,
                progressRef.current,
                true,
                getMobileCropRect(progressRef.current)
              );
            }
          }
        };

        if (typeof createImageBitmap === "function") {
          createImageBitmap(img)
            .then(finishBitmap)
            .catch(() => finishBitmap(null));
        } else {
          finishBitmap(null);
        }

        loadNext();
      };

      img.onerror = () => {
        if (!cancelled) loadNext();
      };
    };

    for (let w = 0; w < MAX_CONCURRENCY; w++) {
      loadNext();
    }

    return () => {
      cancelled = true;
      for (let i = 0; i < bitmaps.length; i++) {
        bitmaps[i]?.close();
        bitmaps[i] = null;
      }
    };
  }, [drawToCanvas]);

  // Orchestrate Cross-Section Travel synced 1:1 with Lenis Smooth Scroll (scrub: true removes double-smoothing lag)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const wrapperEl = wrapperRef.current;
    if (!wrapperEl) return;

    const ctx = gsap.context(() => {
      if (!playedEntranceRef.current) {
        playedEntranceRef.current = true;
        if (sec1CopyRef.current) {
          gsap.fromTo(
            sec1CopyRef.current.children,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.07,
              ease: "power3.out",
            }
          );
        }
        if (bottleMoverRef.current) {
          gsap.fromTo(
            bottleMoverRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.9, delay: 0.1, ease: "power3.out" }
          );
        }
      }

      if (scrollPulseRef.current) {
        gsap.fromTo(
          scrollPulseRef.current,
          { yPercent: -100 },
          { yPercent: 220, duration: 1.5, repeat: -1, ease: "power2.inOut" }
        );
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const getStartRightPos = () => (wrapperEl.clientWidth || 1440) * 0.07;
        const getEndLeftPos = () => -((wrapperEl.clientWidth || 1440) * 0.215);

        if (bottleMoverRef.current) {
          gsap.set(bottleMoverRef.current, {
            x: getStartRightPos,
            y: 0,
            scale: 1,
          });
        }
        if (sec2CopyRef.current) {
          gsap.set(sec2CopyRef.current, { opacity: 0, y: 32 });
        }

        const masterTl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperEl,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              // Complete full 4-bottle expansion cleanly at 62% scroll so Section 2 showcases all 4 vessels across its entire dwell
              const frameProg = Math.min(1, Math.max(0, p / 0.62));
              progressRef.current = frameProg;
              drawToCanvas(desktopCanvasRef.current, frameProg);

              const nextStage = frameProg < 0.68 ? 0 : 1;
              if (nextStage !== lastSec2StageRef.current) {
                lastSec2StageRef.current = nextStage;
                setSec2Stage(nextStage);
              }
            },
          },
        });

        if (sec1BottomBarRef.current) {
          masterTl.to(
            sec1BottomBarRef.current,
            { opacity: 0, y: 28, duration: 0.14, ease: "power2.out" },
            0
          );
        }

        if (bottleMoverRef.current) {
          masterTl
            .to(
              bottleMoverRef.current,
              { x: 0, y: 18, scale: 1.03, duration: 0.22, ease: "power2.inOut" },
              0.04
            )
            .to(
              bottleMoverRef.current,
              { x: getEndLeftPos, y: -14, scale: 0.98, duration: 0.28, ease: "power2.out" },
              0.26
            );
        }

        if (sec2CopyRef.current) {
          masterTl.to(
            sec2CopyRef.current,
            { opacity: 1, y: 0, duration: 0.22, ease: "power3.out" },
            0.34
          );
        }
      });

      // Mobile (< 1024px): in-flow canvases with zero text/bottle overlap
      mm.add("(max-width: 1023px)", () => {
        if (sec2CopyRef.current) {
          gsap.set(sec2CopyRef.current, { opacity: 1, y: 0 });
        }

        drawToCanvas(mobileCanvas1Ref.current, 0, true, getMobileCropRect(0));
        drawToCanvas(
          mobileCanvas2Ref.current,
          progressRef.current,
          true,
          getMobileCropRect(progressRef.current)
        );

        if (mobileCanvas2Ref.current) {
          ScrollTrigger.create({
            trigger: "#botanical-collection-stage",
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const frameProg = Math.min(1, Math.max(0, self.progress / 0.82));
              progressRef.current = frameProg;
              drawToCanvas(
                mobileCanvas2Ref.current,
                frameProg,
                true,
                getMobileCropRect(frameProg)
              );

              const nextStage = frameProg < 0.68 ? 0 : 1;
              if (nextStage !== lastSec2StageRef.current) {
                lastSec2StageRef.current = nextStage;
                setSec2Stage(nextStage);
              }
            },
          });
        }
      });
    }, wrapperRef);

    const handleResize = () => {
      drawToCanvas(desktopCanvasRef.current, progressRef.current, true);
      drawToCanvas(mobileCanvas1Ref.current, 0, true, getMobileCropRect(0));
      drawToCanvas(
        mobileCanvas2Ref.current,
        progressRef.current,
        true,
        getMobileCropRect(progressRef.current)
      );
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      playedEntranceRef.current = false;
      ctx.revert();
    };
  }, [drawToCanvas]);

  return (
    <div ref={wrapperRef} className="relative w-full overflow-clip">
      {/* ==================================================================== */}
      {/* DESKTOP PERSISTENT BOTTLE TRAVEL STAGE (Section 1 Right -> Section 2 Left) */}
      {/* ==================================================================== */}
      <div
        ref={stickyCanvasLayerRef}
        className="hidden lg:flex sticky top-0 h-[100dvh] w-full items-center justify-center pointer-events-none z-30 -mb-[100dvh] pt-10"
      >
        <div
          ref={bottleMoverRef}
          className="relative w-[56vw] max-w-[780px] h-[64vh] max-h-[620px] will-change-transform flex items-center justify-center"
        >
          {!firstFrameReady && (
            <div className="absolute right-[12%] flex items-center justify-center text-xs font-mono uppercase tracking-[0.2em] text-slate-400">
              Loading Formulation Studio...
            </div>
          )}
          <canvas
            ref={desktopCanvasRef}
            className="w-full h-full block"
            aria-label="Mani Lifestyle botanical haircare bottle branding and 4-SKU lineup showcase"
          />
        </div>
      </div>

      {/* ==================================================================== */}
      {/* SECTION 1: REBUILT EDITORIAL OPENING HERO (Blank Green Vessel Right) */}
      {/* ==================================================================== */}
      <section
        id="home-hero"
        className="relative w-full min-h-[100dvh] lg:h-[100dvh] bg-gradient-to-b from-[#fafbfe] via-[#ffffff] to-[#f1f5fb] pt-20 sm:pt-24 lg:pt-18 flex flex-col justify-between overflow-x-clip"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-1/2 lg:right-[8%] translate-x-1/2 lg:translate-x-0 -translate-y-1/2 w-[320px] h-[280px] lg:w-[580px] lg:h-[520px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(22, 70, 102, 0.08) 0%, rgba(147, 197, 253, 0.14) 45%, transparent 72%)",
          }}
        />

        <div className="relative z-30 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 w-full flex-1 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8 py-5 sm:py-8 lg:py-0">
          {/* LEFT: Clean Rebuilt Architectural Hero Copy */}
          <div
            ref={sec1CopyRef}
            className="w-full lg:w-[49%] max-w-[600px] flex flex-col items-start text-left"
          >
            <h1 className="text-[1.85rem] sm:text-[2.35rem] lg:text-[2.35rem] xl:text-[2.85rem] 2xl:text-[3.05rem] font-heading font-semibold text-[#081d2d] leading-[1.14] tracking-[-0.024em] text-balance">
              {heroHeadline}
            </h1>

            <p className="mt-4 text-[14px] sm:text-[15px] text-slate-600 leading-[1.68] max-w-[520px] font-normal">
              {heroSubheadline}
            </p>

            {/* Primary & Secondary Pill CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-6 sm:pt-7 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onOpenQuote("Custom Haircare Private Label")}
                className="group btn-pill-spring btn-shimmer-sweep relative px-7 py-3.5 rounded-full bg-gradient-to-b from-[#1a5880] to-[#0e344e] text-white font-medium text-xs sm:text-[13.5px] tracking-[0.02em] flex items-center justify-center gap-2.5 border border-[#2a73a1]/50 shadow-[0_12px_28px_-8px_rgba(14,52,78,0.42),inset_0_1px_1px_rgba(255,255,255,0.32)] cursor-pointer whitespace-nowrap"
              >
                <span className="relative z-10">{heroPrimaryCta}</span>
                <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
              </button>

              <Link
                href="/services"
                className="group btn-pill-spring relative px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#091e2f] hover:text-[#164666] font-medium text-xs sm:text-[13.5px] tracking-[0.02em] border border-slate-300/85 hover:border-[#164666]/45 shadow-xs flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>{heroSecondaryCta}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#164666]/75 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Mobile Section 1 In-Flow Bottle (Zero Text Overlap) */}
          <div className="lg:hidden w-full h-[220px] sm:h-[290px] flex items-center justify-center shrink-0">
            <canvas
              ref={mobileCanvas1Ref}
              className="w-full h-full block"
              aria-label="Unbranded emerald matte shampoo vessel"
            />
          </div>
        </div>

        {/* Bottom Architectural Spec Strip (Zero backdrop-blur overhead) */}
        <div
          ref={sec1BottomBarRef}
          className="relative z-20 w-full border-t border-slate-200/75 bg-white/94 will-change-transform"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-16 flex flex-col lg:flex-row lg:items-stretch justify-between">
            <div className="grid grid-cols-2 sm:grid-cols-4 flex-1 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
              {heroHighlights.map((hl, idx) => (
                <Link
                  key={hl.id || idx}
                  href={hl.link || "/services"}
                  className="group py-2.5 sm:py-3 px-2.5 sm:px-5 lg:first:pl-0 flex items-center justify-between gap-2 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[9.5px] font-mono font-semibold text-[#164666]/65">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="text-xs sm:text-[13px] font-semibold text-[#081d2d] group-hover:text-[#164666] leading-tight">
                        {hl.title}
                      </div>
                      <div className="text-[10.5px] text-slate-500 leading-tight mt-0.5">
                        {hl.subtitle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="hidden sm:block w-3.5 h-3.5 text-[#164666]/45 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                document
                  .getElementById("botanical-collection-stage")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hidden lg:flex items-center gap-3 pl-8 border-l border-slate-200/80 text-[10px] font-mono uppercase tracking-[0.22em] text-[#164666] hover:text-[#081d2d] transition-colors cursor-pointer shrink-0"
            >
              <span>Scroll to Unpack Line</span>
              <span className="relative w-[1.5px] h-5 bg-[#164666]/20 overflow-hidden block">
                <span
                  ref={scrollPulseRef}
                  className="absolute inset-x-0 top-0 h-2.5 bg-[#164666]"
                />
              </span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* SECTION 2: 4-SKU GROUPED LINEUP LEFT + LUXURY EDITORIAL COPY RIGHT   */}
      {/* ==================================================================== */}
      <section
        id="botanical-collection-stage"
        className="relative w-full h-[125dvh] lg:h-[185dvh] bg-gradient-to-b from-[#f1f5fb] via-[#f6f9fd] to-[#ffffff] border-b border-slate-200/80 z-10"
      >
          <div className="sticky top-0 w-full min-h-[100dvh] lg:h-[100dvh] flex items-start lg:items-center pt-20 pb-8 sm:py-16 lg:py-0 overflow-hidden bg-gradient-to-b from-[#f1f5fb] via-[#f6f9fd] to-[#ffffff]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 lg:left-[12%] -translate-x-1/2 lg:translate-x-0 -translate-y-1/2 w-[320px] h-[280px] lg:w-[580px] lg:h-[480px] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(22, 70, 102, 0.06) 0%, rgba(147, 197, 253, 0.14) 48%, transparent 72%)",
              }}
            />

            <div className="relative z-30 max-w-[1440px] w-full mx-auto px-5 sm:px-10 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-8">
              {/* Mobile Section 2 In-Flow Scrubbed Canvas (Zero Text Overlap) */}
              <div className="lg:hidden w-full h-[200px] sm:h-[270px] flex items-center justify-center shrink-0">
                <canvas
                  ref={mobileCanvas2Ref}
                  className="w-full h-full block"
                  aria-label="Complete 4-SKU botanical haircare collection reveal"
                />
              </div>

              {/* RIGHT COLUMN IN SECTION 2 */}
              <div
                ref={sec2CopyRef}
                className="w-full lg:w-[44%] max-w-[540px] lg:ml-auto flex flex-col items-start text-left gap-3.5 sm:gap-5 will-change-transform"
              >
                <div className="inline-flex items-center gap-3">
                  <span className="w-8 h-[1.5px] bg-[#164666] shrink-0" />
                  <span className="text-[10.5px] sm:text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-[#164666] leading-none">
                    Haircare Collection &bull; Open Lineup
                  </span>
                </div>

                <h2 className="text-[1.55rem] sm:text-3xl lg:text-[2.25rem] xl:text-[2.6rem] font-heading font-semibold text-[#081d2d] tracking-[-0.026em] leading-[1.14] text-balance">
                  Blank Vessels Transformed Into{" "}
                  <span className="text-[#164666]">Your Signature Line.</span>
                </h2>

                <p className="text-[13.5px] sm:text-[15.5px] text-slate-600 leading-relaxed max-w-md min-h-[3rem] sm:min-h-[3.4rem]">
                  {SECTION2_DESCRIPTIONS[sec2Stage]}
                </p>

                {/* Vessel Custom Colorway Swatches */}
                <div className="flex flex-wrap items-center gap-x-3.5 sm:gap-x-4 gap-y-1.5 text-[11px] sm:text-xs text-slate-600 pt-0.5">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#dfd3c0] border border-slate-300" />
                    <span>200 mL Hair Mask</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#92a380] border border-slate-300" />
                    <span>150 mL Conditioner</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1e4635] border border-slate-300" />
                    <span>300 mL Shampoo</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#9e5210] border border-slate-300" />
                    <span>50 mL Hair Serum</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenQuote("Botanical 4-SKU Haircare Collection")}
                    className="group btn-pill-spring btn-shimmer-sweep px-7 py-3.5 rounded-full bg-gradient-to-b from-[#1a5880] to-[#0e344e] text-white text-xs sm:text-sm font-medium border border-[#2a73a1]/50 shadow-lg shadow-[#164666]/25 inline-flex items-center gap-2.5 cursor-pointer"
                  >
                    <span className="relative z-10">Launch Haircare Line</span>
                    <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
                  </button>

                  <div className="inline-flex items-center gap-2 text-xs text-slate-600 font-medium pl-1 border-l border-slate-300/80">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 ml-3" />
                    <span>ISO 22716 &amp; WHO-GMP</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
      </section>
    </div>
  );
}
