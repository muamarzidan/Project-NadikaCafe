"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";


interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
};

/**
 * Subtle Awwwards-style magnetic pull for circular controls.
 * Strictly gated to desktop fine pointers with hover support and reduced-motion safe.
 */
export function Magnetic({
  children,
  strength = 0.24,
  className = "inline-flex",
}: MagneticProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    const maxOffset = 6;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (event.clientX - (rect.left + rect.width / 2)) * strength;
      const relY = (event.clientY - (rect.top + rect.height / 2)) * strength;
      xTo(Math.max(-maxOffset, Math.min(maxOffset, relX)));
      yTo(Math.max(-maxOffset, Math.min(maxOffset, relY)));
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
      gsap.set(el, { clearProps: "x,y" });
    };
  }, [strength]);

  return (
    <div ref={wrapperRef} className={`${className} will-change-transform`}>
      {children}
    </div>
  );
};
