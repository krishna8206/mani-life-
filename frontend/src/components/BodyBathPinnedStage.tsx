"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ShieldCheck } from "lucide-react";

const FRAME_COUNT = 116;

const STAGE_DESCRIPTIONS = [
  "Unbranded frosted slate-blue cleanroom vessels ready for your custom formulation.",
  "Bespoke terracotta, amber & rose finishes with precision screen-printed branding.",
  "Complete 4-SKU Body & Bath collection ready to launch from 500 units MOQ.",
];

function getFramePath(index: number): string {
  const num = String(index + 1).padStart(3, "0");
  return `/frames/body-bath/frame_${num}.webp`;
}

interface BodyBathData {
  heading?: string;
  highlight?: string;
  stageDescriptions?: string[];
  ctaText?: string;
  complianceText?: string;
}

interface BodyBathPinnedStageProps {
  onOpenQuote: (categoryName?: string) => void;
  data?: BodyBathData;
}

export default function BodyBathPinnedStage({
  onOpenQuote,
  data,
}: BodyBathPinnedStageProps) {
  const heading = data?.heading || "From Cleanroom Stock to";
  const highlight = data?.highlight || "Your Signature Line.";
  const descriptions =
    data?.stageDescriptions && data.stageDescriptions.length > 0
      ? data.stageDescriptions
      : STAGE_DESCRIPTIONS;
  const ctaText = data?.ctaText || "Launch Body & Bath Line";
  const complianceText = data?.complianceText || "ISO 22716 & WHO-GMP";
  const [stageIdx, setStageIdx] = useState(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const canvasBoxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bitmapsRef = useRef<(ImageBitmap | null)[]>(
    new Array(FRAME_COUNT).fill(null)
  );
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(FRAME_COUNT).fill(null)
  );
  const lastDrawnIdxRef = useRef<number>(-1);
  const progressRef = useRef(0);
  const lastStageRef = useRef(0);

  const drawFrame = useCallback((normProgress: number, forceRedraw = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const targetIdx = Math.min(
      FRAME_COUNT - 1,
      Math.max(0, Math.round(normProgress * (FRAME_COUNT - 1)))
    );

    const isReady = (idx: number) => {
      if (bitmapsRef.current[idx]) return true;
      const im = framesRef.current[idx];
      return Boolean(im && im.complete && im.naturalWidth > 0);
    };

    let sourceIdx = targetIdx;
    let source: CanvasImageSource | null = bitmapsRef.current[targetIdx] || framesRef.current[targetIdx];

    if (!isReady(targetIdx)) {
      source = null;
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        if (targetIdx - offset >= 0 && isReady(targetIdx - offset)) {
          sourceIdx = targetIdx - offset;
          source = bitmapsRef.current[sourceIdx] || framesRef.current[sourceIdx];
          break;
        }
        if (targetIdx + offset < FRAME_COUNT && isReady(targetIdx + offset)) {
          sourceIdx = targetIdx + offset;
          source = bitmapsRef.current[sourceIdx] || framesRef.current[sourceIdx];
          break;
        }
      }
    }

    if (!source) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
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

    if (!forceRedraw && !resized && lastDrawnIdxRef.current === sourceIdx) {
      return;
    }
    lastDrawnIdxRef.current = sourceIdx;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = forceRedraw ? "medium" : "low";
    ctx.clearRect(0, 0, cw, ch);

    const natW = source instanceof ImageBitmap ? source.width : (source as HTMLImageElement).naturalWidth;
    const natH = source instanceof ImageBitmap ? source.height : (source as HTMLImageElement).naturalHeight;
    if (natW === 0 || natH === 0) return;

    const imgRatio = natW / natH;
    const boxRatio = cw / ch;
    let drawW = cw;
    let drawH = ch;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > boxRatio) {
      drawW = cw;
      drawH = cw / imgRatio;
      offsetY = (ch - drawH) / 2;
    } else {
      drawH = ch;
      drawW = ch * imgRatio;
      offsetX = (cw - drawW) / 2;
    }

    ctx.drawImage(source, offsetX, offsetY, drawW, drawH);
  }, []);

  // Preload & off-thread ImageBitmap decode only once section approaches viewport
  useEffect(() => {
    let cancelled = false;
    let startedPreload = false;
    const frames = framesRef.current;
    const bitmaps = bitmapsRef.current;

    const startPreload = () => {
      if (startedPreload || cancelled) return;
      startedPreload = true;

      const queued = new Set<number>();
      const queue: number[] = [];
      const enqueue = (idx: number) => {
        if (idx >= 0 && idx < FRAME_COUNT && !queued.has(idx)) {
          queued.add(idx);
          queue.push(idx);
        }
      };
      enqueue(0);
      enqueue(Math.floor(FRAME_COUNT / 2));
      enqueue(FRAME_COUNT - 1);
      for (let k = 3; k < FRAME_COUNT; k += 3) enqueue(k);
      for (let i = 1; i < FRAME_COUNT; i++) enqueue(i);

      let cursor = 0;
      const loadNext = () => {
        if (cancelled || cursor >= queue.length) return;
        const idx = queue[cursor++];
        const img = new window.Image();
        img.decoding = "async";
        img.src = getFramePath(idx);
        img.onload = () => {
          if (cancelled) return;
          frames[idx] = img;
          const finishBitmap = (bmp: ImageBitmap | null) => {
            if (cancelled) {
              bmp?.close();
              return;
            }
            if (bmp) bitmaps[idx] = bmp;
            if (idx === 0) {
              setFirstFrameReady(true);
              drawFrame(progressRef.current, true);
            } else {
              const curIdx = Math.round(progressRef.current * (FRAME_COUNT - 1));
              if (Math.abs(curIdx - idx) <= 2) {
                drawFrame(progressRef.current, true);
              }
            }
          };
          if (typeof createImageBitmap === "function") {
            createImageBitmap(img).then(finishBitmap).catch(() => finishBitmap(null));
          } else {
            finishBitmap(null);
          }
          loadNext();
        };
        img.onerror = () => {
          if (!cancelled) loadNext();
        };
      };

      for (let w = 0; w < 5; w++) {
        loadNext();
      }
    };

    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startPreload();
          io.disconnect();
        }
      },
      { rootMargin: "1400px 0px" }
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      for (let i = 0; i < bitmaps.length; i++) {
        bitmaps[i]?.close();
        bitmaps[i] = null;
      }
    };
  }, [drawFrame]);

  // True GSAP ScrollTrigger Pin + 1:1 Scrub synced to Lenis
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: "+=1500",
          pin: true,
          pinSpacing: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            progressRef.current = p;
            drawFrame(p);

            const nextStage = p < 0.32 ? 0 : p < 0.72 ? 1 : 2;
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
          { scale: 1.02, duration: 0.6, ease: "power2.out" },
          0
        );
      }
    }, sectionRef);

    const handleResize = () => {
      drawFrame(progressRef.current, true);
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
      id="body-bath-gsap-stage"
      ref={sectionRef}
      className="relative w-full lg:h-[100dvh] bg-white border-b border-slate-200/80 overflow-hidden flex items-center py-10 sm:py-14 lg:py-0"
    >
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-center">
          {/* LEFT: Large, Borderless, Seamless 16:9 Transformation Stage */}
          <div className="lg:col-span-7">
            <div
              ref={canvasBoxRef}
              className="relative w-full aspect-video overflow-hidden"
            >
              {!firstFrameReady && (
                <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-400 font-medium">
                  Loading Body &amp; Bath transformation...
                </div>
              )}
              <canvas
                ref={canvasRef}
                className="w-full h-full block mix-blend-multiply"
                aria-label="Body and Bath Quartet blank to branded GSAP scroll transformation"
              />
            </div>
          </div>

          {/* RIGHT: Clean Aligned Editorial Copy & CTA */}
          <div className="lg:col-span-5 flex flex-col items-start text-left gap-5">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.45rem] font-heading font-medium text-[#091e2f] tracking-[-0.025em] leading-[1.14]">
              {heading}{" "}
              <span className="text-[#164666]">{highlight}</span>
            </h2>

            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-md min-h-[3rem]">
              {descriptions[stageIdx] || descriptions[0]}
            </p>

            {/* Properly Aligned CTA + ISO Row (No Capsules, No Star Icon) */}
            <div className="flex flex-wrap items-center gap-5 pt-1">
              <button
                type="button"
                onClick={() => onOpenQuote("Body & Bath Quartet Line")}
                className="px-7 py-3.5 rounded-full bg-[#164666] hover:bg-[#10364f] text-white text-xs sm:text-sm font-medium shadow-lg shadow-[#164666]/20 transition-all hover:scale-[1.02] active:scale-[0.99] inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{ctaText}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <div className="inline-flex items-center gap-2 text-xs text-slate-600 font-medium pl-1 border-l border-slate-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 ml-3" />
                <span>{complianceText}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
