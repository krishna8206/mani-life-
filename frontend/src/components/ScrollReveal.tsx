"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  isReady?: boolean;
  onArrive?: () => void;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 28,
  isReady = true,
  onArrive,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hasArrived, setHasArrived] = useState(false);

  useEffect(() => {
    if (hasArrived) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasArrived(true);
          onArrive?.();
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasArrived, onArrive]);

  const isVisible = hasArrived && isReady;

  return (
    <div
      ref={ref}
      className={`will-change-[transform,opacity] ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translate3d(0, 0, 0)" : `translate3d(0, ${yOffset}px, 0)`,
        transition: `opacity 750ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 800ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

interface ScrollRevealStaggerProps {
  children: React.ReactNode;
  className?: string;
  staggerMs?: number;
  isReady?: boolean;
  onArrive?: () => void;
}

export function ScrollRevealStagger({
  children,
  className = "",
  staggerMs = 75,
  isReady = true,
  onArrive,
}: ScrollRevealStaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hasArrived, setHasArrived] = useState(false);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (hasArrived) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasArrived(true);
          onArrive?.();
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasArrived, onArrive]);

  useEffect(() => {
    if (animatedRef.current) return;
    const el = ref.current;
    if (!el) return;
    const childrenNodes = Array.from(el.children) as HTMLElement[];
    if (!childrenNodes.length) return;

    if (!hasArrived || !isReady) {
      gsap.set(childrenNodes, { opacity: 0, y: 26 });
      return;
    }

    animatedRef.current = true;

    gsap.fromTo(
      childrenNodes,
      { opacity: 0, y: 26 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: staggerMs / 1000,
        ease: "power3.out",
        clearProps: "transform",
      }
    );
  }, [hasArrived, isReady, staggerMs]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
