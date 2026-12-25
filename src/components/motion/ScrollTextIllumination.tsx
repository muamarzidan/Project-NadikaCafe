"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

export interface TextIlluminationSegment {
  text: string;
  accent?: boolean;
};

interface ScrollTextIlluminationProps {
  segments: readonly TextIlluminationSegment[];
  className?: string;
  dimOpacity?: number;
};

/**
 * S1 — Scroll-Scrubbed Text Illumination (Default Pillar v2).
 * Words progressively illuminate 1:1 with scroll position (scrub: true),
 * reverse smoothly when scrolling back up, and render at full opacity
 * immediately when prefers-reduced-motion is enabled.
 */
export function ScrollTextIllumination({
  segments,
  className = "",
  dimOpacity = 0.22,
}: ScrollTextIlluminationProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  const fullPlainText = segments.map((seg) => seg.text).join(" ");

  const wordTokens = segments.flatMap((seg) =>
    seg.text
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, accent: Boolean(seg.accent) }))
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const words = gsap.utils.toArray<HTMLElement>("[data-scrub-word]");
        if (words.length === 0) return;

        gsap.set(words, { opacity: dimOpacity });

        gsap.to(words, {
          opacity: 1,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            end: "bottom 42%",
            scrub: true,
          },
        });
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [dimOpacity]);

  return (
    <p
      ref={containerRef}
      aria-label={fullPlainText}
      className={`type-statement font-serif font-medium text-[#F4EFE6] ${className}`}
    >
      {wordTokens.map((token, index) => (
        <span
          key={`${token.word}-${index}`}
          data-scrub-word
          aria-hidden="true"
          className={`mr-[0.26em] inline-block will-change-[opacity] ${
            token.accent ? "type-italic-accent text-[#E5A052]" : ""
          }`}
        >
          {token.word}
        </span>
      ))}
    </p>
  );
};
