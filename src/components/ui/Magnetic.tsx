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

    const xTo = gsap.quickTo(el, "x", { duration: 0.3, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.3, ease: "power3.out" });
    let resetTween: gsap.core.Tween | null = null;

    const maxOffset = 6;

    const stopReset = () => {
      if (resetTween) {
        resetTween.kill();
        resetTween = null;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      stopReset();
      const rect = el.getBoundingClientRect();
      const currentX = Number(gsap.getProperty(el, "x")) || 0;
      const currentY = Number(gsap.getProperty(el, "y")) || 0;
      const centerX = rect.left + rect.width / 2 - currentX;
      const centerY = rect.top + rect.height / 2 - currentY;
      const relX = (event.clientX - centerX) * strength;
      const relY = (event.clientY - centerY) * strength;
      xTo(Math.max(-maxOffset, Math.min(maxOffset, relX)));
      yTo(Math.max(-maxOffset, Math.min(maxOffset, relY)));
    };

    const handlePointerLeave = () => {
      stopReset();
      if (xTo.tween) xTo.tween.pause();
      if (yTo.tween) yTo.tween.pause();
      resetTween = gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.45)",
      });
    };

    el.addEventListener("pointerenter", stopReset);
    el.addEventListener("pointermove", handlePointerMove);
    el.addEventListener("pointerleave", handlePointerLeave);
    el.addEventListener("pointercancel", handlePointerLeave);

    return () => {
      stopReset();
      el.removeEventListener("pointerenter", stopReset);
      el.removeEventListener("pointermove", handlePointerMove);
      el.removeEventListener("pointerleave", handlePointerLeave);
      el.removeEventListener("pointercancel", handlePointerLeave);
      gsap.set(el, { clearProps: "x,y" });
    };
  }, [strength]);

  return (
    <div ref={wrapperRef} className={`${className} will-change-transform`}>
      {children}
    </div>
  );
};
