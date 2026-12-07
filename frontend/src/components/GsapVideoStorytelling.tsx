"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { PRELOADER_DONE_EVENT, setIntroCompleted } from "@/lib/introState";

const TOTAL_FRAMES = 280;

function getFrameUrl(index: number) {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index + 1))).padStart(4, "0");
  return `/frames/mani/frame_${num}.webp`;
}

interface SingleProductBeat {
  id: string;
  start: number;
  end: number;
  leftTag: string;
  leftTitle: string;
  leftSub: string;
  rightTag: string;
  rightTitle: string;
  rightSub: string;
}

const PRODUCT_BEATS: SingleProductBeat[] = [
  {
    id: "jar",
    start: 0.53,
    end: 0.7,
    leftTag: "01 • PRIVATE LABEL COSMETICS",
    leftTitle: "Built for Indian Brands",
    leftSub: "Ready-to-launch skincare & haircare crafted for Indian skin & climate",
    rightTag: "AHMEDABAD • 500 MOQ",
    rightTitle: "Startup & Salon Ready",
    rightSub: "Low 500-unit batches with bespoke jars, labels & pan-India dispatch",
  },
  {
    id: "tube",
    start: 0.72,
    end: 0.86,
    leftTag: "02 • MANUFACTURING PARTNER",
    leftTitle: "Contract Manufacturing",
    leftSub: "Cleanroom production in our Ahmedabad ISO 22716 & WHO-GMP plant",
    rightTag: "FDCA LIC: GC/2040",
    rightTitle: "Precision Quality Control",
    rightSub: "Automated tube filling, batch coding & tropical-stability testing",
  },
  {
    id: "serum",
    start: 0.88,
    end: 1.0,
    leftTag: "03 • CUSTOM FORMULATIONS",
    leftTitle: "In-House Indian R&D",
    leftSub: "Bespoke actives, botanical-clinical blends & signature textures",
    rightTag: "BENCH TO BOTTLE",
    rightTitle: "Exclusive Brand IP",
    rightSub: "Custom stability trials, full COA & FDCA-compliant documentation",
  },
];

