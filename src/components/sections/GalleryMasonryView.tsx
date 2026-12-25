"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import {
  Clock,
  Expand,
  MapPin,
  MessageCircle,
} from "lucide-react";

import {
  NADIKA_CONFIG,
  buildWhatsAppUrl,
  type GalleryItem,
  type GalleryMood,
} from "@/config/nadika";
import { CloudSweepLayer } from "@/components/ui/CloudSweepLayer";
import { LightboxModal } from "@/components/ui/LightboxModal";
import { SafeImage } from "@/components/ui/SafeImage";
import { bindOpticalRackFocus, triggerTactileRipple } from "@/lib/motion";


type MoodFilter = "semua" | GalleryMood;

function getMasonryAspectClass(aspect: GalleryItem["masonryAspect"]): string {
  switch (aspect) {
    case "tall":
      return "aspect-[4/5]";
    case "square":
      return "aspect-square";
    case "classic":
      return "aspect-[4/3]";
    case "wide":
    default:
      return "aspect-[16/10]";
  }
};

export function GalleryMasonryView() {
  const [activeMood, setActiveMood] = useState<MoodFilter>("semua");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredItems = useMemo(() => {
    if (activeMood === "semua") return NADIKA_CONFIG.gallery;
    return NADIKA_CONFIG.gallery.filter((item) => item.mood === activeMood);
  }, [activeMood]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-masonry-card]",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          stagger: { amount: 0.28 },
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      // S7 — 35mm film lens optical rack-focus on scroll
      bindOpticalRackFocus("[data-rack-focus]");
    }, grid);

    return () => ctx.revert();
  }, [activeMood]);

  const waUrl = buildWhatsAppUrl(
    NADIKA_CONFIG.contact.templates.reservationDefault
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#2A1C15] via-[#211612] to-[#1A1310] pb-24 pt-28 text-[#F4EFE6] sm:pt-36">
      {/* Warm golden dusk radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[860px] -translate-x-1/2 rounded-full bg-[#D98A42]/16 blur-[130px]"
      />

      <div className="nadika-container relative z-10">
        <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-hand text-2xl text-[#E5A052]">
              {NADIKA_CONFIG.brand.hashtag}
            </p>
            <h1 className="type-display mt-2 font-serif font-medium text-[#F4EFE6]">
              Arsip Langit &amp; Sudut{" "}
              <em className="type-italic-accent text-[#F5C582]">
                Dandenong Ranges
              </em>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#D2C7B9] sm:text-base">
              Seluruh potret asli dari teras kayu, kabut pepohonan Olinda, dan
              cahaya sore Melbourne.
            </p>
          </div>

          {/* Mood Filter Pills: Semua, Senja, Kopi & Minuman */}
          <div
            role="tablist"
            aria-label="Filter kategori galeri"
            className="inline-flex w-fit flex-wrap items-center gap-2"
          >
            {NADIKA_CONFIG.galleryMoods.map((mood) => {
              const active = activeMood === mood.id;
              return (
                <button
                  key={mood.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveMood(mood.id);
                    setLightboxIndex(null);
                  }}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 ${
                    active
                      ? "border-[#A83226] bg-[#A83226] text-[#F4EFE6]"
                      : "border-[#F4EFE6]/16 bg-[#1D1410]/55 text-[#D2C7B9] hover:border-[#E5A052]/60 hover:text-[#F4EFE6]"
                  }`}
                >
                  {mood.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* True Masonry Layout — Minimal Cards: Image, Number, Category, Time only */}
        <div
          ref={gridRef}
          className="mt-12 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3"
        >
          {filteredItems.map((item, index) => (
            <article
              key={item.id}
              data-masonry-card
              className="break-inside-avoid overflow-hidden rounded-2xl border border-[#F4EFE6]/12 bg-[#261A14]/85 transition-colors duration-300 hover:border-[#E5A052]/45"
            >
              <button
                type="button"
                data-cursor-label="Lihat"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Lihat foto ${String(index + 1).padStart(2, "0")} — ${item.moodLabel} (${item.timeHint})`}
                className="group relative block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A052]"
              >
                <div
                  data-rack-focus
                  className={`relative w-full overflow-hidden bg-[#1A120E] will-change-transform ${getMasonryAspectClass(
                    item.masonryAspect
                  )}`}
                >
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1A120E]/75 via-transparent to-[#1A120E]/15 opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />

                  {/* Top-left Number + Category pill */}
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-full border border-[#F4EFE6]/16 bg-[#1D1410]/70 px-3 py-1 text-[11px] font-medium tracking-[0.14em] text-[#F4EFE6]/92 uppercase tabular-nums backdrop-blur-sm">
                    <span className="text-[#E5A052]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="text-[#F4EFE6]/30">
                      &bull;
                    </span>
                    <span>{item.moodLabel}</span>
                  </span>

                  {/* Top-right expand button */}
                  <span className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EFE6]/20 bg-[#1D1410]/65 text-[#F4EFE6] backdrop-blur-sm transition-colors group-hover:border-[#E5A052] group-hover:text-[#E5A052]">
                    <Expand className="h-4 w-4" strokeWidth={1.5} />
                  </span>

                  {/* Bottom minimal time bar */}
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[#F4EFE6]/90 tabular-nums">
                      <Clock
                        className="h-3.5 w-3.5 text-[#E5A052]"
                        strokeWidth={1.5}
                      />
                      <span>{item.timeHint}</span>
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>

        {/* Bottom visit CTA card */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#F4EFE6]/12 bg-gradient-to-r from-[#2D1E17] via-[#263325]/65 to-[#221712] p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="font-hand text-2xl text-[#E5A052]">
              Setinggi awan senja, Setenang sore di Nadika.
            </p>
            <h2 className="mt-1 font-serif text-2xl text-[#F4EFE6] sm:text-3xl">
              Sampai bertemu di teras kayu sebelum{" "}
              <em className="type-italic-accent text-[#F5C582]">
                matahari turun
              </em>
            </h2>
            <p className="mt-2 text-sm text-[#D2C7B9]">
              {NADIKA_CONFIG.brand.openingHours.combinedLabel}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={NADIKA_CONFIG.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F4EFE6]/25 px-5 py-3 text-xs font-semibold text-[#F4EFE6] transition-colors hover:border-[#E5A052] hover:text-[#E5A052]"
            >
              <MapPin className="h-4 w-4 text-[#E5A052]" strokeWidth={1.5} />
              <span>Buka Rute Maps</span>
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onPointerDown={triggerTactileRipple}
              className="btn-nadika-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold"
            >
              <CloudSweepLayer />
              <MessageCircle
                className="relative z-10 h-4 w-4"
                strokeWidth={1.5}
              />
              <span className="relative z-10">Reservasi via WA</span>
            </a>
          </div>
        </div>
      </div>

      <LightboxModal
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </main>
  );
};
