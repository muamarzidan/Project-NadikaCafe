"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Loader2,
  MessageCircle,
  Users,
} from "lucide-react";

import { NADIKA_CONFIG, buildWhatsAppUrl } from "@/config/nadika";
import { CloudSweepLayer } from "@/components/ui/CloudSweepLayer";
import { SafeImage } from "@/components/ui/SafeImage";
import {
  bindBidirectionalReveal,
  triggerCelebrationBurst,
  triggerTactileRipple,
} from "@/lib/motion";


gsap.registerPlugin(ScrollTrigger);

const GUEST_OPTIONS = ["2 Orang", "3–5 Orang", "6+ Orang"] as const;
const PURPOSE_OPTIONS = [
  {
    value: "Reservasi Meja Sore",
    hint: "Amankan kursi kayu sebelum matahari turun",
  },
  {
    value: "Tanya Promo & Menu",
    hint: "Info promo yang berlaku & pilihan menu lengkap",
  },
] as const;

type PurposeValue = (typeof PURPOSE_OPTIONS)[number]["value"];

const ARRIVAL_TIMES = [
  "13.00 AEST",
  "14.30 AEST",
  "16.00 AEST (Golden Hour)",
  "17.00 AEST (Sunset)",
  "Malam (Setelah 18.30 AEST)",
] as const;

