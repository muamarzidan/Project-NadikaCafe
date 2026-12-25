"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";


/**
 * S13 — Contextual Magnetic Pill Cursor Follower.
 * Strictly gated to desktop fine pointers with hover capability & no reduced motion.
 * Activates automatically on any element carrying `data-cursor-label="..."`.
 */
export function ContextualCursor() {
  const badgeRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("Lihat");

  useEffect(() => {
    const badge = badgeRef.current;
    if (!badge) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    gsap.set(badge, { xPercent: -50, yPercent: -50, scale: 0.4, opacity: 0 });

    const setX = gsap.quickTo(badge, "x", {
      duration: 0.24,
      ease: "power3.out",
    });
    const setY = gsap.quickTo(badge, "y", {
      duration: 0.24,
      ease: "power3.out",
    });

    let activeZone: HTMLElement | null = null;

    const showCursor = (nextLabel: string) => {
      setLabel(nextLabel);
      gsap.to(badge, {
        scale: 1,
        opacity: 1,
        duration: 0.22,
        ease: "back.out(1.6)",
        overwrite: "auto",
      });
    };

    const hideCursor = () => {
      activeZone = null;
      gsap.to(badge, {
        scale: 0.4,
        opacity: 0,
        duration: 0.18,
        ease: "power2.in",
        overwrite: "auto",
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      setX(event.clientX);
      setY(event.clientY);

      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("[data-cursor-label]")
          : null;

      if (target && target !== activeZone) {
        activeZone = target;
        showCursor(target.dataset.cursorLabel || "Lihat");
      } else if (!target && activeZone) {
        hideCursor();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("pointerleave", hideCursor);
    window.addEventListener("blur", hideCursor);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
    };
  }, []);

  return (
    <div
      ref={badgeRef}
      suppressHydrationWarning
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[70] hidden items-center justify-center rounded-full border border-[#E5A052]/55 bg-[#1D1410]/88 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#F4EFE6] uppercase backdrop-blur-md will-change-transform [@media(hover:hover)_and_(pointer:fine)]:flex"
    >
      {label}
    </div>
  );
};
