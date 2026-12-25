"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Expand,
  Instagram,
  LayoutGrid,
} from "lucide-react";

import { NADIKA_CONFIG, type GalleryItem } from "@/config/nadika";
import { CloudSweepLayer } from "@/components/ui/CloudSweepLayer";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { Magnetic } from "@/components/ui/Magnetic";
import { SafeImage } from "@/components/ui/SafeImage";
import {
  bindBidirectionalReveal,
  navigateWithTransition,
  triggerTactileRipple,
} from "@/lib/motion";


gsap.registerPlugin(ScrollTrigger);

function getFilmstripWidthClass(width: GalleryItem["filmstripWidth"]): string {
  if (width === "wide") return "w-[84vw] sm:w-[460px] lg:w-[540px]";
  if (width === "compact") return "w-[74vw] sm:w-[320px] lg:w-[360px]";
  return "w-[78vw] sm:w-[390px] lg:w-[440px]";
};

function TikTokIcon({ className = "h-6 w-6" }: { className?: string; }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
};

export function GallerySocialSection() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const railProgressRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    hasMoved: false,
  });

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const gallery = NADIKA_CONFIG.gallery;

  const updateRailMetrics = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    if (maxScroll <= 0) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      if (railProgressRef.current) {
        railProgressRef.current.style.transform = "scaleX(1)";
      }
      return;
    }
    setCanScrollLeft(rail.scrollLeft > 12);
    setCanScrollRight(rail.scrollLeft < maxScroll - 12);
    if (railProgressRef.current) {
      const ratio = Math.min(1, Math.max(0.08, rail.scrollLeft / maxScroll));
      railProgressRef.current.style.transform = `scaleX(${ratio})`;
    }
  }, []);

  useEffect(() => {
    updateRailMetrics();
    window.addEventListener("resize", updateRailMetrics);
    return () => window.removeEventListener("resize", updateRailMetrics);
  }, [updateRailMetrics]);

  // Editorial bidirectional staggered scroll entrance
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        bindBidirectionalReveal(section, "[data-gallery-reveal]", {
          duration: 0.56,
          stagger: 0.07,
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const scrollRailBy = (direction: "prev" | "next") => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.max(rail.clientWidth * 0.65, 340);
    rail.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail) return;
    dragStateRef.current = {
      isDown: true,
      startX: event.pageX - rail.offsetLeft,
      scrollLeft: rail.scrollLeft,
      hasMoved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail || !dragStateRef.current.isDown) return;
    const x = event.pageX - rail.offsetLeft;
    const walk = x - dragStateRef.current.startX;
    if (Math.abs(walk) > 6) {
      dragStateRef.current.hasMoved = true;
    }
    rail.scrollLeft = dragStateRef.current.scrollLeft - walk * 1.15;
  };

  const endDrag = () => {
    dragStateRef.current.isDown = false;
    setIsDragging(false);
  };

  const handleCardClick = (index: number) => {
    if (dragStateRef.current.hasMoved) {
      dragStateRef.current.hasMoved = false;
      return;
    }
    setLightboxIndex(index);
  };

  return (
    <section
      id="galeri"
      data-band="dusk"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#211612] via-[#2A1C15] to-[#1D1613] py-24 text-[#F4EFE6] sm:py-32"
    >
      {/* Warm golden sunset glow & subtle drifting dusk cloud */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 h-[380px] w-[780px] -translate-x-1/2 rounded-full bg-[#D98A42]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="animate-cloud-mid pointer-events-none absolute top-12 left-8 w-[360px] opacity-[0.06] sm:w-[520px]"
      >
        <svg viewBox="0 0 540 160" fill="none" className="h-auto w-full">
          <path
            d="M36 130C15 130 0 116 0 98C0 81 14 68 33 67C44 40 72 22 106 22C134 22 158 35 172 54C184 45 200 40 218 40C248 40 274 59 283 84C295 77 310 73 326 73C359 73 386 95 392 122C402 117 413 114 426 114C456 114 480 123 498 130H36Z"
            fill="#F4EFE6"
          />
        </svg>
      </div>

      {/* Header & Horizontal Controls */}
      <div data-gallery-reveal className="nadika-container relative z-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#E5A052] uppercase">
              Galeri &amp; Sudut Foto
            </p>
            <h2 className="type-h2 mt-3 font-serif font-medium text-[#F4EFE6]">
              Sudut tenang di{" "}
              <em className="type-italic-accent text-[#F5C582]">
                Dandenong Ranges
              </em>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#D2C7B9] sm:text-[15px]">
              Geser ke kanan untuk menyusuri potret asli senja serta kopi &amp;
              minuman Nadika.
            </p>
          </div>

          {/* Right: Gallery page CTA + Horizontal Arrow Controls */}
          <div className="flex items-center justify-between gap-4 sm:justify-start">
            <Link
              href="/galeri"
              onClick={(event) => {
                event.preventDefault();
                navigateWithTransition(() => router.push("/galeri"));
              }}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E5A052]/35 bg-[#1D1410]/50 px-4 py-2.5 text-xs font-semibold tracking-wide text-[#F4EFE6] transition-colors duration-300 hover:border-[#E5A052] hover:bg-[#D98A42] hover:text-[#1D1410]"
            >
              <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Lihat Semua</span>
            </Link>

            <div className="flex items-center gap-2">
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollRailBy("prev")}
                  disabled={!canScrollLeft}
                  aria-label="Geser galeri ke kiri"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/16 bg-[#1D1410]/65 text-[#F4EFE6] transition-colors hover:border-[#E5A052] hover:text-[#E5A052] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollRailBy("next")}
                  disabled={!canScrollRight}
                  aria-label="Geser galeri ke kanan"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/16 bg-[#1D1410]/65 text-[#F4EFE6] transition-colors hover:border-[#E5A052] hover:text-[#E5A052] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Editorial Filmstrip (Minimal: Photo, Number, Category, Time) */}
      <div data-gallery-reveal className="relative z-10 mt-10">
        <div
          ref={railRef}
          onScroll={updateRailMetrics}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          className={`no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-[clamp(1.25rem,5vw,5.5rem)] scroll-px-[clamp(1.25rem,5vw,5.5rem)] pb-4 pt-2 sm:gap-6 ${
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
        >
          {gallery.map((item, index) => (
            <button
              key={item.id}
              type="button"
              data-cursor-label="Lihat"
              onClick={() => handleCardClick(index)}
              aria-label={`Lihat foto ${String(index + 1).padStart(2, "0")} — ${item.moodLabel} (${item.timeHint})`}
              className={`group relative h-[330px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-2xl border border-[#F4EFE6]/12 bg-[#1B1310] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A052] sm:h-[400px] lg:h-[440px] ${getFilmstripWidthClass(
                item.filmstripWidth
              )}`}
            >
              <SafeImage
                src={item.src}
                alt={item.alt}
                fill
                draggable={false}
                sizes="(max-width: 640px) 84vw, 540px"
                className="pointer-events-none object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1A120E]/75 via-transparent to-[#1A120E]/20 opacity-85 transition-opacity duration-300 group-hover:opacity-95"
              />

              {/* Top pill: Number + Category only */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-[#F4EFE6]/16 bg-[#1D1410]/68 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#F4EFE6]/92 uppercase tabular-nums backdrop-blur-sm">
                <span className="text-[#E5A052]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="text-[#F4EFE6]/30">
                  &bull;
                </span>
                <span>{item.moodLabel}</span>
              </div>

              {/* Bottom bar: Time + Expand Icon only (no title, no caption, no area) */}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F4EFE6]/14 bg-[#1D1410]/60 px-3 py-1 text-xs font-medium tracking-[0.12em] text-[#F4EFE6]/90 tabular-nums backdrop-blur-sm">
                  <Clock
                    className="h-3.5 w-3.5 text-[#E5A052]"
                    strokeWidth={1.5}
                  />
                  <span>{item.timeHint}</span>
                </span>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F4EFE6]/22 bg-[#1D1410]/60 text-[#F4EFE6] backdrop-blur-sm transition-colors group-hover:border-[#E5A052] group-hover:text-[#E5A052]">
                  <Expand className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </div>
            </button>
          ))}

          {/* Closing Editorial Card: Jump to Full Gallery Detail Page */}
          <Link
            href="/galeri"
            data-cursor-label="Jelajahi"
            onClick={(event) => {
              event.preventDefault();
              navigateWithTransition(() => router.push("/galeri"));
            }}
            className="group relative flex h-[330px] w-[76vw] shrink-0 snap-start cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#E5A052]/30 bg-gradient-to-br from-[#352318] via-[#261913] to-[#1A120E] p-6 transition-all duration-300 hover:border-[#E5A052] sm:h-[400px] sm:w-[340px] sm:p-8 lg:h-[440px] lg:w-[370px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full border border-[#E5A052]/20 transition-transform duration-700 group-hover:scale-110"
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5A052]/30 bg-[#1D1410]/55 px-3 py-1 text-[11px] font-medium tracking-[0.14em] text-[#E5A052] uppercase">
                <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Gallery</span>
              </span>
              <span className="font-hand text-xl text-[#E5A052]">
                0{gallery.length} foto
              </span>
            </div>

            <div className="relative z-10">
              <h3 className="font-serif text-2xl leading-snug text-[#F4EFE6] sm:text-3xl">
                Lihat seluruh sudut dalam halaman galeri
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#D2C7B9] sm:text-sm">
                Jelajahi arsip foto Senja serta Kopi &amp; Minuman di Dandenong
                Ranges, Melbourne.
              </p>
              <span
                onPointerDown={triggerTactileRipple}
                className="btn-nadika-primary mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold tracking-wide"
              >
                <CloudSweepLayer />
                <span className="relative z-10">Jelajahi</span>
                <ArrowRight
                  className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </span>
            </div>
          </Link>
        </div>

        {/* Sleek GPU-only horizontal filmstrip progress hairline */}
        <div className="nadika-container mt-4">
          <div
            aria-hidden="true"
            className="h-[1.5px] w-full overflow-hidden rounded-full bg-[#F4EFE6]/12"
          >
            <div
              ref={railProgressRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#A83226] via-[#D98A42] to-[#E5A052] transition-transform duration-150 ease-out will-change-transform"
              style={{ transform: "scaleX(0.16)" }}
            />
          </div>
        </div>
      </div>

      {/* Social Showcase Strip: Instagram & TikTok (Clean Icons + Sibling Dimming) */}
      <div data-gallery-reveal className="nadika-container relative z-10 mt-14">
        <div className="border-t border-[#F4EFE6]/12 pt-12">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-2xl text-[#F4EFE6]">
              Ikuti keseharian Nadika
            </h3>
            <span className="hidden text-xs tracking-[0.16em] text-[#D2C7B9]/80 uppercase sm:inline">
              Update langit &amp; suasana bukit
            </span>
          </div>

          <div className="sibling-dim-group grid gap-5 md:grid-cols-2">
            {NADIKA_CONFIG.contact.socials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="sibling-dim-item group flex cursor-pointer items-center gap-4 rounded-2xl border border-[#F4EFE6]/12 bg-[#281C16]/85 p-4 transition-all duration-300 hover:border-[#E5A052]/55 hover:bg-[#31221B] sm:gap-5 sm:p-6"
              >
                <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-2xl border border-[#E5A052]/25 bg-[#1D1410]/75 text-[#E5A052] transition-colors duration-300 group-hover:border-[#E5A052] group-hover:bg-[#D98A42]/18 sm:h-16 sm:w-16">
                  {social.platform === "Instagram" ? (
                    <Instagram className="h-5 sm:h-7 w-5 sm:w-7" strokeWidth={1.5} />
                  ) : (
                    <TikTokIcon className="h-5 sm:h-7 w-5 sm:w-7" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-medium tracking-[0.16em] text-[#E5A052] uppercase">
                    {social.platform}
                  </span>
                  <p className="mt-1 truncate font-serif text-xl text-[#F4EFE6] sm:text-2xl">
                    {social.handle}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#D2C7B9] sm:text-sm">
                    {social.tagline}
                  </p>
                </div>

                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F4EFE6]/16 text-[#F4EFE6] transition-colors group-hover:border-[#E5A052] group-hover:bg-[#D98A42] group-hover:text-[#1D1410]">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <LightboxModal
        items={gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
};
