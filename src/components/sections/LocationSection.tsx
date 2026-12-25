"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertCircle,
  Check,
  Clock,
  Compass,
  Copy,
  MapPin,
  Mountain,
  Navigation,
} from "lucide-react";

import { NADIKA_CONFIG } from "@/config/nadika";
import { CloudSweepLayer } from "@/components/ui/CloudSweepLayer";
import { bindBidirectionalReveal, triggerTactileRipple } from "@/lib/motion";


gsap.registerPlugin(ScrollTrigger);

export function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        bindBidirectionalReveal(section, "[data-location-reveal]", {
          duration: 0.56,
          stagger: 0.08,
        });
      }, section);

      return () => ctx.revert();
    });

    return () => {
      mm.revert();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleCopyAddress = async () => {
    const address = NADIKA_CONFIG.location.fullAddress;
    let didCopy = false;

    try {
      await navigator.clipboard.writeText(address);
      didCopy = true;
    } catch {
      try {
        const textArea = document.createElement("textarea");
        textArea.value = address;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        didCopy = document.execCommand("copy");
        document.body.removeChild(textArea);
      } catch {
        didCopy = false;
      }
    }

    setCopyStatus(didCopy ? "success" : "error");
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(
      () => setCopyStatus("idle"),
      didCopy ? 2800 : 4800
    );
  };

  const copied = copyStatus === "success";

  return (
    <section
      id="lokasi"
      data-band="forest"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#1D1613] via-[#212B20] to-[#1B1512] py-24 text-[#F4EFE6] sm:py-32"
    >
      {/* Subtle organic botanical & warm sunset ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[360px] w-[520px] rounded-full bg-[#263325]/50 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[280px] w-[420px] rounded-full bg-[#D98A42]/10 blur-[110px]"
      />

      <div className="nadika-container relative z-10">
        <div data-location-reveal className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[#E5A052] uppercase">
            Lokasi &amp; Panduan Rute
          </p>
          <h2 className="type-h2 mt-3 font-serif font-medium text-[#F4EFE6]">
            Naik ke{" "}
            <em className="type-italic-accent text-[#F5C582]">
              Dandenong Ranges
            </em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#D2C7B9] sm:text-[15px]">
            Terletak di kawasan hijau Olinda, Dandenong Ranges, Melbourne. Di
            peta online, lokasi kami juga dikenal dengan nama{" "}
            <span className="text-[#F4EFE6]">
              {NADIKA_CONFIG.brand.mapAlias}
            </span>
            .
          </p>
          <div className="mt-5 inline-flex flex-wrap items-center gap-3 text-xs font-medium tracking-[0.12em] text-[#D2C7B9]/88 uppercase tabular-nums">
            <span className="inline-flex items-center gap-1.5 text-[#E5A052]">
              <Mountain className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>~540m mdpl</span>
            </span>
            <span aria-hidden="true" className="text-[#F4EFE6]/25">
              &bull;
            </span>
            <span>
              {NADIKA_CONFIG.location.coordinates.lat},{" "}
              {NADIKA_CONFIG.location.coordinates.lng}
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Styled Interactive Google Maps Embed */}
          <div data-location-reveal className="lg:col-span-7">
            <div className="nadika-map-container relative h-[360px] w-full overflow-hidden rounded-2xl border border-[#F4EFE6]/14 bg-[#1D1613] sm:h-[460px] lg:h-full lg:min-h-[480px]">
              <iframe
                title="Peta Lokasi NADIKA Coffee & Eatery — Dandenong Ranges, Olinda, Melbourne"
                src={NADIKA_CONFIG.location.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="nadika-map-frame h-full w-full border-0"
                allowFullScreen
              />

              <div className="pointer-events-none absolute top-4 left-4 rounded-full border border-[#F4EFE6]/16 bg-[#1D1410]/82 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-[#F4EFE6] backdrop-blur-md">
                {NADIKA_CONFIG.brand.mapAlias}
              </div>
              <div className="pointer-events-none absolute bottom-4 left-4 hidden rounded-full border border-[#F4EFE6]/14 bg-[#1D1410]/78 px-3 py-1 text-[11px] text-[#D2C7B9] backdrop-blur-md sm:block">
                Arahkan kursor ke peta untuk warna penuh
              </div>
            </div>
          </div>

          {/* Right Column: Visit Info Card */}
          <div
            data-location-reveal
            className="flex flex-col justify-between rounded-2xl border border-[#F4EFE6]/14 bg-gradient-to-b from-[#263325]/82 to-[#221814]/95 p-6 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-6">
              {/* Address block with inline Copy Icon right after Jawa Tengah 52273 */}
              <div>
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#E5A052] uppercase">
                  <MapPin className="h-4 w-4" strokeWidth={1.5} />
                  <span>Alamat Lengkap</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F4EFE6]/92 sm:text-[15px]">
                  {NADIKA_CONFIG.location.fullAddress}
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    aria-label={copied ? "Alamat tersalin" : "Salin alamat"}
                    title={copied ? "Alamat tersalin" : "Salin alamat"}
                    className="-my-2 -mr-2 ml-0.5 inline-flex h-11 w-11 translate-y-[1px] cursor-pointer items-center justify-center rounded-full text-[#D2C7B9] align-middle transition-colors hover:bg-[#F4EFE6]/10 hover:text-[#E5A052]"
                  >
                    {copied ? (
                      <Check
                        className="h-4 w-4 text-[#E5A052]"
                        strokeWidth={1.75}
                      />
                    ) : (
                      <Copy className="h-4 w-4" strokeWidth={1.5} />
                    )}
                  </button>
                </p>
              </div>

              <div className="h-px bg-[#F4EFE6]/12" />

              {/* Daily Opening Hours (clean editorial block without nested card border) */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#E5A052] uppercase">
                  <Clock className="h-4 w-4" strokeWidth={1.5} />
                  <span>Jam Operasional</span>
                </div>
                <div className="pt-0.5">
                  <p className="font-serif text-xl text-[#F4EFE6]">
                    {NADIKA_CONFIG.brand.openingHours.daysLabel}
                  </p>
                  <p className="mt-1 text-xs text-[#D2C7B9] tabular-nums sm:text-sm">
                    {NADIKA_CONFIG.brand.openingHours.hoursLabel}
                  </p>
                </div>
              </div>

              <div className="h-px bg-[#F4EFE6]/12" />

              {/* Route landmark note */}
              <div>
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#E5A052] uppercase">
                  <Compass className="h-4 w-4" strokeWidth={1.5} />
                  <span>Patokan Rute Melbourne</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#D2C7B9]">
                  {NADIKA_CONFIG.location.routeNote}
                </p>
              </div>
            </div>

            {/* Primary Directions CTA with organic cloud-wave hover */}
            <div className="mt-8 pt-2">
              <a
                href={NADIKA_CONFIG.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={triggerTactileRipple}
                className="btn-nadika-primary inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 py-4 text-sm font-semibold"
              >
                <CloudSweepLayer />
                <Navigation
                  className="relative z-10 h-4 w-4"
                  strokeWidth={1.5}
                />
                <span className="relative z-10">Buka Rute di Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copy feedback toast notification (problem + recovery when clipboard is blocked) */}
      <div
        suppressHydrationWarning
        role={copyStatus === "error" ? "alert" : "status"}
        aria-live={copyStatus === "error" ? "assertive" : "polite"}
        className={`fixed bottom-20 left-1/2 z-50 w-[min(92vw,420px)] -translate-x-1/2 transition-all duration-300 md:bottom-8 md:w-auto ${
          copyStatus !== "idle"
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <div
          className={`nadika-glass inline-flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-xs font-medium text-[#F4EFE6] shadow-lg shadow-black/30 sm:rounded-full ${
            copyStatus === "error"
              ? "border-[#E06C5A]/70"
              : "border-[#E5A052]/45"
          }`}
        >
          {copyStatus === "error" ? (
            <>
              <AlertCircle
                className="h-4 w-4 shrink-0 text-[#F28B7D]"
                strokeWidth={1.6}
              />
              <span>
                Browser memblokir salin otomatis. Blok teks alamat lalu salin
                manual, atau tekan Buka Rute di Google Maps.
              </span>
            </>
          ) : (
            <>
              <Check
                className="h-3.5 w-3.5 shrink-0 text-[#E5A052]"
                strokeWidth={1.75}
              />
              <span>Alamat Dandenong Ranges tersalin ke clipboard</span>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
