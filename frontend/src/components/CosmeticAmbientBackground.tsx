"use client";

import React, { useMemo, useRef, useEffect } from "react";

export function CosmeticAmbientBackground() {
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canHover =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    let rafId: number | null = null;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (haloRef.current) {
          haloRef.current.style.transform = `translate3d(${targetX - 240}px, ${targetY - 240}px, 0)`;
        }
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // 12 well-spaced serum bubbles (zero backdrop-filter, pure GPU transform+opacity)
  const bubbles = useMemo(
    () => [
      { id: 1, left: "6%", size: 28, delay: "0s", duration: "15s", drift: "30px", desktopOnly: false },
      { id: 2, left: "15%", size: 16, delay: "3.5s", duration: "12s", drift: "-22px", desktopOnly: true },
      { id: 3, left: "24%", size: 32, delay: "7s", duration: "17s", drift: "36px", desktopOnly: false },
      { id: 4, left: "34%", size: 20, delay: "2s", duration: "13s", drift: "-24px", desktopOnly: true },
      { id: 5, left: "44%", size: 36, delay: "8.5s", duration: "18s", drift: "28px", desktopOnly: false },
      { id: 6, left: "53%", size: 15, delay: "4.5s", duration: "11s", drift: "-20px", desktopOnly: true },
      { id: 7, left: "63%", size: 30, delay: "6s", duration: "16s", drift: "32px", desktopOnly: false },
      { id: 8, left: "72%", size: 18, delay: "1.5s", duration: "12s", drift: "-26px", desktopOnly: true },
      { id: 9, left: "81%", size: 34, delay: "9s", duration: "17s", drift: "24px", desktopOnly: false },
      { id: 10, left: "89%", size: 22, delay: "5s", duration: "14s", drift: "-28px", desktopOnly: true },
      { id: 11, left: "11%", size: 24, delay: "10.5s", duration: "16s", drift: "22px", desktopOnly: true },
      { id: 12, left: "94%", size: 16, delay: "0.8s", duration: "12s", drift: "-18px", desktopOnly: false },
    ],
    []
  );

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden"
      style={{ contain: "strict", transform: "translateZ(0)" }}
    >
      {/* --- 1. BASE LUXURY LABORATORY TINT --- */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc] via-[#f1f7fb]/75 to-[#eef6fa]/90 pointer-events-none" />

      {/* --- 2. SOFT PRE-FEATHERED RADIAL AURORA ORBS (Zero CSS filter:blur overhead) --- */}
      <div
        className="absolute -top-48 right-[-10%] w-[840px] h-[840px] rounded-full opacity-75 animate-fluid-1 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, rgba(14, 165, 233, 0.14) 36%, rgba(224, 242, 254, 0.04) 58%, transparent 72%)",
        }}
      />

      <div
        className="absolute top-[20%] left-[-14%] w-[780px] h-[780px] rounded-full opacity-65 animate-fluid-2 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(251, 191, 36, 0.22) 0%, rgba(245, 158, 11, 0.11) 36%, rgba(254, 243, 199, 0.03) 58%, transparent 72%)",
        }}
      />

      <div
        className="absolute top-[46%] right-[-12%] w-[820px] h-[820px] rounded-full opacity-70 animate-fluid-3 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(20, 184, 166, 0.24) 0%, rgba(45, 212, 191, 0.12) 36%, rgba(204, 251, 241, 0.03) 58%, transparent 72%)",
        }}
      />

      <div
        className="hidden sm:block absolute -bottom-52 left-[16%] w-[900px] h-[900px] rounded-full opacity-60 animate-fluid-1 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(22, 70, 102, 0.22) 0%, rgba(14, 116, 144, 0.11) 40%, transparent 70%)",
        }}
      />

      {/* Interactive Cursor Light Halo (Zero-rerender direct GPU transform, no blur filter) */}
      <div
        ref={haloRef}
        className="hidden lg:block absolute top-0 left-0 w-[480px] h-[480px] rounded-full opacity-65 pointer-events-none will-change-transform"
        style={{
          transform: "translate3d(40vw, 25vh, 0)",
          transition: "transform 350ms cubic-bezier(0.16, 1, 0.3, 1)",
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.20) 0%, rgba(20, 184, 166, 0.09) 42%, transparent 70%)",
        }}
      />

      {/* --- 3. LABORATORY CLINICAL DOT-GRID MATRIX --- */}
      <div
        className="absolute inset-0 opacity-[0.045] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#164666 1.2px, transparent 1.2px)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* --- 4. ANIMATED FLOATING COSMETIC SERUM GLASS BUBBLES (Zero Backdrop Blur) --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {bubbles.map((b) => (
          <div
            key={b.id}
            className={`${b.desktopOnly ? "hidden sm:block" : ""} absolute rounded-full animate-bubble-rise pointer-events-none`}
            style={
              {
                left: b.left,
                bottom: 0,
                width: `${b.size}px`,
                height: `${b.size}px`,
                animationDelay: b.delay,
                animationDuration: b.duration,
                "--drift-x": b.drift,
                background:
                  "radial-gradient(circle at 32% 30%, rgba(255, 255, 255, 0.92) 0%, rgba(224, 242, 254, 0.65) 32%, rgba(56, 189, 248, 0.28) 68%, rgba(14, 116, 144, 0.12) 100%)",
                border: "1px solid rgba(255, 255, 255, 0.85)",
                boxShadow: "0 3px 10px rgba(14, 165, 233, 0.12)",
              } as React.CSSProperties
            }
          >
            {/* Specular White Highlight Dot */}
            <div
              className="absolute rounded-full bg-white"
              style={{
                top: "22%",
                left: "25%",
                width: `${Math.max(3, b.size * 0.22)}px`,
                height: `${Math.max(3, b.size * 0.22)}px`,
                opacity: 0.9,
              }}
            />
          </div>
        ))}
      </div>

      {/* --- 5. SUBTLE SHIMMER ACCENT LIGHT BEAMS --- */}
      <div className="absolute top-[32%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#0284c7]/20 to-transparent animate-beam-shimmer pointer-events-none" />
      <div
        className="absolute top-[68%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#0d9488]/20 to-transparent animate-beam-shimmer pointer-events-none"
        style={{ animationDelay: "4s" }}
      />
    </div>
  );
}

export default CosmeticAmbientBackground;
