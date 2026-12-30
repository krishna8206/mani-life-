"use client";

import React, { useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  FlaskConical,
  Sparkles,
  Box,
  ShieldCheck,
} from "lucide-react";

function splitIntoTwoLines(text: string): [string, string] {
  const words = text.trim().split(/\s+/);
  if (words.length <= 3) return [text, ""];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

const iconMap: Record<string, any> = {
  FlaskConical,
  Sparkles,
  Box,
  ShieldCheck,
};

interface HighlightItem {
  id?: string;
  title: string;
  subtitle: string;
  icon?: string;
  link?: string;
}

interface HeroPinnedStageProps {
  heroKicker: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroHighlights: HighlightItem[];
  onOpenQuote: (categoryOrProduct?: string) => void;
}

export default function HeroPinnedStage({
  heroKicker,
  heroHeadline,
  heroSubheadline,
  heroPrimaryCta,
  heroSecondaryCta,
  heroHighlights,
  onOpenQuote,
}: HeroPinnedStageProps) {
  const [lineOne, lineTwo] = useMemo(
    () => splitIntoTwoLines(heroHeadline),
    [heroHeadline]
  );

  const sectionRef = useRef<HTMLElement>(null);
  const bgStageRef = useRef<HTMLDivElement>(null);
  const bgImageBoxRef = useRef<HTMLDivElement>(null);
  const bgKenBurnsRef = useRef<HTMLDivElement>(null);
  const cursorGlowRef = useRef<HTMLDivElement>(null);

  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);

  const kickerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const scrollPulseRef = useRef<HTMLSpanElement>(null);
  const playedEntranceRef = useRef(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      // 1. Kinetic Masked Entrance
      if (!playedEntranceRef.current) {
        playedEntranceRef.current = true;
        const introTl = gsap.timeline({ defaults: { overwrite: "auto" } });

        if (kickerRef.current) {
          introTl.fromTo(
            kickerRef.current,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
            0
          );
        }

        const lines = [line1Ref.current, line2Ref.current].filter(Boolean);
        if (lines.length) {
          introTl.fromTo(
            lines,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.95,
              stagger: 0.12,
              ease: "power4.out",
            },
            0.08
          );
        }

        if (subRef.current) {
          introTl.fromTo(
            subRef.current,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
            0.26
          );
        }

        if (ctasRef.current) {
          introTl.fromTo(
            ctasRef.current.children,
            { opacity: 0, y: 16, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              stagger: 0.1,
              ease: "back.out(1.4)",
            },
            0.34
          );
        }

        if (dockRef.current) {
          introTl.fromTo(
            dockRef.current.children,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              stagger: 0.08,
              ease: "power3.out",
            },
            0.42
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

      // Floating refractive serum droplets
      if (orb1Ref.current) {
        gsap.to(orb1Ref.current, {
          y: -24,
          x: 14,
          rotation: 8,
          duration: 5.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      if (orb2Ref.current) {
        gsap.to(orb2Ref.current, {
          y: 22,
          x: -16,
          rotation: -10,
          duration: 6.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      if (orb3Ref.current) {
        gsap.to(orb3Ref.current, {
          y: -18,
          x: -12,
          duration: 4.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (bgKenBurnsRef.current) {
        gsap.fromTo(
          bgKenBurnsRef.current,
          { scale: 1.02, y: 0 },
          {
            scale: 1.07,
            y: -10,
            duration: 8.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      }

      // Smooth natural scroll parallax into Section 2 (no blocking pin on Section 1)
      if (bgImageBoxRef.current) {
        gsap.to(bgImageBoxRef.current, {
          scale: 1.15,
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = sectionEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      if (bgStageRef.current) {
        gsap.to(bgStageRef.current, {
          x: nx * -14,
          y: ny * -9,
          duration: 1.1,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      if (cursorGlowRef.current) {
        gsap.to(cursorGlowRef.current, {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          opacity: 1,
          duration: 0.45,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    sectionEl.addEventListener("pointermove", handlePointerMove);

    return () => {
      sectionEl.removeEventListener("pointermove", handlePointerMove);
      playedEntranceRef.current = false;
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home-hero"
      className="relative w-full min-h-[100dvh] flex flex-col justify-between bg-[#eef6fb] border-b border-[#164666]/12 overflow-hidden pt-16 sm:pt-18"
    >
      {/* Full-Bleed Animated Liquid Gel Backdrop */}
      <div
        ref={bgStageRef}
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden will-change-transform"
      >
        <div
          ref={bgImageBoxRef}
          className="relative w-full h-full will-change-transform origin-center"
        >
          <div
            ref={bgKenBurnsRef}
            className="relative w-full h-full will-change-transform"
          >
            <Image
              src="/images/hero-liquid-bg.jpg"
              alt="Mani Lifestyle Crystal Serum Texture Backdrop"
              fill
              priority
              quality={95}
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 50% 45%, rgba(244, 249, 253, 0.72) 0%, rgba(244, 249, 253, 0.24) 68%, transparent 100%)",
          }}
        />
      </div>

      {/* Interactive Pointer-Following Light Halo */}
      <div
        ref={cursorGlowRef}
        aria-hidden="true"
        className="hidden lg:block absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full pointer-events-none z-0 opacity-0"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, rgba(255, 255, 255, 0.25) 38%, transparent 72%)",
        }}
      />

      {/* Floating 3D Refractive Glass Serum Droplets */}
      <div
        ref={orb1Ref}
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute top-22 left-[7%] w-14 h-14 lg:w-16 lg:h-16 rounded-full border border-white/85 shadow-[0_14px_30px_rgba(22,70,102,0.10),inset_0_4px_10px_rgba(255,255,255,0.95)] backdrop-blur-[2px] z-10"
        style={{
          background:
            "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.9) 0%, rgba(186,230,253,0.35) 55%, rgba(56,189,248,0.18) 100%)",
        }}
      />
      <div
        ref={orb2Ref}
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute top-32 right-[8%] w-11 h-11 lg:w-12 lg:h-12 rounded-full border border-white/80 shadow-[0_12px_24px_rgba(22,70,102,0.09),inset_0_3px_8px_rgba(255,255,255,0.9)] backdrop-blur-[2px] z-10"
        style={{
          background:
            "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.88) 0%, rgba(186,230,253,0.30) 60%, rgba(27,98,139,0.15) 100%)",
        }}
      />
      <div
        ref={orb3Ref}
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute bottom-40 left-[12%] w-8 h-8 rounded-full border border-white/85 shadow-[0_8px_18px_rgba(22,70,102,0.08),inset_0_2px_6px_rgba(255,255,255,0.95)] z-10"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.95) 0%, rgba(186,230,253,0.4) 70%)",
        }}
      />

      {/* Section 1 Main Centered Luxury Editorial Copy */}
      <div className="relative z-20 max-w-[1140px] mx-auto px-5 sm:px-10 w-full flex-1 flex flex-col items-center justify-center text-center py-6 sm:py-8">
        <div
          ref={kickerRef}
          className="inline-flex items-center gap-3 sm:gap-4 mb-4 xl:mb-5"
        >
          <span className="w-8 sm:w-10 h-[1px] bg-gradient-to-r from-transparent to-[#164666]/55" />
          <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.26em] font-semibold text-[#164666]">
            {heroKicker}
          </span>
          <span className="w-8 sm:w-10 h-[1px] bg-gradient-to-l from-transparent to-[#164666]/55" />
        </div>

        <h1 className="text-[2.1rem] sm:text-[3.1rem] lg:text-[3.6rem] xl:text-[4.25rem] 2xl:text-[4.6rem] font-heading font-semibold leading-[1.06] tracking-[-0.035em] text-[#071928]">
          <span className="block overflow-hidden pb-1">
            <span ref={line1Ref} className="inline-block will-change-transform">
              {lineOne}
            </span>
          </span>
          {lineTwo && (
            <span className="block overflow-hidden pb-1">
              <span
                ref={line2Ref}
                className="inline-block hero-glint-text will-change-transform"
              >
                {lineTwo}
              </span>
            </span>
          )}
        </h1>

        <p
          ref={subRef}
          className="mt-4 xl:mt-5 text-[13.5px] sm:text-[15px] xl:text-[15.5px] text-slate-600 leading-[1.7] max-w-[660px] font-normal"
        >
          {heroSubheadline}
        </p>

        <div
          ref={ctasRef}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 pt-6 xl:pt-7 w-full sm:w-auto"
        >
          <button
            type="button"
            onClick={() => onOpenQuote("Clinical Face Serums")}
            className="group btn-pill-spring btn-shimmer-sweep relative px-7.5 py-3.5 rounded-full bg-gradient-to-b from-[#1a5880] to-[#0e344e] text-white font-medium text-xs sm:text-[13.5px] tracking-[0.02em] flex items-center justify-center gap-2.5 border border-[#2a73a1]/50 shadow-[0_14px_30px_-8px_rgba(14,52,78,0.42),inset_0_1px_1px_rgba(255,255,255,0.32)] hover:shadow-[0_20px_38px_-8px_rgba(14,52,78,0.52),inset_0_1px_1px_rgba(255,255,255,0.42)] cursor-pointer whitespace-nowrap"
          >
            <span className="relative z-10">{heroPrimaryCta}</span>
            <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
          </button>

          <Link
            href="/services"
            className="group btn-pill-spring relative px-7.5 py-3.5 rounded-full bg-white/80 hover:bg-white backdrop-blur-md text-[#091e2f] hover:text-[#164666] font-medium text-xs sm:text-[13.5px] tracking-[0.02em] border border-[#164666]/20 hover:border-[#164666]/45 shadow-[0_8px_20px_-8px_rgba(15,23,42,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] hover:shadow-[0_14px_28px_-8px_rgba(22,70,102,0.16)] flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span>{heroSecondaryCta}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#164666]/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
          </Link>
        </div>
      </div>

      {/* Luminous Frosted-Glass Dock + Scroll Down to Section 2 */}
      <div className="relative z-20 max-w-[1380px] mx-auto px-5 sm:px-10 xl:px-14 pb-5 w-full flex flex-col items-center gap-3.5">
        <div
          ref={dockRef}
          className="w-full grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5"
        >
          {heroHighlights.map((hl, idx) => {
            const IconComp = (hl.icon && iconMap[hl.icon]) || Sparkles;
            return (
              <Link
                key={hl.id || idx}
                href={hl.link || "/services"}
                className="group relative overflow-hidden rounded-2xl bg-white/72 hover:bg-white/95 backdrop-blur-xl border border-[#bce3f5]/80 hover:border-[#38bdf8]/60 p-3.5 xl:p-4 shadow-[0_14px_32px_-12px_rgba(22,70,102,0.12),inset_0_1px_1px_rgba(255,255,255,0.95)] hover:shadow-[0_20px_40px_-10px_rgba(22,70,102,0.20)] transition-all duration-300 hover:-translate-y-1 flex items-center justify-between gap-2.5"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-1/2"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.12) 45%, rgba(255,255,255,0.45) 50%, rgba(56,189,248,0.12) 55%, transparent 100%)",
                    animation: `light-glide ${4.2 + idx * 0.6}s cubic-bezier(0.4, 0, 0.2, 1) infinite`,
                    animationDelay: `${idx * 0.9}s`,
                  }}
                />

                <div className="relative z-10 flex items-center gap-2.5 sm:gap-3">
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-sky-50/90 border border-sky-200/80 text-[#164666] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#164666] group-hover:text-white group-hover:border-[#164666] group-hover:scale-105">
                    <IconComp className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs sm:text-[13px] font-semibold text-[#081d2d] group-hover:text-[#164666] leading-tight transition-colors">
                      {hl.title}
                    </div>
                    <div className="text-[10.5px] sm:text-[11px] text-slate-500 leading-tight mt-0.5">
                      {hl.subtitle}
                    </div>
                  </div>
                </div>

                <ArrowUpRight className="hidden sm:block relative z-10 w-3.5 h-3.5 text-[#164666]/45 group-hover:text-[#164666] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </Link>
            );
          })}
        </div>

        <a
          href="#haircare-showcase-stage"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("haircare-showcase-stage")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="group inline-flex items-center gap-3 px-4 py-1 text-[10px] font-mono uppercase tracking-[0.24em] text-[#164666]/85 hover:text-[#164666] transition-colors cursor-pointer"
        >
          <span>Scroll to Explore Formulations</span>
          <span className="relative w-[1.5px] h-4 bg-[#164666]/25 overflow-hidden block">
            <span
              ref={scrollPulseRef}
              className="absolute inset-x-0 top-0 h-2 bg-[#164666]"
            />
          </span>
          <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
        </a>
      </div>
    </section>
  );
}
