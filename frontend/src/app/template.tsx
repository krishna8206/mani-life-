"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { markNavigatedAwayFromHome, setIntroCompleted } from "@/lib/introState";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    // Reset window scroll position to the top on every page change
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    // Trigger smooth route entrance transition
    const timer = setTimeout(() => {
      setMounted(true);
    }, 20);

    // Clear transform after entrance so position:sticky descendants are never trapped
    const settleTimer = setTimeout(() => {
      setSettled(true);
    }, 660);

    return () => {
      clearTimeout(timer);
      clearTimeout(settleTimer);
    };
  }, []);

  // Site-wide scroll-arrival animation for inner pages (Home uses explicit ScrollReveal & GSAP Hero)
  useEffect(() => {
    if (pathname === "/") return;
    markNavigatedAwayFromHome();
    setIntroCompleted(true);
    const root = wrapperRef.current;
    if (!root) return;

    const sections = Array.from(root.querySelectorAll("section"));
    const observed: HTMLElement[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.style.opacity = "1";
            target.style.transform = "translate3d(0, 0, 0)";
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    sections.forEach((sec, index) => {
      // Leave the top hero section visible immediately; skip sections with sticky stages
      if (index === 0) return;
      const hasSticky = Array.from(sec.querySelectorAll("*")).some(
        (node) => window.getComputedStyle(node).position === "sticky"
      );
      if (hasSticky) return;

      const rect = sec.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) return;

      sec.style.opacity = "0";
      sec.style.transform = "translate3d(0, 26px, 0)";
      sec.style.transition =
        "opacity 720ms cubic-bezier(0.16, 1, 0.3, 1), transform 780ms cubic-bezier(0.16, 1, 0.3, 1)";
      observer.observe(sec);
      observed.push(sec);
    });

    return () => {
      observer.disconnect();
      observed.forEach((sec) => {
        sec.style.opacity = "";
        sec.style.transform = "";
        sec.style.transition = "";
      });
    };
  }, [pathname]);

  return (
    <div className="relative w-full">
      {/* 1. Scientific Ambient Light Sweep on Route Arrival */}
      <div
        className={`fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent z-[100] pointer-events-none transition-opacity duration-700 ease-out ${
          mounted ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* 2. Global Page Cascade Wrapper */}
      <div
        ref={wrapperRef}
        className={`w-full ${settled ? "" : "will-change-transform"}`}
        style={{
          opacity: mounted ? 1 : 0,
          transform: settled
            ? "none"
            : mounted
              ? "translateY(0px)"
              : "translateY(12px)",
          transition: "opacity 600ms ease-out, transform 600ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {children}
      </div>
    </div>
  );
}