export function ReservationSection() {
  const [name, setName] = useState("");
  const [guests, setGuests] =
    useState<(typeof GUEST_OPTIONS)[number]>("2 Orang");
  const [purpose, setPurpose] = useState<PurposeValue>("Reservasi Meja Sore");
  const [arrivalTime, setArrivalTime] = useState<string>(
    "16.00 AEST (Golden Hour)"
  );
  const [timeDropdownOpen, setTimeDropdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<
    | { status: "idle"; url: string; message: string; }
    | { status: "success"; url: string; message: string; }
    | { status: "blocked"; url: string; message: string; }
  >({ status: "idle", url: "", message: "" });
  const [toastVisible, setToastVisible] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const submitBtnRef = useRef<HTMLButtonElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        bindBidirectionalReveal(section, "[data-reservation-reveal]", {
          duration: 0.6,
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

  useEffect(() => {
    if (!timeDropdownOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setTimeDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setTimeDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [timeDropdownOpen]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim() || "Pengunjung Nadika";
    const lines =
      purpose === "Reservasi Meja Sore"
        ? [
            `Halo NADIKA Coffee & Eatery,`,
            `Saya ${trimmedName} ingin reservasi meja sore untuk ${guests}.`,
            `Perkiraan jam kedatangan: ${arrivalTime}.`,
            `Mohon info ketersediaan tempat di Dandenong Ranges, Olinda ya. Terima kasih.`,
          ]
        : [
            `Halo NADIKA Coffee & Eatery,`,
            `Saya ${trimmedName} (rencana datang ${guests}, sekitar ${arrivalTime}) mau tanya info promo terbaru serta daftar menunya ya. Terima kasih.`,
          ];

    const url = buildWhatsAppUrl(lines.join("\n"));

    // Stage 1: Crisp preparation & tactile loading feedback
    setIsSubmitting(true);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    await new Promise((resolve) =>
      window.setTimeout(resolve, prefersReduced ? 60 : 340)
    );

    const popup = window.open(url, "_blank", "noopener,noreferrer");
    setIsSubmitting(false);

    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }

    if (popup) {
      // Stage 2 & 3: Celebration burst + SVG checkmark draw + accessible toast
      setSubmitState({
        status: "success",
        url,
        message: `Pesan untuk ${trimmedName} (${guests}, ${arrivalTime}) sudah dibuka di WhatsApp.`,
      });
      triggerCelebrationBurst(submitBtnRef.current);
    } else {
      // Explicit problem + concrete recovery step when browser blocks popup
      setSubmitState({
        status: "blocked",
        url,
        message:
          "Tab WhatsApp tertahan pemblokir pop-up browser. Izinkan pop-up atau klik tombol Buka WhatsApp Langsung di bawah.",
      });
    }

    setToastVisible(true);
    toastTimerRef.current = window.setTimeout(
      () => setToastVisible(false),
      popup ? 4400 : 6000
    );
  };

  return (
    <section
      id="reservasi"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1A1310] pb-20 pt-52 text-[#F4EFE6] sm:pb-24 sm:pt-64 lg:pb-28 lg:pt-80"
    >
      {/* Background silhouette sky framed cleanly at top so baked-in white logo breathes */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <SafeImage
          src="/images/logo-silhouette-sky.jpg"
          alt="Langit petang Dandenong Ranges dengan siluet pepohonan dan logo NADIKA"
          fill
          sizes="100vw"
          className="object-cover object-[50%_14%]"
        />
      </div>

      {/* Warm espresso-amber vertical scrim preserving top silhouette logo & melting into Footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#1B1512]/55 via-[#241812]/28 to-[#1A1310]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[64%] bg-gradient-to-t from-[#1A1310] via-[#1A1310]/88 to-transparent"
      />

      <div className="nadika-container relative z-10">
        {/* Fluid 2-Column Editorial Reservation Card (single hairline elevation) */}
        <div
          data-reservation-reveal
          className="rounded-3xl border border-[#F4EFE6]/16 bg-[#1E1511]/88 p-6 backdrop-blur-md sm:p-10 lg:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left column: Editorial copy & hours */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.2em] text-[#E5A052] uppercase">
                05 &bull; Reservasi &amp; Info Promo
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.14] font-medium tracking-[-0.02em] text-[#F4EFE6] sm:text-4xl lg:text-[2.65rem]">
                Amankan kursi soremu sebelum matahari turun
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#D2C7B9] sm:text-[15px]">
                Mau duduk bareng teman, keluarga, atau pasangan sambil menikmati
                langit sore di Dandenong Ranges? Kabari kami lewat WhatsApp.
              </p>

              <div className="mt-8 border-t border-[#F4EFE6]/12 pt-6">
                <p className="text-xs font-medium tracking-[0.14em] text-[#E5A052] uppercase">
                  {NADIKA_CONFIG.brand.openingHours.daysLabel}
                </p>
                <p className="mt-1 font-serif text-xl text-[#F4EFE6]">
                  {NADIKA_CONFIG.brand.openingHours.hoursLabel}
                </p>
              </div>
            </div>

            {/* Right column: Interactive WA Message Builder Form */}
            <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-7">
              {/* Accessible Radio Group: Tujuan Pesan */}
              <fieldset>
                <legend className="block text-xs font-medium tracking-[0.14em] text-[#D2C7B9] uppercase">
                  Tujuan Pesan
                </legend>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                  {PURPOSE_OPTIONS.map((option) => {
                    const active = purpose === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`group flex cursor-pointer items-start gap-3.5 rounded-xl border px-4 py-3.5 transition-all duration-200 ${
                          active
                            ? "border-[#E5A052] bg-[#A83226]/20 text-[#F4EFE6]"
                            : "border-[#F4EFE6]/14 bg-[#2A1D17]/60 text-[#D2C7B9] hover:border-[#F4EFE6]/32 hover:text-[#F4EFE6]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="reservation-purpose"
                          value={option.value}
                          checked={active}
                          onChange={() => setPurpose(option.value)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            active
                              ? "border-[#E5A052] bg-[#A83226]/30"
                              : "border-[#F4EFE6]/35 group-hover:border-[#E5A052]/70"
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full bg-[#E5A052] transition-transform duration-200 ${
                              active ? "scale-100" : "scale-0"
                            }`}
                          />
                        </span>

                        <span className="block">
                          <span className="block text-sm font-medium text-[#F4EFE6]">
                            {option.value}
                          </span>
                          <span className="mt-0.5 block text-[11px] leading-relaxed text-[#D2C7B9]/80">
                            {option.hint}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Name + Custom Editorial Arrival Time Dropdown */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="nadika-guest-name"
                    className="block text-xs font-medium tracking-[0.14em] text-[#D2C7B9] uppercase"
                  >
                    Nama Kamu
                  </label>
                  <input
                    id="nadika-guest-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Contoh: Raka / Nadia"
                    className="mt-2.5 w-full rounded-xl border border-[#F4EFE6]/16 bg-[#2A1D17]/80 px-4 py-3 text-sm text-[#F4EFE6] placeholder:text-[#D2C7B9]/65 focus:border-[#E5A052] focus:outline-none"
                  />
                </div>

                {/* Custom Dropdown with Editorial Chevron Icon */}
                <div ref={dropdownRef} className="relative">
                  <span
                    id="nadika-arrival-label"
                    className="flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-[#D2C7B9] uppercase"
                  >
                    <Clock
                      className="h-3.5 w-3.5 text-[#E5A052]"
                      strokeWidth={1.5}
                    />
                    <span>Perkiraan Jam Datang</span>
                  </span>

                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={timeDropdownOpen}
                    aria-labelledby="nadika-arrival-label"
                    onClick={() => setTimeDropdownOpen((prev) => !prev)}
                    className={`mt-2.5 flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm text-[#F4EFE6] transition-colors ${
                      timeDropdownOpen
                        ? "border-[#E5A052] bg-[#2D1F18]"
                        : "border-[#F4EFE6]/16 bg-[#2A1D17]/80 hover:border-[#F4EFE6]/32"
                    }`}
                  >
                    <span className="truncate">{arrivalTime}</span>
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F4EFE6]/8 text-[#E5A052]">
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          timeDropdownOpen ? "rotate-180" : "rotate-0"
                        }`}
                        strokeWidth={1.75}
                      />
                    </span>
                  </button>

                  {timeDropdownOpen && (
                    <ul
                      role="listbox"
                      aria-labelledby="nadika-arrival-label"
                      className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-[#E5A052]/30 bg-[#231813] p-1.5 shadow-2xl shadow-black/60 backdrop-blur-md"
                    >
                      {ARRIVAL_TIMES.map((time) => {
                        const selected = arrivalTime === time;
                        return (
                          <li key={time} role="option" aria-selected={selected}>
                            <button
                              type="button"
                              onClick={() => {
                                setArrivalTime(time);
                                setTimeDropdownOpen(false);
                              }}
                              className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors ${
                                selected
                                  ? "bg-[#A83226]/25 font-medium text-[#F4EFE6]"
                                  : "text-[#D2C7B9] hover:bg-[#F4EFE6]/8 hover:text-[#F4EFE6]"
                              }`}
                            >
                              <span>{time}</span>
                              {selected && (
                                <Check
                                  className="h-4 w-4 text-[#E5A052]"
                                  strokeWidth={1.75}
                                />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              {/* Guest count quick chips */}
              <div>
                <span className="flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-[#D2C7B9] uppercase">
                  <Users
                    className="h-3.5 w-3.5 text-[#E5A052]"
                    strokeWidth={1.5}
                  />
                  <span>Jumlah Orang</span>
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {GUEST_OPTIONS.map((option) => {
                    const active = guests === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setGuests(option)}
                        className={`cursor-pointer rounded-full border px-5 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 sm:text-sm ${
                          active
                            ? "border-[#A83226] bg-[#A83226] text-[#F4EFE6]"
                            : "border-[#F4EFE6]/16 bg-[#2A1D17]/60 text-[#D2C7B9] hover:border-[#E5A052]/65 hover:text-[#F4EFE6]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit button with tactile ripple, loading state & 3-stage celebration */}
              <div className="pt-2">
                <button
                  ref={submitBtnRef}
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  onPointerDown={triggerTactileRipple}
                  className="btn-nadika-primary inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 py-4 text-sm font-semibold disabled:cursor-wait disabled:opacity-85"
                >
                  <CloudSweepLayer />
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="relative z-10 h-4 w-4 animate-spin"
                        strokeWidth={1.75}
                      />
                      <span className="relative z-10">
                        Menyiapkan pesan WhatsApp...
                      </span>
                    </>
                  ) : (
                    <>
                      <MessageCircle
                        className="relative z-10 h-4 w-4"
                        strokeWidth={1.5}
                      />
                      <span className="relative z-10">Kirim ke WhatsApp</span>
                    </>
                  )}
                </button>

                {/* Stage 2: Animated SVG Checkmark Draw / Popup-Blocked Recovery Banner */}
                {submitState.status !== "idle" && (
                  <div
                    className={`mt-4 flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
                      submitState.status === "success"
                        ? "is-celebrating border-[#E5A052]/40 bg-[#281C15]/90"
                        : "border-[#E06C5A]/55 bg-[#2A1714]/90"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {submitState.status === "success" ? (
                        <svg
                          viewBox="0 0 52 52"
                          fill="none"
                          aria-hidden="true"
                          className="mt-0.5 h-7 w-7 shrink-0 text-[#E5A052]"
                        >
                          <circle
                            cx="26"
                            cy="26"
                            r="23"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            className="success-check__ring"
                          />
                          <path
                            d="M15 27.5L22.5 35L37 19"
                            stroke="currentColor"
                            strokeWidth="2.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="success-check__tick"
                          />
                        </svg>
                      ) : (
                        <AlertCircle
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#F28B7D]"
                          strokeWidth={1.6}
                        />
                      )}
                      <p className="text-xs leading-relaxed text-[#F4EFE6]/90 sm:text-[13px]">
                        {submitState.message}
                      </p>
                    </div>

                    <a
                      href={submitState.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#E5A052]/50 bg-[#1D1410]/70 px-4 py-2 text-xs font-semibold text-[#E5A052] transition-colors hover:border-[#E5A052] hover:bg-[#E5A052] hover:text-[#1D1410]"
                    >
                      <span>Buka WhatsApp Langsung</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Stage 3: Accessible Toast Feedback */}
      <div
        suppressHydrationWarning
        role={submitState.status === "blocked" ? "alert" : "status"}
        aria-live={submitState.status === "blocked" ? "assertive" : "polite"}
        className={`fixed bottom-20 left-1/2 z-50 w-[min(92vw,420px)] -translate-x-1/2 transition-all duration-300 md:right-6 md:bottom-8 md:left-auto md:translate-x-0 ${
          toastVisible && submitState.status !== "idle"
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <div
          className={`nadika-glass flex items-start gap-2.5 rounded-2xl px-4 py-3 text-xs leading-relaxed font-medium text-[#F4EFE6] shadow-lg shadow-black/35 ${
            submitState.status === "blocked"
              ? "border-[#E06C5A]/70"
              : "border-[#E5A052]/55"
          }`}
        >
          {submitState.status === "blocked" ? (
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#F28B7D]"
              strokeWidth={1.6}
            />
          ) : (
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A052]"
              strokeWidth={1.75}
            />
          )}
          <span>{submitState.message}</span>
        </div>
      </div>
    </section>
  );
};
