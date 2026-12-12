"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

export function MistOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const backMistRef = useRef<HTMLDivElement>(null);
  const frontMistRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (backMistRef.current) {
          gsap.to(backMistRef.current, {
            xPercent: -6,
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top top",
              end: "bottom top",
              scrub: 1.2,
            },
          });
        }

        if (frontMistRef.current) {
          gsap.to(frontMistRef.current, {
            xPercent: 8,
            yPercent: 18,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top top",
              end: "bottom top",
              scrub: 0.9,
            },
          });
        }
      }, container);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[46%] overflow-hidden"
    >
      {/* Back mist veil across distant valley */}
      <div
        ref={backMistRef}
        className="absolute -inset-x-[14%] bottom-[12%] h-[68%] opacity-45 will-change-transform"
      >
        <div className="animate-mist-slow h-full w-full">
          <svg
            viewBox="0 0 1440 360"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <defs>
              <linearGradient
                id="nadikaMistBack"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#F4EFE6" stopOpacity="0" />
                <stop offset="48%" stopColor="#E6D4BC" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#1A2228" stopOpacity="0" />
              </linearGradient>
              <filter id="nadikaMistBlur1">
                <feGaussianBlur stdDeviation="24" />
              </filter>
            </defs>
            <path
              d="M0,210 C220,145 430,245 690,185 C950,125 1170,220 1440,170 L1440,360 L0,360 Z"
              fill="url(#nadikaMistBack)"
              filter="url(#nadikaMistBlur1)"
            />
          </svg>
        </div>
      </div>

      {/* Front warmer mist drifting lower along hill treeline */}
      <div
        ref={frontMistRef}
        className="absolute -inset-x-[16%] bottom-0 h-[56%] opacity-55 will-change-transform"
      >
        <div className="animate-mist-reverse h-full w-full">
          <svg
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <defs>
              <linearGradient
                id="nadikaMistFront"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#D98A42" stopOpacity="0.06" />
                <stop offset="45%" stopColor="#F4EFE6" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#0D1B2A" stopOpacity="0.04" />
              </linearGradient>
              <filter id="nadikaMistBlur2">
                <feGaussianBlur stdDeviation="28" />
              </filter>
            </defs>
            <path
              d="M0,190 C280,240 520,130 820,190 C1060,235 1260,155 1440,185 L1440,320 L0,320 Z"
              fill="url(#nadikaMistFront)"
              filter="url(#nadikaMistBlur2)"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