export default function GsapVideoStorytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pearlRefs = useRef<(HTMLDivElement | null)[]>([]);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  );
  const currentFrameFloatRef = useRef(-1);
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const [preloaderReady, setPreloaderReady] = useState(false);

  // Wait for InitialPreloader doors to finish opening before showing Frame-0 scroll cue
  useEffect(() => {
    const onDone = () => setPreloaderReady(true);
    window.addEventListener(PRELOADER_DONE_EVENT, onDone);
    const fallback = setTimeout(() => setPreloaderReady(true), 1800);
    return () => {
      window.removeEventListener(PRELOADER_DONE_EVENT, onDone);
      clearTimeout(fallback);
    };
  }, []);

  const getNearestLoaded = (idx: number): HTMLImageElement | null => {
    const exact = imagesRef.current[idx];
    if (exact && exact.complete && exact.naturalWidth > 0) return exact;
    for (let offset = 1; offset < 45; offset++) {
      const prev = imagesRef.current[idx - offset];
      if (prev && prev.complete && prev.naturalWidth > 0) return prev;
      const next = imagesRef.current[idx + offset];
      if (next && next.complete && next.naturalWidth > 0) return next;
    }
    return null;
  };

  const drawImageToCanvas = (
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    cw: number,
    ch: number,
    alpha: number,
    frameFloat: number
  ): { useContain: boolean; drawH: number; offsetY: number } => {
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = cw / ch;
    const useContain = canvasRatio < 1.15;

    let drawW = cw;
    let drawH = ch;
    let offsetX = 0;
    let offsetY = 0;

    if (useContain) {
      // Mobile-only adaptive zoom: 1.10x on wide Trio frames -> 1.52x on centered Single Products
      const singleT = Math.min(1, Math.max(0, (frameFloat - 135) / 22));
      const mobileZoom = 1.1 + singleT * 0.42;

      if (canvasRatio > imgRatio) {
        drawH = ch * mobileZoom;
        drawW = drawH * imgRatio;
      } else {
        drawW = cw * mobileZoom;
        drawH = drawW / imgRatio;
      }
      offsetX = (cw - drawW) / 2;
      offsetY = (ch - drawH) / 2;
    } else {
      if (canvasRatio > imgRatio) {
        drawW = cw;
        drawH = cw / imgRatio;
        offsetY = (ch - drawH) / 2;
      } else {
        drawH = ch;
        drawW = ch * imgRatio;
        offsetX = (cw - drawW) / 2;
      }
    }

    ctx.globalAlpha = alpha;
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    return { useContain, drawH, offsetY };
  };

  const drawFrame = useCallback((frameFloat: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const clamped = Math.min(TOTAL_FRAMES - 1, Math.max(0, frameFloat));
    const baseIdx = Math.floor(clamped);
    const nextIdx = Math.min(TOTAL_FRAMES - 1, baseIdx + 1);
    const blend = clamped - baseIdx;

    const baseImg = getNearestLoaded(baseIdx);
    if (!baseImg) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const bgColor = baseIdx >= Math.floor(TOTAL_FRAMES * 0.45) ? "#ffffff" : "#f4f5f7";
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, cw, ch);

    // Match studio marble/white backdrop cleanly
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, cw, ch);

    const metrics = drawImageToCanvas(ctx, baseImg, cw, ch, 1, clamped);

    // Sub-frame crossfade blending during smooth glides; single crisp frame on fast flicks
    const isFastScroll = Math.abs(targetProgressRef.current - smoothProgressRef.current) > 0.04;
    if (!isFastScroll && nextIdx !== baseIdx && blend > 0.04) {
      const nextImg = imagesRef.current[nextIdx];
      if (nextImg && nextImg.complete && nextImg.naturalWidth > 0 && nextImg !== baseImg) {
        drawImageToCanvas(ctx, nextImg, cw, ch, blend, clamped);
      }
    }

    ctx.globalAlpha = 1;

    // Mobile-only top & bottom studio feathering so 16:9 edges melt invisibly into portrait screen
    if (metrics.useContain && metrics.drawH > 0) {
      const featherSize = Math.max(28, metrics.drawH * 0.16);
      const topStart = Math.max(0, metrics.offsetY - 2);
      const topGrad = ctx.createLinearGradient(0, topStart, 0, topStart + featherSize);
      topGrad.addColorStop(0, bgColor);
      topGrad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, topStart, cw, featherSize);

      const botEnd = Math.min(ch, metrics.offsetY + metrics.drawH + 2);
      const botGrad = ctx.createLinearGradient(0, botEnd - featherSize, 0, botEnd);
      botGrad.addColorStop(0, "rgba(255,255,255,0)");
      botGrad.addColorStop(1, bgColor);
      ctx.fillStyle = botGrad;
      ctx.fillRect(0, botEnd - featherSize, cw, featherSize);
    }
  }, []);

  // Priority interleaved preloader with img.decode() so scroll never stalls on WebP decode
  useEffect(() => {
    let isCancelled = false;

    const loadFrame = (idx: number) =>
      new Promise<void>((resolve) => {
        if (isCancelled || imagesRef.current[idx]) {
          resolve();
          return;
        }
        const img = new window.Image();
        img.decoding = "async";
        img.src = getFrameUrl(idx);
        img.onload = async () => {
          try {
            if (typeof img.decode === "function") {
              await img.decode();
            }
          } catch {
            // Ignore decode errors on cancelled/broken frames
          }
          if (isCancelled) {
            resolve();
            return;
          }
          imagesRef.current[idx] = img;
          const activeIdx = Math.round(Math.max(0, currentFrameFloatRef.current));
          if (Math.abs(idx - activeIdx) <= 1 || idx === 0) {
            drawFrame(Math.max(0, currentFrameFloatRef.current));
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    const loadBatchList = async (indices: number[], batchSize: number) => {
      for (let i = 0; i < indices.length; i += batchSize) {
        if (isCancelled) break;
        await Promise.all(indices.slice(i, i + batchSize).map(loadFrame));
      }
    };

    const preloadSequence = async () => {
      await Promise.all(
        Array.from({ length: Math.min(48, TOTAL_FRAMES) }, (_, i) => loadFrame(i))
      );

      const evens: number[] = [];
      const odds: number[] = [];
      for (let i = 48; i < TOTAL_FRAMES; i++) {
        if (i % 2 === 0) evens.push(i);
        else odds.push(i);
      }

      await loadBatchList(evens, 12);
      await loadBatchList(odds, 12);
    };

    preloadSequence();

    return () => {
      isCancelled = true;
    };
  }, [drawFrame]);

  // Capped 1.25x DPR canvas resize (matches 1280x720 source without 4K GPU overdraw)
  useEffect(() => {
    const updateSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      drawFrame(Math.max(0, currentFrameFloatRef.current));
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [drawFrame]);

  // Deterministic scroll listener + weighted exponential-lerp rAF loop + single-product animations
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;

    const computeScrollProgress = () => {
      const rect = container.getBoundingClientRect();
      const totalScroll = container.offsetHeight - window.innerHeight;
      if (totalScroll <= 0) return 0;
      return Math.min(1, Math.max(0, -rect.top / totalScroll));
    };

    const applyVisuals = (p: number) => {
      // Map 0..0.90 scroll progress to full 280 frames; final 10% holds end frame during veil lift
      const videoProgress = Math.min(1, p / 0.9);
      const nextFrameFloat = videoProgress * (TOTAL_FRAMES - 1);

      if (Math.abs(nextFrameFloat - currentFrameFloatRef.current) > 0.015) {
        currentFrameFloatRef.current = nextFrameFloat;
        drawFrame(nextFrameFloat);
      }

      // 1. Hairline bottom progress thread
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${videoProgress.toFixed(4)})`;
      }

      // 2. Minimal Frame-0 scroll cue fades away immediately on scroll
      if (scrollCueRef.current) {
        const cueOpacity = p < 0.025 ? Math.max(0, 1 - p / 0.025) : 0;
        scrollCueRef.current.style.opacity = String(cueOpacity.toFixed(3));
      }

      // 3. Subtle cinema camera breathing zoom (1.0 -> 1.035 during video, 1.035 -> 1.08 on veil lift)
      if (canvasWrapRef.current) {
        const baseScale = 1 + Math.min(videoProgress, 1) * 0.035;
        const exitExtra = p > 0.88 ? ((p - 0.88) / 0.12) * 0.045 : 0;
        canvasWrapRef.current.style.transform = `scale(${(baseScale + exitExtra).toFixed(4)})`;
      }

      // 4. Dynamic studio vignette breath
      if (vignetteRef.current) {
        const vigOpacity = 0.72 + Math.sin(videoProgress * Math.PI) * 0.28;
        vignetteRef.current.style.opacity = String(vigOpacity.toFixed(3));
      }

      // 5. In-video single-product animations (Jar, Tube, Serum)
      let maxBeatIntensity = 0;
      PRODUCT_BEATS.forEach((beat, idx) => {
        const el = beatRefs.current[idx];
        if (!el) return;

        if (videoProgress >= beat.start && videoProgress <= beat.end && p <= 0.91) {
          const local = (videoProgress - beat.start) / (beat.end - beat.start);
          const intensity = Math.sin(local * Math.PI);
          maxBeatIntensity = Math.max(maxBeatIntensity, intensity);
          const liftY = (1 - intensity) * 18;
          el.style.opacity = intensity.toFixed(3);
          el.style.transform = `translate3d(0, ${liftY.toFixed(1)}px, 0)`;
        } else {
          el.style.opacity = "0";
          el.style.transform = "translate3d(0, 18px, 0)";
        }
      });

      // Soft studio halo & floating micro-pearls flanking the active single product
      if (haloRef.current) {
        haloRef.current.style.opacity = (maxBeatIntensity * 0.75).toFixed(3);
        haloRef.current.style.transform = `translate(-50%, -50%) scale(${(0.9 + maxBeatIntensity * 0.18).toFixed(3)})`;
      }

      pearlRefs.current.forEach((pearl, idx) => {
        if (!pearl) return;
        const floatY = -maxBeatIntensity * (18 + idx * 9);
        const scale = 0.55 + maxBeatIntensity * 0.45;
        pearl.style.opacity = (maxBeatIntensity * 0.88).toFixed(3);
        pearl.style.transform = `translate3d(0, ${floatY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      });

      // 6. Seamless veil-lift reveal directly into #home-hero sitting behind (p: 0.88 -> 1.00)
      if (stageRef.current) {
        if (p > 0.88) {
          const exitT = Math.min(1, (p - 0.88) / 0.12);
          const easedExit = exitT * exitT * (3 - 2 * exitT);
          stageRef.current.style.opacity = String(1 - easedExit);
          stageRef.current.style.transform = `translate3d(0, ${(-32 * easedExit).toFixed(1)}px, 0)`;
          stageRef.current.style.filter = `blur(${(6 * easedExit).toFixed(2)}px)`;
          stageRef.current.style.pointerEvents = exitT > 0.45 ? "none" : "auto";
        } else {
          stageRef.current.style.opacity = "1";
          stageRef.current.style.transform = "translate3d(0, 0, 0)";
          stageRef.current.style.filter = "blur(0px)";
          stageRef.current.style.pointerEvents = "auto";
        }
      }

      // 7. Trigger Navbar + Hero entrance right as veil begins lifting (reversible on scroll up)
      if (p >= 0.89) {
        setIntroCompleted(true);
      } else if (p < 0.86) {
        setIntroCompleted(false);
      }
    };

    const initialP = computeScrollProgress();
    targetProgressRef.current = initialP;
    smoothProgressRef.current = initialP;
    applyVisuals(initialP);

    const onScroll = () => {
      targetProgressRef.current = computeScrollProgress();
    };

    const tick = () => {
      const diff = targetProgressRef.current - smoothProgressRef.current;
      if (Math.abs(diff) > 0.00008) {
        smoothProgressRef.current += diff * 0.075;
        applyVisuals(smoothProgressRef.current);
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [drawFrame]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[600vh] md:h-[760vh] bg-transparent z-30 pointer-events-none"
    >
      {/* Pure, Unobstructed Full-Screen Sticky Video Stage (Zero Header, Zero Cards) */}
      <section
        ref={stageRef}
        className="sticky top-0 w-full h-[100dvh] overflow-hidden bg-[#f4f5f7] select-none will-change-[transform,opacity,filter] pointer-events-auto"
      >
        {/* Cinema Camera Breathing Wrapper */}
        <div
          ref={canvasWrapRef}
          className="absolute inset-0 w-full h-full will-change-transform origin-center"
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full pointer-events-none"
          />
        </div>

        {/* Soft Studio Halo Behind Centered Single Products */}
        <div
          ref={haloRef}
          className="absolute top-1/2 left-1/2 w-[420px] sm:w-[540px] h-[420px] sm:h-[540px] rounded-full pointer-events-none opacity-0"
          style={{
            transform: "translate(-50%, -50%) scale(0.9)",
            background:
              "radial-gradient(circle, rgba(186,230,253,0.32) 0%, rgba(224,242,254,0.12) 45%, transparent 72%)",
          }}
        />

        {/* Floating Luminous Active Micro-Pearls Flanking Centered Single Products */}
        {[
          { cls: "left-[9%] top-[43%] md:left-[26%] md:top-[40%]", size: "w-2.5 h-2.5 md:w-3 md:h-3", mobileShow: true },
          { cls: "md:left-[31%] md:top-[62%]", size: "w-2.5 h-2.5", mobileShow: false },
          { cls: "left-[86%] top-[46%] md:left-[72%] md:top-[36%]", size: "w-2.5 h-2.5 md:w-3.5 md:h-3.5", mobileShow: true },
          { cls: "md:left-[69%] md:top-[60%]", size: "w-2.5 h-2.5", mobileShow: false },
        ].map((pos, idx) => (
          <div
            key={`v-pearl-${idx}`}
            ref={(el) => {
              pearlRefs.current[idx] = el;
            }}
            className={`${pos.mobileShow ? "block" : "hidden md:block"} absolute ${pos.cls} ${pos.size} rounded-full pointer-events-none opacity-0 will-change-transform`}
            style={{
              background:
                idx % 2 === 0
                  ? "radial-gradient(circle at 30% 30%, #ffffff 0%, #bae6fd 50%, #0284c7 100%)"
                  : "radial-gradient(circle at 30% 30%, #ffffff 0%, #e0f2fe 55%, #164666 100%)",
              boxShadow: "0 4px 14px rgba(2, 132, 199, 0.35)",
            }}
          />
        ))}

        {/* Whisper-Thin Editorial Hairline Callouts Synced to Each Single Product */}
        {PRODUCT_BEATS.map((beat, idx) => (
          <div
            key={beat.id}
            ref={(el) => {
              beatRefs.current[idx] = el;
            }}
            className="absolute inset-0 z-10 pointer-events-none opacity-0 will-change-[transform,opacity]"
          >
            <div className="max-w-[1400px] mx-auto h-full px-6 sm:px-10 lg:px-16 flex flex-col md:flex-row items-center justify-between pt-14 pb-20 md:py-0">
              {/* Left Editorial Spec (Upper Studio Space on Mobile, Left on Desktop) */}
              <div className="max-w-[270px] space-y-1.5 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <span className="w-6 h-[1px] bg-[#164666]/70" />
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.24em] text-[#164666]">
                    {beat.leftTag}
                  </span>
                  <span className="md:hidden w-6 h-[1px] bg-[#164666]/70" />
                </div>
                <h3 className="text-xl sm:text-2xl font-cormorant font-semibold text-[#091e2f] leading-tight">
                  {beat.leftTitle}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                  {beat.leftSub}
                </p>
              </div>

              {/* Right Editorial Spec (Lower Studio Space on Mobile, Right on Desktop) */}
              <div className="max-w-[260px] md:max-w-[250px] text-center md:text-right space-y-1.5">
                <div className="flex items-center justify-center md:justify-end gap-2">
                  <span className="md:hidden w-6 h-[1px] bg-[#164666]/70" />
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.24em] text-[#164666]">
                    {beat.rightTag}
                  </span>
                  <span className="w-6 h-[1px] bg-[#164666]/70" />
                </div>
                <h3 className="text-xl sm:text-2xl font-cormorant font-semibold text-[#091e2f] leading-tight">
                  {beat.rightTitle}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
                  {beat.rightSub}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* Soft Studio Radial Vignette & Ambient Edge Polish */}
        <div
          ref={vignetteRef}
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 58%, rgba(15, 23, 42, 0.055) 100%)",
          }}
        />

        {/* Whisper-Quiet Frame-0 Scroll Cue (Dissolves Immediately on Scroll) */}
        <div
          ref={scrollCueRef}
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5 pointer-events-none transition-opacity duration-700 ${
            preloaderReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="text-[10px] uppercase tracking-[0.34em] font-medium text-[#164666]/80">
            Scroll to Explore
          </span>
          <div className="relative w-px h-9 bg-[#164666]/20 overflow-hidden">
            <span className="absolute top-0 left-0 w-full h-4 bg-gradient-to-b from-transparent via-[#164666] to-transparent animate-[scrollPulse_1.8s_ease-in-out_infinite]" />
          </div>
        </div>

        {/* Razor-Thin 1.5px Luxury Progress Thread */}
        <div className="absolute bottom-0 inset-x-0 h-[1.5px] bg-slate-900/5 z-20 pointer-events-none">
          <div
            ref={progressBarRef}
            className="h-full w-full bg-gradient-to-r from-[#164666]/60 via-[#164666] to-[#1b628b] origin-left will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </section>
    </div>
  );
}
