"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function HeroAtelierGallery() {
  const stageRef = useRef<HTMLDivElement>(null);
  const mainFrameRef = useRef<HTMLDivElement>(null);
  const mainImgRef = useRef<HTMLDivElement>(null);
  const topAccentRef = useRef<HTMLDivElement>(null);
  const bottomAccentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      // Staggered editorial entrance
      const tl = gsap.timeline({ delay: 0.12 });

      if (mainFrameRef.current) {
        tl.fromTo(
          mainFrameRef.current,
          { opacity: 0, y: 28, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.95, ease: "power3.out" },
          0
        );
      }

      if (mainImgRef.current) {
        tl.fromTo(
          mainImgRef.current,
          { scale: 1.09 },
          { scale: 1.0, duration: 1.3, ease: "power2.out" },
          0
        );
      }

      if (topAccentRef.current) {
        tl.fromTo(
          topAccentRef.current,
          { opacity: 0, x: 24, y: -12 },
          { opacity: 1, x: 0, y: 0, duration: 0.85, ease: "power3.out" },
          0.25
        );

        gsap.to(topAccentRef.current, {
          y: -8,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.1,
        });
      }

      if (bottomAccentRef.current) {
        tl.fromTo(
          bottomAccentRef.current,
          { opacity: 0, x: -24, y: 14 },
          { opacity: 1, x: 0, y: 0, duration: 0.85, ease: "power3.out" },
          0.35
        );

        gsap.to(bottomAccentRef.current, {
          y: 8,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.2,
        });
      }
    }, stageRef);

    // Smooth 3D-perspective pointer depth parallax
    const handlePointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      if (mainFrameRef.current) {
        gsap.to(mainFrameRef.current, {
          rotateY: nx * 5,
          rotateX: -ny * 4,
          transformPerspective: 1100,
          duration: 0.55,
          ease: "power2.out",
        });
      }

      if (topAccentRef.current) {
        gsap.to(topAccentRef.current, {
          x: nx * 14,
          duration: 0.55,
          ease: "power2.out",
        });
      }

      if (bottomAccentRef.current) {
        gsap.to(bottomAccentRef.current, {
          x: -nx * 14,
          duration: 0.55,
          ease: "power2.out",
        });
      }
    };

    const handlePointerLeave = () => {
      if (mainFrameRef.current) {
        gsap.to(mainFrameRef.current, {
          rotateY: 0,
          rotateX: 0,
          duration: 0.7,
          ease: "power3.out",
        });
      }
      if (topAccentRef.current) {
        gsap.to(topAccentRef.current, { x: 0, duration: 0.7, ease: "power3.out" });
      }
      if (bottomAccentRef.current) {
        gsap.to(bottomAccentRef.current, { x: 0, duration: 0.7, ease: "power3.out" });
      }
    };

    stage.addEventListener("pointermove", handlePointerMove);
    stage.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      stage.removeEventListener("pointermove", handlePointerMove);
      stage.removeEventListener("pointerleave", handlePointerLeave);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative w-full h-[350px] sm:h-[420px] lg:h-[470px] flex items-center justify-center px-4 sm:px-6"
    >
      {/* Main Sculpted Studio Arch Frame */}
      <div
        ref={mainFrameRef}
        className="relative w-full max-w-[490px] h-[310px] sm:h-[380px] lg:h-[425px] rounded-t-[160px] rounded-b-2xl overflow-hidden shadow-[0_28px_75px_rgba(15,23,42,0.14)] border border-white/90 bg-white will-change-transform"
      >
        <div ref={mainImgRef} className="relative w-full h-full">
          <Image
            src="/images/mani-hero-right-side.jpg"
            alt="Mani Lifestyle Custom & Private Label Skincare Atelier"
            fill
            priority
            quality={95}
            className="object-cover object-center"
            sizes="(max-width: 1024px) 92vw, 480px"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#091e2f]/20 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Top-Right Floating Editorial Detail Frame (Cleanroom Lab) */}
      <div
        ref={topAccentRef}
        className="hidden sm:block absolute top-4 right-0 lg:-right-2 w-[155px] h-[112px] rounded-xl overflow-hidden shadow-[0_18px_45px_rgba(15,23,42,0.14)] border-2 border-white bg-white pointer-events-none"
      >
        <Image
          src="/images/cleanroom-lab.jpg"
          alt="ISO 22716 Cleanroom Formulation Lab"
          fill
          className="object-cover"
          sizes="160px"
        />
        <div className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 bg-gradient-to-t from-[#091e2f]/80 to-transparent">
          <span className="text-[9px] font-mono uppercase tracking-[0.16em] text-white font-semibold block">
            ISO 22716 Lab
          </span>
        </div>
      </div>

      {/* Bottom-Left Floating Editorial Detail Frame (Clinical Actives) */}
      <div
        ref={bottomAccentRef}
        className="hidden sm:block absolute bottom-3 left-0 lg:-left-2 w-[165px] h-[118px] rounded-xl overflow-hidden shadow-[0_18px_45px_rgba(15,23,42,0.14)] border-2 border-white bg-white pointer-events-none"
      >
        <Image
          src="/images/hero-serums.jpg"
          alt="Clinical Active Serums Formulation"
          fill
          className="object-cover"
          sizes="170px"
        />
        <div className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 bg-gradient-to-t from-[#091e2f]/80 to-transparent">
          <span className="text-[9px] font-mono uppercase tracking-[0.16em] text-white font-semibold block">
            500 Units MOQ
          </span>
        </div>
      </div>
    </div>
  );
}
