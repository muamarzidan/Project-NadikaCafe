"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";

import { NADIKA_CONFIG } from "@/config/nadika";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { CloudSweepLayer } from "@/components/ui/CloudSweepLayer";
import { MistOverlay } from "@/components/ui/MistOverlay";
import { SafeImage } from "@/components/ui/SafeImage";
import { triggerTactileRipple } from "@/lib/motion";


gsap.registerPlugin(ScrollTrigger);


export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mouseLayerRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  const taglineParts = NADIKA_CONFIG.brand.tagline.includes(",")
    ? [
        `${NADIKA_CONFIG.brand.tagline.split(",")[0]},`,
        NADIKA_CONFIG.brand.tagline.split(",").slice(1).join(",").trim(),
      ]
    : [NADIKA_CONFIG.brand.tagline];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const heroLines = gsap.utils.toArray<HTMLElement>("[data-hero-line]");
        const heroReveals = gsap.utils.toArray<HTMLElement>("[data-hero-reveal]");

        gsap.fromTo(
          heroLines,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.56,
            stagger: 0.08,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "transform",
          }
        );

        gsap.fromTo(
          heroReveals,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.46,
            stagger: 0.06,
            delay: 0.08,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "transform",
          }
        );

        if (heroLines.length > 0) {
          ScrollTrigger.create({
            trigger: section,
            start: "top 80%",
            end: "bottom 10%",
            onEnterBack: () => {
              gsap.fromTo(
                heroLines,
                { yPercent: -85, opacity: 0 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.48,
                  stagger: 0.05,
                  ease: "power3.out",
                  overwrite: "auto",
                  clearProps: "transform",
                }
              );
            },
            onLeave: () => {
              gsap.killTweensOf(heroLines);
              gsap.set(heroLines, { yPercent: -85, opacity: 0 });
            },
          });
        }

        // S2 — Weighted scroll-scrubbed hero depth separation (background expands while copy lifts softly)
        const heroScrub = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.45,
          },
        });

        heroScrub
          .to(
            "[data-hero-bg]",
            {
              scale: 1.12,
              yPercent: 7,
              ease: "none",
            },
            0
          )
          .to(
            "[data-hero-copy]",
            {
              yPercent: -14,
              opacity: 0.14,
              ease: "none",
            },
            0
          );
      }, section);

      return () => ctx.revert();
    });

    // Whisper desktop mouse parallax (±7px) gated strictly to fine pointers
    mm.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const layer = mouseLayerRef.current;
        if (!layer) return;

        const xTo = gsap.quickTo(layer, "x", {
          duration: 0.9,
          ease: "power2.out",
        });
        const yTo = gsap.quickTo(layer, "y", {
          duration: 0.9,
          ease: "power2.out",
        });

        const handleMouseMove = (event: MouseEvent) => {
          const rect = section.getBoundingClientRect();
          const normX = (event.clientX - rect.left) / rect.width - 0.5;
          const normY = (event.clientY - rect.top) / rect.height - 0.5;
          xTo(-normX * 14);
          yTo(-normY * 10);
        };

        const handleMouseLeave = () => {
          xTo(0);
          yTo(0);
        };

        section.addEventListener("mousemove", handleMouseMove);
        section.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          section.removeEventListener("mousemove", handleMouseMove);
          section.removeEventListener("mouseleave", handleMouseLeave);
          gsap.set(layer, { clearProps: "x,y" });
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32 lg:justify-center lg:pb-24 lg:pt-28"
    >
      {/* Full-bleed background photo: lower-right Nadika cup & center sunset */}
      <div
        data-hero-bg
        className="absolute inset-0 z-0 will-change-transform"
        aria-hidden="true"
      >
        <div
          ref={mouseLayerRef}
          className="absolute -inset-3 will-change-transform"
        >
          <SafeImage
            src="/images/hero-senja-cup.jpg"
            alt="Gelas kopi NADIKA di atas meja kayu menghadap matahari terbenam di Dandenong Ranges, Melbourne"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover object-[72%_64%] sm:object-[64%_58%] lg:object-center"
          />
        </div>
      </div>

      {/* Warm golden-dusk scrims keeping sunset amber & lower-right Nadika cup luminous */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#171211]/68 via-[#261912]/16 to-[#342217]/92 lg:via-[#261912]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#1E1410]/82 via-[#291B14]/42 to-transparent lg:w-[76%]"
      />
      {/* Subtle golden sun aura enhancement */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_55%_42%_at_54%_48%,rgba(229,160,82,0.16),transparent_70%)]"
      />

      {/* Subtle 35mm editorial viewfinder registration corners (desktop only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 inset-y-24 z-[3] hidden lg:block"
      >
        <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-[#F4EFE6]/22" />
        <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-[#F4EFE6]/22" />
        <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-[#F4EFE6]/22" />
        <span className="absolute right-0 bottom-0 h-5 w-5 border-r border-b border-[#F4EFE6]/22" />
      </div>

      {/* 2 drifting hill mist layers */}
      <MistOverlay />

      {/* Main editorial copy anchored left in fluid container */}
      <div data-hero-copy className="nadika-container relative z-10 will-change-transform">
        <div className="max-w-xl lg:max-w-2xl">
          <p
            data-hero-reveal
            className="text-xs font-medium tracking-[0.18em] text-[#F4EFE6]/82 uppercase sm:text-[13px]"
          >
            {NADIKA_CONFIG.brand.eyebrow}
          </p>

          <h1 className="type-display mt-4 font-serif font-medium text-[#F4EFE6]">
            {taglineParts.map((line, index) => {
              const lowerLine = line.toLowerCase();
              const senjaIdx = lowerLine.indexOf("senja");
              return (
                <span key={index} className="block overflow-hidden pb-1">
                  <span data-hero-line className="block will-change-transform">
                    {senjaIdx >= 0 ? (
                      <>
                        {line.slice(0, senjaIdx)}
                        <em className="type-italic-accent text-[#F5C582]">
                          {line.slice(senjaIdx, senjaIdx + 5)}
                        </em>
                        {line.slice(senjaIdx + 5)}
                      </>
                    ) : (
                      line
                    )}
                  </span>
                </span>
              );
            })}
          </h1>

          <p
            data-hero-reveal
            className="mt-3 font-hand text-2xl font-medium text-[#E5A052] sm:text-3xl"
          >
            {NADIKA_CONFIG.brand.hashtag}
          </p>

          <p
            data-hero-reveal
            className="mt-4 max-w-lg text-sm leading-relaxed text-[#F4EFE6]/88 sm:text-base"
          >
            Kopi hangat, makanan dapur rumahan, dan pemandangan langit sore
            Melbourne dari teras kayu di atas perbukitan.
          </p>

          <div
            data-hero-reveal
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={() => scrollTo("#lokasi", -72)}
              onPointerDown={triggerTactileRipple}
              className="btn-nadika-primary inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              <CloudSweepLayer />
              <MapPin className="relative z-10 h-4 w-4" strokeWidth={1.5} />
              <span className="relative z-10">Arahkan ke Nadika</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo("#menu", -72)}
              onPointerDown={triggerTactileRipple}
              className="group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#F4EFE6]/38 bg-[#1D1410]/40 px-6 py-3.5 text-sm font-medium text-[#F4EFE6] backdrop-blur-sm transition-all duration-200 hover:border-[#E5A052] hover:bg-[#1D1410]/60 hover:text-[#E5A052] active:scale-[0.97]"
            >
              <span>Lihat Menu</span>
              <ArrowRight
                className="h-4 w-4 rotate-45 transition-transform duration-300 ease-out group-hover:rotate-90"
                strokeWidth={1.5}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <button
        type="button"
        onClick={() => scrollTo("#cerita", -64)}
        data-hero-reveal
        aria-label="Gulir ke bagian cerita Nadika"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 cursor-pointer items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-[#F4EFE6]/75 uppercase transition-colors hover:text-[#E5A052] sm:inline-flex"
      >
        <span>Gulir ke bawah</span>
        <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </section>
  );
};
