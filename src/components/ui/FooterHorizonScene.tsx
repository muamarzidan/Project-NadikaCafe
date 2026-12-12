"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

export function FooterHorizonScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const midRidgeRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (wordmarkRef.current) {
          gsap.fromTo(
            wordmarkRef.current,
            { yPercent: 100, opacity: 0.35 },
            {
              yPercent: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: scene,
                start: "top bottom",
                end: "bottom bottom",
                scrub: 1.1,
              },
            }
          );
        }

        if (sunRef.current) {
          gsap.fromTo(
            sunRef.current,
            { yPercent: 100 },
            {
              yPercent: -6,
              ease: "none",
              scrollTrigger: {
                trigger: scene,
                start: "top bottom",
                end: "bottom bottom",
                scrub: 1.2,
              },
            }
          );
        }

        if (midRidgeRef.current) {
          gsap.fromTo(
            midRidgeRef.current,
            { yPercent: 8 },
            {
              yPercent: 0,
              ease: "none",
              scrollTrigger: {
                trigger: scene,
                start: "top bottom",
                end: "bottom bottom",
                scrub: 1,
              },
            }
          );
        }
      }, scene);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={sceneRef}
      aria-hidden="true"
      className="relative mt-6 h-[245px] w-full overflow-hidden select-none sm:mt-10 sm:h-[300px] lg:h-[550px]"
    >
      {/* Warm golden-dusk horizon glow behind hills */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-[#3B2416]/55 via-[#D98A42]/10 to-transparent" />
      {/* Soft top edge feathering so glow never hard-clips against top boundary */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[7] h-8 bg-gradient-to-b from-[#1A1310] to-transparent" />

      {/* Setting golden sun resting in the valley saddle */}
      <div
        ref={sunRef}
        className="pointer-events-none absolute bottom-[44%] left-1/2 z-[1] -translate-x-1/2 will-change-transform sm:bottom-[50%]"
      >
        {/* Outer atmospheric sunset halo (compact on mobile, unchanged sm+) */}
        <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(229,160,82,0.38)_0%,rgba(217,138,66,0.14)_44%,transparent_68%)] sm:h-64 sm:w-64 sm:bg-[radial-gradient(circle,rgba(229,160,82,0.42)_0%,rgba(217,138,66,0.16)_46%,transparent_72%)]">
          {/* Crisp warm dusk sun disc */}
          <div className="h-12 w-12 rounded-full bg-gradient-to-b from-[#F5C582] via-[#E5A052] to-[#C86E34] opacity-85 shadow-[0_0_26px_rgba(229,160,82,0.38)] sm:h-24 sm:w-24 sm:shadow-[0_0_50px_rgba(229,160,82,0.45)]" />
        </div>
      </div>

      {/* Oversized editorial serif NADIKA watermark emerging behind the ridge */}
      <div
        ref={wordmarkRef}
        className="pointer-events-none absolute inset-x-0 bottom-[42%] z-[2] flex justify-center will-change-transform sm:bottom-[40%]"
      >
        <span
          className="font-serif italic tracking-[-0.03em] text-[#F4EFE6]/[0.16] sm:text-[#F4EFE6]/[0.11]"
          style={{ fontSize: "clamp(4.2rem, 16.5vw, 13.5rem)", lineHeight: 0.9 }}
        >
          Nadika
        </span>
      </div>

      {/* Slow-drifting dusk clouds gliding across the sunset sky (3 depth layers) */}
      <div className="animate-cloud-across pointer-events-none absolute top-5 left-[4%] z-[3] w-36 opacity-25 sm:top-6 sm:left-[6%] sm:w-72">
        <svg viewBox="0 0 320 90" fill="none" className="h-auto w-full">
          <path
            d="M24 74C10 74 0 65 0 54C0 43 10 35 23 34C30 18 48 8 70 8C89 8 106 17 116 30C125 24 136 21 148 21C170 21 188 35 194 52C204 47 215 44 228 44C251 44 270 57 278 74H24Z"
            fill="#F4EFE6"
          />
        </svg>
      </div>

      <div className="animate-cloud-mid pointer-events-none absolute top-14 right-[5%] z-[3] w-32 opacity-20 sm:top-24 sm:right-[8%] sm:w-64">
        <svg viewBox="0 0 280 80" fill="none" className="h-auto w-full">
          <path
            d="M18 66C8 66 0 58 0 49C0 40 8 33 19 32C26 17 42 8 62 8C79 8 94 16 103 28C111 23 122 20 133 20C153 20 169 32 175 47C184 43 195 40 207 40C227 40 245 52 252 66H18Z"
            fill="#E5A052"
          />
        </svg>
      </div>

      <div className="animate-cloud-slow pointer-events-none absolute top-[44%] left-[28%] z-[4] w-44 opacity-15 sm:top-[40%] sm:left-[34%] sm:w-80">
        <svg viewBox="0 0 360 90" fill="none" className="h-auto w-full">
          <path
            d="M20 74C8 74 0 66 0 56C0 47 9 40 21 39C31 24 52 14 78 14C102 14 123 23 136 37C148 31 163 27 180 27C208 27 232 40 241 56C255 51 271 48 289 48C316 48 339 59 352 74H20Z"
            fill="#F4EFE6"
          />
        </svg>
      </div>

      {/* Layer 1: Far misty Dandenong Ranges mountain ridge */}
      <svg
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[56%] w-full sm:h-[72%]"
      >
        <path
          d="M0,152 C140,108 270,136 420,96 C550,62 670,122 810,104 C965,84 1110,48 1265,92 C1345,114 1400,102 1440,94 L1440,260 L0,260 Z"
          fill="#35241B"
        />
      </svg>

      {/* Layer 2: Mid Bukit forest & organic pine treeline silhouette */}
      <svg
        ref={midRidgeRef}
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[46%] w-full will-change-transform sm:h-[58%]"
      >
        <path
          d="M0,145 L24,126 L42,138 L66,112 L88,132 L114,98 L138,128 L162,110 L190,134 L224,96 L252,126 L282,114 L318,142 C380,128 430,118 492,132 L520,106 L544,126 L574,98 L602,130 C670,142 748,146 824,134 L858,108 L884,128 L914,92 L944,124 L972,106 L1004,132 L1038,88 L1068,122 L1096,98 L1126,126 L1158,84 L1188,118 L1220,92 L1254,122 L1286,78 L1316,112 L1348,86 L1380,118 L1412,96 L1440,116 L1440,220 L0,220 Z"
          fill="#263325"
        />
      </svg>

      {/* Layer 3: Foreground deep espresso hill contour anchoring bottom of page */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-[30%] w-full sm:h-[36%]"
      >
        <path
          d="M0,96 C220,52 430,112 710,82 C980,52 1210,106 1440,66 L1440,160 L0,160 Z"
          fill="#120C09"
        />
      </svg>
    </div>
  );
};
