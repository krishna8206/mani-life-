"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

function LeafBullet() {
  return (
    <svg
      className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#164666] shrink-0 transition-transform duration-300 group-hover:scale-110"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
    </svg>
  );
}

export interface TactileCategoryCardProps {
  id: string;
  title: string;
  archImage: string;
  categorySlug?: string;
  categoryHref?: string;
  itemLinks?: Record<string, string>;
  icon: React.ComponentType<{ className?: string }>;
  items: string[];
  tag?: string;
  priority?: boolean;
  index?: number;
}

export function TactileCategoryCard({
  title,
  archImage,
  categoryHref,
  itemLinks,
  icon: IconComponent,
  items,
  tag,
  priority = false,
  index = 0,
}: TactileCategoryCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const canTiltRef = useRef(false);
  const [isVisible, setIsVisible] = useState(priority);

  useEffect(() => {
    canTiltRef.current =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (priority) return;

    const el = cardRef.current;
    if (!el) return;

    // One-shot viewport entrance observer — disconnects immediately once visible
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "180px 0px 180px 0px" }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [priority]);

  // Zero-rerender 3D tilt via direct DOM transform inside requestAnimationFrame
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTiltRef.current || !cardRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width - 0.5;
      const y = (clientY - rect.top) / rect.height - 0.5;
      const rx = -(y * 9);
      const ry = x * 9;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -6px, 0)`;
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (cardRef.current) {
      cardRef.current.style.transform = "";
    }
  }, []);

  const archClasses =
    "relative rounded-t-full rounded-b-[1.75rem] sm:rounded-b-[2.25rem] overflow-hidden shadow-lg shrink-0 border border-white/85 bg-gradient-to-b from-[#eae2d5] via-[#f3ede5] to-[#f8f5ee] transition-[box-shadow,border-color] duration-300 group-hover:shadow-xl group-hover:border-sky-200/80 w-[48%] sm:w-[215px] h-[280px] sm:h-[348px]";

  const archInner = (
    <>
      <div className="relative w-full h-full">
        <Image
          src={archImage}
          alt={title}
          width={215}
          height={348}
          priority={priority}
          quality={82}
          sizes="(max-width: 640px) 190px, 215px"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-t-full rounded-b-[1.75rem] sm:rounded-b-[2.25rem] ring-1 ring-inset ring-black/5" />
      <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[160%] skew-x-[-25deg] group-hover:translate-x-[220%] transition-transform duration-900 ease-out pointer-events-none" />
    </>
  );

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative flex items-center justify-center group select-none w-full max-w-[350px] sm:max-w-[412px] min-h-[280px] h-auto sm:min-h-[348px] mx-auto transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-6 scale-[0.98]"
      }`}
      style={{
        transitionDelay: isVisible && !priority ? `${(index % 3) * 70}ms` : "0ms",
      }}
    >
      {/* --- 1. PRO-SCALE ARCH PRODUCT SHOWCASE CONTAINER --- */}
      {categoryHref ? (
        <Link
          href={categoryHref}
          aria-label={`Explore ${title} range`}
          className={`${archClasses} block cursor-pointer`}
        >
          {archInner}
        </Link>
      ) : (
        <div className={archClasses}>{archInner}</div>
      )}

      {/* --- 2. LUXURY FROSTED CRYSTAL GLASS CONTENT BOX (Zero Live-Blur Compositing Overhead) --- */}
      <div className="relative -ml-[6%] sm:-ml-6 z-10 rounded-[1.25rem] sm:rounded-[1.85rem] p-3.5 sm:p-4.5 flex flex-col justify-center transition-[background,border-color,box-shadow] duration-300 ease-out border border-white/90 group-hover:border-white overflow-hidden shrink-0 w-[58%] sm:w-[222px] min-h-[248px] sm:min-h-[308px] h-auto bg-gradient-to-br from-white/92 via-white/84 to-[#eef6fb]/88 group-hover:from-white/97 group-hover:via-white/92 group-hover:to-[#f3faff]/94 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.98),inset_0_-1px_2px_rgba(22,70,102,0.04),0_18px_36px_-10px_rgba(15,43,62,0.12)] group-hover:shadow-[inset_0_2px_3px_rgba(255,255,255,1),0_22px_44px_-12px_rgba(22,70,102,0.2)]">
        {/* Prismatic Glass Light Sheen Sweep Overlay on Hover */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 overflow-hidden rounded-[1.5rem] sm:rounded-[1.85rem]">
          <div
            className="w-full h-full glass-sheen-effect"
            style={{
              background:
                "linear-gradient(105deg, transparent 20%, rgba(255, 255, 255, 0.4) 45%, rgba(255, 255, 255, 0.75) 50%, rgba(255, 255, 255, 0.4) 55%, transparent 80%)",
              transform: "translateX(-160%) skewX(-20deg)",
            }}
          />
        </div>

        {/* Content Top */}
        <div className="relative z-10">
          {/* Category Icon Badge + Title */}
          {(() => {
            const headerInner = (
              <>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl border border-white/95 bg-white/95 flex items-center justify-center text-[#164666] shadow-sm mb-1.5 sm:mb-2.5 transition-[transform,background-color,box-shadow] duration-300 group-hover:scale-105 group-hover:bg-white group-hover:shadow-md">
                  <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 text-[#164666] transition-colors duration-300 group-hover:text-[#1b628b]" />
                </div>

                <h3 className="font-heading text-[15px] sm:text-[16px] font-medium text-[#091e2f] tracking-[-0.02em] leading-snug group-hover:text-[#164666] transition-colors duration-200 inline-flex items-start gap-1 max-w-full">
                  <span>{title}</span>
                  {categoryHref && (
                    <ArrowUpRight className="w-3.5 h-3.5 mt-0.5 text-[#164666]/75 shrink-0 transition-transform group-hover/cat:translate-x-0.5 group-hover/cat:-translate-y-0.5" />
                  )}
                </h3>
              </>
            );
            return categoryHref ? (
              <Link href={categoryHref} className="block group/cat">
                {headerInner}
              </Link>
            ) : (
              headerInner
            );
          })()}

          {/* Subtitle / Tag (if provided) */}
          {tag && (
            <p className="text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold text-[#1b628b] mt-0.5 leading-snug">
              {tag}
            </p>
          )}

          {/* Bullet Items with Leaf (capped at 4 for clean card alignment) */}
          <ul className="mt-1.5 sm:mt-2.5 space-y-1 sm:space-y-1.5 text-[11px] sm:text-xs text-[#1e293b] font-medium flex flex-col justify-start">
            {items.slice(0, 4).map((item, idx) => {
              const itemHref = itemLinks?.[item];
              return (
                <li
                  key={idx}
                  className="flex items-start gap-1.5 leading-snug transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  {itemHref ? (
                    <Link
                      href={itemHref}
                      className="inline-flex items-start gap-1.5 min-w-0 max-w-full text-[#1e293b] hover:text-[#164666] transition-colors group/item"
                    >
                      <span className="mt-[2px] shrink-0">
                        <LeafBullet />
                      </span>
                      <span className="group-hover/item:underline underline-offset-2 leading-snug">
                        {item}
                      </span>
                      <ArrowUpRight className="w-3 h-3 mt-[2px] text-[#164666] opacity-0 -translate-x-0.5 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-[opacity,transform] duration-200 shrink-0" />
                    </Link>
                  ) : (
                    <>
                      <span className="mt-[2px] shrink-0">
                        <LeafBullet />
                      </span>
                      <span className="leading-snug">{item}</span>
                    </>
                  )}
                </li>
              );
            })}
          </ul>

          {items.length > 4 && (
            <Link
              href={categoryHref || "/products"}
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#164666] hover:text-[#091e2f] transition-colors group/more"
            >
              <span className="group-hover/more:underline underline-offset-2">
                More +
              </span>
              <ArrowUpRight className="w-3 h-3 transition-transform group-hover/more:translate-x-0.5 group-hover/more:-translate-y-0.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default TactileCategoryCard;
