"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, ArrowDown, ShieldCheck } from "lucide-react";

const FRAME_COUNT = 128;

function getHaircareFramePath(index: number): string {
  const num = String(index + 1).padStart(3, "0");
  return `/frames/hero-haircare/frame_${num}.webp`;
}

const SECTION2_DESCRIPTIONS = [
  "Your 300 mL matte-pearl shampoo vessel rotates seamlessly in 3D, locking rotary silk-screen logo placement.",
  "Custom pigment finishes expand open into your complete 3-SKU signature lineup — Ice Blue Hair Mask, Rose Conditioner & Amethyst Shampoo.",
];

interface HighlightItem {
  id?: string;
  title: string;
  subtitle: string;
  icon?: string;
  link?: string;
}

interface HaircareDualStageProps {
  heroKicker: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroHighlights: HighlightItem[];
  onOpenQuote: (categoryOrProduct?: string) => void;
}

export default function HaircareDualStage({
  heroKicker,
  heroHeadline,
  heroSubheadline,
  heroPrimaryCta,
  heroSecondaryCta,
  heroHighlights,
  onOpenQuote,
}: HaircareDualStageProps) {
  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [sec2Stage, setSec2Stage] = useState(0);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyCanvasLayerRef = useRef<HTMLDivElement>(null);
  const bottleMoverRef = useRef<HTMLDivElement>(null);
  const desktopCanvasRef = useRef<HTMLCanvasElement>(null);

  // Mobile fallback canvases
  const mobileCanvas1Ref = useRef<HTMLCanvasElement>(null);
  const mobileCanvas2Ref = useRef<HTMLCanvasElement>(null);

  // Section 1 entrance refs
  const sec1CopyRef = useRef<HTMLDivElement>(null);
  const sec1BottomBarRef = useRef<HTMLDivElement>(null);
  const scrollPulseRef = useRef<HTMLSpanElement>(null);

  // Section 2 animated reveal refs
  const sec2CopyRef = useRef<HTMLDivElement>(null);

  const framesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(FRAME_COUNT).fill(null)
  );
  const progressRef = useRef(0);
  const lastSec2StageRef = useRef(0);
  const playedEntranceRef = useRef(false);

  const drawToCanvas = useCallback(
    (canvas: HTMLCanvasElement | null, normProgress: number) => {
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
    },
    []
  );

  // Preload 128 transparent Haircare frames cleanly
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
          drawToCanvas(desktopCanvasRef.current, progressRef.current);
          drawToCanvas(mobileCanvas1Ref.current, 0);
          drawToCanvas(mobileCanvas2Ref.current, 1);
        } else if (idx === FRAME_COUNT - 1) {
          drawToCanvas(mobileCanvas2Ref.current, 1);
        } else {
          const curIdx = Math.round(progressRef.current * (FRAME_COUNT - 1));
          if (Math.abs(curIdx - idx) <= 2) {
            drawToCanvas(desktopCanvasRef.current, progressRef.current);
          }
        }
      };
    };

    loadSingle(0);
    loadSingle(64);
    loadSingle(FRAME_COUNT - 1);

    for (let k = 6; k < FRAME_COUNT; k += 6) {
      loadSingle(k);
    }
    for (let i = 1; i < FRAME_COUNT - 1; i++) {
      if (i % 6 !== 0) loadSingle(i);
    }

    return () => {
      cancelled = true;
    };
  }, [drawToCanvas]);

  // Orchestrate Cross-Section Bottle Travel (Section 1 Blank Right -> Spin Down -> Section 2 Open Left)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const wrapperEl = wrapperRef.current;
    if (!wrapperEl) return;

    const ctx = gsap.context(() => {
      // Section 1 initial load stagger
      if (!playedEntranceRef.current) {
        playedEntranceRef.current = true;
        if (sec1CopyRef.current) {
          gsap.fromTo(
            sec1CopyRef.current.children,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.08,
              ease: "power3.out",
            }
          );
        }
        if (bottleMoverRef.current) {
          gsap.fromTo(
            bottleMoverRef.current,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.95, delay: 0.15, ease: "power3.out" }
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
        const getRightPos = () => (wrapperEl.clientWidth || 1440) * 0.21;
        const getLeftPos = () => -((wrapperEl.clientWidth || 1440) * 0.21);

        // Start cleanly positioned on the Right side of Section 1
        if (bottleMoverRef.current) {
          gsap.set(bottleMoverRef.current, {
            x: getRightPos,
            y: 0,
            scale: 1,
          });
        }
        if (sec2CopyRef.current) {
          gsap.set(sec2CopyRef.current, { opacity: 0, y: 36 });
        }

        const masterTl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapperEl,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              // Complete full 128-frame opening by 84% scroll so users enjoy clean dwell on the 3-color trio
              const frameProg = Math.min(1, Math.max(0, p / 0.84));
              progressRef.current = frameProg;
              drawToCanvas(desktopCanvasRef.current, frameProg);

              const nextStage = frameProg < 0.65 ? 0 : 1;
              if (nextStage !== lastSec2StageRef.current) {
                lastSec2StageRef.current = nextStage;
                setSec2Stage(nextStage);
              }
            },
          },
        });

        // Smoothly tuck Section 1 bottom spec bar down & out immediately so it never intersects the traveling bottle
        if (sec1BottomBarRef.current) {
          masterTl.to(
            sec1BottomBarRef.current,
            {
              opacity: 0,
              y: 28,
              duration: 0.14,
              ease: "power2.out",
            },
            0
          );
        }

        // 0.00 -> 0.50: As Section 1 scrolls upward and Section 2 enters,
        // the Shampoo bottle spins into center focus and travels diagonally down into Section 2's Left stage!
        if (bottleMoverRef.current) {
          masterTl
            .to(
              bottleMoverRef.current,
              {
                x: 0,
                y: 26,
                scale: 1.06,
                duration: 0.25,
                ease: "power2.inOut",
              },
              0.04
            )
            .to(
              bottleMoverRef.current,
              {
                x: getLeftPos,
                y: -24,
                scale: 0.96,
                duration: 0.27,
                ease: "power2.out",
              },
              0.29
            );
        }

        // Section 2 Editorial Copy glides cleanly onto Right side as the Shampoo lands in Section 2
        if (sec2CopyRef.current) {
          masterTl.to(
            sec2CopyRef.current,
            {
              opacity: 1,
              y: 0,
              duration: 0.24,
              ease: "power3.out",
            },
            0.34
          );
        }
      });

      // Mobile (< 1024px) scrub on Section 2 canvas
      mm.add("(max-width: 1023px)", () => {
        if (mobileCanvas2Ref.current) {
          ScrollTrigger.create({
            trigger: "#haircare-showcase-stage",
            start: "top 80%",
            end: "bottom 30%",
            scrub: 0.25,
            onUpdate: (self) => {
              const p = 0.35 + self.progress * 0.65;
              progressRef.current = p;
              drawToCanvas(mobileCanvas2Ref.current, p);
              setSec2Stage(self.progress > 0.45 ? 1 : 0);
            },
          });
        }
      });
    }, wrapperRef);

    const handleResize = () => {
      drawToCanvas(desktopCanvasRef.current, progressRef.current);
      drawToCanvas(mobileCanvas1Ref.current, 0);
      drawToCanvas(mobileCanvas2Ref.current, 1);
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
      {/* DESKTOP PERSISTENT BOTTLE TRAVEL STAGE (Section 1 Right -> Spin -> Section 2 Left) */}
      {/* ==================================================================== */}
      <div
        ref={stickyCanvasLayerRef}
        className="hidden lg:flex sticky top-0 h-[100dvh] w-full items-center justify-center pointer-events-none z-30 -mb-[100dvh] pt-10"
      >
        <div
          ref={bottleMoverRef}
          className="relative w-[52vw] max-w-[740px] h-[64vh] max-h-[620px] will-change-transform flex items-center justify-center"
        >
          {!firstFrameReady && (
            <div className="absolute inset-0 flex items-center justify-center text-xs font-mono uppercase tracking-[0.2em] text-slate-400">
              Loading Studio Vessels...
            </div>
          )}
          <canvas
            ref={desktopCanvasRef}
            className="w-full h-full block"
            aria-label="Mani Lifestyle 3D haircare vessel spin and color expansion across sections"
          />
        </div>
      </div>

      {/* ==================================================================== */}
      {/* SECTION 1: OPENING LUXURY HERO (Blank Lavender Trio on Right)        */}
      {/* ==================================================================== */}
      <section
        id="home-hero"
        className="relative w-full min-h-[100dvh] lg:h-[100dvh] bg-gradient-to-b from-[#fafbfe] via-[#ffffff] to-[#f1f5fb] pt-16 sm:pt-18 flex flex-col justify-between overflow-x-clip"
      >
        {/* Subtle Soft Studio Backlight on Right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-[8%] -translate-y-1/2 w-[560px] h-[520px] rounded-full bg-purple-100/30 blur-[130px]"
        />

        <div className="relative z-30 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 w-full flex-1 flex flex-col lg:flex-row items-center justify-between gap-8 py-8 lg:py-0">
          {/* LEFT: Opening Hero Editorial Copy */}
          <div
            ref={sec1CopyRef}
            className="w-full lg:w-[48%] max-w-[600px] flex flex-col items-start text-left"
          >
            <div className="inline-flex items-center gap-3 mb-3.5">
              <span className="w-8 h-[1px] bg-[#164666]/70 shrink-0" />
              <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.22em] font-semibold text-[#164666]">
                {heroKicker}
              </span>
            </div>

            <h1 className="text-[1.85rem] sm:text-[2.35rem] lg:text-[2.35rem] xl:text-[2.85rem] 2xl:text-[3.05rem] font-heading font-semibold text-[#081d2d] leading-[1.14] tracking-[-0.024em] text-balance">
              {heroHeadline}
            </h1>

            <p className="mt-4 text-[14px] sm:text-[15px] text-slate-600 leading-[1.68] max-w-[520px] font-normal">
              {heroSubheadline}
            </p>

            {/* Clean Refined Pill CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-6 sm:pt-7 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onOpenQuote("Haircare Private Label Line")}
                className="group btn-pill-spring btn-shimmer-sweep relative px-7 py-3.5 rounded-full bg-gradient-to-b from-[#1a5880] to-[#0e344e] text-white font-medium text-xs sm:text-[13.5px] tracking-[0.02em] flex items-center justify-center gap-2.5 border border-[#2a73a1]/50 shadow-[0_12px_28px_-8px_rgba(14,52,78,0.42),inset_0_1px_1px_rgba(255,255,255,0.32)] cursor-pointer whitespace-nowrap"
              >
                <span className="relative z-10">{heroPrimaryCta}</span>
                <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
              </button>

              <Link
                href="/services"
                className="group btn-pill-spring relative px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#091e2f] hover:text-[#164666] font-medium text-xs sm:text-[13.5px] tracking-[0.02em] border border-slate-300/80 hover:border-[#164666]/45 shadow-xs flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>{heroSecondaryCta}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#164666]/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Mobile Section 1 Static Blank Vessels */}
          <div className="lg:hidden w-full h-[320px] sm:h-[380px] flex items-center justify-center">
            <canvas
              ref={mobileCanvas1Ref}
              className="w-full h-full block"
              aria-label="Mani Lifestyle unbranded lavender cosmetic vessels"
            />
          </div>
        </div>

        {/* Clean Bottom Architectural Spec Strip (Fades cleanly out as bottle begins spinning down) */}
        <div
          ref={sec1BottomBarRef}
          className="relative z-20 w-full border-t border-slate-200/75 bg-white/75 backdrop-blur-md will-change-transform"
        >
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col lg:flex-row lg:items-stretch justify-between">
            <div className="grid grid-cols-2 sm:grid-cols-4 flex-1 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
              {heroHighlights.map((hl, idx) => (
                <Link
                  key={hl.id || idx}
                  href={hl.link || "/services"}
                  className="group py-3 px-3 sm:px-5 first:pl-0 flex items-center justify-between gap-2 hover:bg-slate-50/70 transition-colors"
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
                  .getElementById("haircare-showcase-stage")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hidden lg:flex items-center gap-3 pl-8 border-l border-slate-200/80 text-[10px] font-mono uppercase tracking-[0.22em] text-[#164666] hover:text-[#081d2d] transition-colors cursor-pointer shrink-0"
            >
              <span>Scroll to Transform</span>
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
      {/* SECTION 2: SHAMPOO LANDS & OPENS INTO 3-COLOR BRANDED HAIRCARE TRIO  */}
      {/* ==================================================================== */}
      <section
        id="haircare-showcase-stage"
        className="relative w-full min-h-[100dvh] lg:h-[180dvh] bg-gradient-to-b from-[#f1f5fb] via-[#f6f9fd] to-[#ffffff] border-b border-slate-200/80 z-10"
      >
        <div className="relative lg:sticky lg:top-0 w-full min-h-[100dvh] lg:h-[100dvh] flex items-center py-16 lg:py-0 overflow-hidden bg-gradient-to-b from-[#f1f5fb] via-[#f6f9fd] to-[#ffffff]">
          {/* Soft Lavender-Blue Studio Accent Glow on Left */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-[12%] -translate-y-1/2 w-[580px] h-[480px] rounded-full bg-indigo-100/40 blur-[130px]"
          />

          <div className="relative z-30 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Mobile Section 2 Scrubbing Canvas */}
            <div className="lg:hidden w-full h-[320px] sm:h-[380px] flex items-center justify-center">
              <canvas
                ref={mobileCanvas2Ref}
                className="w-full h-full block"
                aria-label="Mani Lifestyle 3-color branded haircare collection reveal"
              />
            </div>

            {/* RIGHT COLUMN IN SECTION 2: Editorial Reveal as Bottle Lands & Opens */}
            <div
              ref={sec2CopyRef}
              className="w-full lg:w-[46%] max-w-[580px] lg:ml-auto flex flex-col items-start text-left gap-4 will-change-transform"
            >
              <div className="inline-flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-[#164666] shrink-0" />
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-[#164666] leading-none">
                  Haircare Collection &bull; Open Lineup
                </span>
              </div>

              <h2 className="text-[1.75rem] sm:text-3xl lg:text-[2.15rem] xl:text-[2.45rem] font-heading font-semibold text-[#081d2d] tracking-[-0.024em] leading-[1.16] text-balance">
                Blank Vessels Transformed Into{" "}
                <span className="text-[#164666]">Your Signature Trio.</span>
              </h2>

              <p className="text-sm sm:text-[15.5px] text-slate-600 leading-relaxed max-w-md min-h-[3.4rem]">
                {SECTION2_DESCRIPTIONS[sec2Stage]}
              </p>

              {/* Vessel Custom Colorway Swatches */}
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

