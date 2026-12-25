"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, CloudFog, MoonStar, Sun } from "lucide-react";

import { NADIKA_CONFIG } from "@/config/nadika";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import {
  ScrollTextIllumination,
  type TextIlluminationSegment,
} from "@/components/motion/ScrollTextIllumination";
import { SafeImage } from "@/components/ui/SafeImage";
import {
  bindBidirectionalClipReveal,
  bindBidirectionalReveal,
} from "@/lib/motion";


gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_SEGMENTS: readonly TextIlluminationSegment[] = [
  { text: "Jauh dari bising pusat kota" },
  { text: "Melbourne,", accent: true },
  { text: "Nadika berdiri di tepi lembah Olinda — tempat" },
  { text: "kopi hangat,", accent: true },
  { text: "kabut sore, dan" },
  { text: "langit senja", accent: true },
  { text: "berbicara tanpa perlu terburu-buru." },
];

const VISIT_MOODS = [
  {
    id: "kabut",
    time: "14.00 AEST",
    label: "Sejuk Berkabut",
    temp: "17°C",
    atmosphere:
      "Cahaya siang menyaring lewat pepohonan tinggi Olinda dengan kabut tipis di dasar lembah — tenang buat kerja santai atau ngobrol panjang.",
    pairing: "Matcha Creamy & Mi Goreng",
    glowColor: "rgba(180, 200, 178, 0.16)",
    accentText: "text-[#B6CFB2]",
  },
  {
    id: "golden",
    time: "16.30 AEST",
    label: "Golden Hour",
    temp: "15°C",
    atmosphere:
      "Jam paling dicari di teras barat: matahari turun perlahan di garis bukit Dandenong Ranges dan memantulkan warna keemasan ke seluruh dek kayu.",
    pairing: "Coffee & Burnt Basque Cheesecake",
    glowColor: "rgba(229, 160, 82, 0.24)",
    accentText: "text-[#E5A052]",
  },
  {
    id: "petang",
    time: "18.30 AEST",
    label: "Petang Hangat",
    temp: "13°C",
    atmosphere:
      "Lampu hangat dek mulai menyala saat langit berubah biru gelap. Angin bukit makin terasa sejuk — waktunya makanan hangat dapur Nadika.",
    pairing: "Latte Hangat & Nasi Goreng",
    glowColor: "rgba(168, 50, 38, 0.22)",
    accentText: "text-[#F09A6E]",
  },
] as const;

type VisitMoodId = (typeof VISIT_MOODS)[number]["id"];

function MoodIcon({ id }: { id: VisitMoodId; }) {
  if (id === "kabut") {
    return <CloudFog className="h-3.5 w-3.5" strokeWidth={1.5} />;
  }
  if (id === "golden") {
    return <Sun className="h-3.5 w-3.5" strokeWidth={1.5} />;
  }
  return <MoonStar className="h-3.5 w-3.5" strokeWidth={1.5} />;
};

export function AtmosphereSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mainPhotoRef = useRef<HTMLDivElement>(null);
  const offsetPhotoRef = useRef<HTMLDivElement>(null);
  const [activeMoodId, setActiveMoodId] = useState<VisitMoodId>("golden");
  const { scrollTo } = useSmoothScroll();

  const activeMood =
    VISIT_MOODS.find((mood) => mood.id === activeMoodId) ?? VISIT_MOODS[1];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const skyTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        });

        skyTimeline
          .fromTo(
            section,
            {
              "--sky-bg": "#362318",
              "--sky-glow": "rgba(229, 160, 82, 0.28)",
            },
            {
              "--sky-bg": "#281B15",
              "--sky-glow": "rgba(217, 138, 66, 0.19)",
              duration: 0.5,
              ease: "none",
            }
          )
          .to(section, {
            "--sky-bg": "#1D1512",
            "--sky-glow": "rgba(168, 50, 38, 0.14)",
            duration: 0.5,
            ease: "none",
          });

        bindBidirectionalReveal(section, "[data-story-fade]", {
          duration: 0.56,
          stagger: 0.06,
        });

        // Bidirectional editorial clip-path photo curtain reveal
        bindBidirectionalClipReveal(section, "[data-photo-curtain]");

        if (mainPhotoRef.current) {
          gsap.to(mainPhotoRef.current, {
            yPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
            },
          });
        }

        if (offsetPhotoRef.current) {
          gsap.to(offsetPhotoRef.current, {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
            },
          });
        }
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="cerita"
      ref={sectionRef}
      className="sky-transition-surface relative overflow-hidden pb-32 pt-24 sm:pb-40 sm:pt-32 lg:pb-44 lg:pt-36"
    >
      {/* Top seam blend from Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#342217] to-transparent"
      />

      {/* Organic warm cloud silhouette drifting quietly behind the narrative */}
      <div
        aria-hidden="true"
        className="animate-cloud-slow pointer-events-none absolute top-14 -right-12 z-0 w-[440px] opacity-[0.07] sm:w-[620px]"
      >
        <svg viewBox="0 0 600 180" fill="none" className="h-auto w-full">
          <path
            d="M42 146C18 146 0 130 0 110C0 91 16 76 37 75C47 45 77 24 114 24C144 24 170 38 186 59C198 49 214 43 232 43C265 43 292 64 301 92C312 85 326 80 342 80C377 80 405 103 411 133C420 128 431 125 443 125C474 125 498 135 516 146H42Z"
            fill="#F4EFE6"
          />
        </svg>
      </div>

      {/* Subtle warm sunset arc ornament */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-28 h-[340px] w-[340px] rounded-full border border-[#E5A052]/10"
      />

      <div className="nadika-container relative z-10">
        {/* S1 — Scroll-Scrubbed Text Illumination Manifesto (Default Pillar v2) */}
        <div className="mb-16 border-b border-[#F4EFE6]/12 pb-14 sm:mb-24 sm:pb-20">
          <p className="mb-5 text-xs font-medium tracking-[0.2em] text-[#E5A052] uppercase">
            Filosofi Sore di Olinda
          </p>
          <ScrollTextIllumination
            segments={MANIFESTO_SEGMENTS}
            className="max-w-4xl"
          />
        </div>

        {/* Editorial asymmetrical split */}
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Narrative copy */}
          <div className="lg:col-span-5">
            <p
              data-story-fade
              className="text-xs font-medium tracking-[0.2em] text-[#E5A052] uppercase"
            >
              Cerita &amp; Atmosfer
            </p>

            <h2
              data-story-fade
              className="type-h2 mt-4 font-serif font-medium text-[#F4EFE6]"
            >
              Nadika, Ruang rehat di antara{" "}
              <em className="type-italic-accent text-[#F5C582]">Awan</em> dan{" "}
              <em className="type-italic-accent text-[#F5C582]">Senja</em>
            </h2>

            <div className="mt-7 space-y-5 text-sm leading-relaxed text-[#D2C7B9] sm:text-[15px] sm:leading-[1.8]">
              <p data-story-fade>
                Begitu berbelok dari hiruk pikuk Melbourne menuju perbukitan
                Olinda, suara kendaraan pelan-pelan digantikan gesekan daun dan
                angin hutan. Di Dandenong Ranges, udaranya terasa lebih sejuk
                sejak siang beranjak sore.
              </p>
              <p data-story-fade>
                Bangku kayu di teras luar kami susun menghadap langsung ke arah
                lembah barat. Tidak ada sekat tinggi, hanya hamparan pepohonan
                hijau dan kabut tipis yang sering turun di sela bukit.
              </p>
              <p data-story-fade>
                Datanglah bersama teman, keluarga, atau sendiri membawa obrolan
                santai. Cukup pesan secangkir kopi hangat, lalu biarkan warna
                langit berubah pelan dari keemasan ke petang yang tenang.
              </p>
            </div>
          </div>

          {/* Right column: Main photo top-left, offset photo bottom-right, Caveat note on its left */}
          <div className="relative lg:col-span-7 lg:pl-4">
            <div
              ref={mainPhotoRef}
              className="relative mr-auto aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#F4EFE6]/14 bg-[#261A14] shadow-xl shadow-black/25 will-change-transform sm:w-[86%]"
            >
              <div data-photo-curtain className="relative h-full w-full">
                <SafeImage
                  src="/images/toast-sunset.jpg"
                  alt="Dua gelas kopi Nadika diangkat menghadap matahari senja di Dandenong Ranges"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1410]/45 via-transparent to-transparent"
              />
            </div>

            <div className="relative mt-5 grid items-end gap-5 sm:-mt-20 sm:grid-cols-12 sm:gap-4">
              {/* Left side: Handwritten note pointing gently to the bottom-right photo */}
              <div className="order-2 flex flex-col items-start sm:order-1 sm:col-span-5 sm:items-end sm:pb-5 sm:pr-2 sm:text-right">
                <p className="max-w-[240px] font-hand text-xl leading-snug text-[#E5A052] sm:text-2xl">
                  &ldquo;Penat seharian jangan ditahan, Yuk rehat sore di atas awan&rdquo;
                </p>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 72 24"
                  fill="none"
                  className="mt-2 hidden h-5 w-16 text-[#E5A052]/75 sm:block"
                >
                  <path
                    d="M4 16C22 18 44 15 66 8M66 8L57 4M66 8L60 15"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Right side: Overlapping second frame */}
              <div
                ref={offsetPhotoRef}
                className="order-1 ml-auto w-[84%] will-change-transform sm:order-2 sm:col-span-7 sm:w-full"
              >
                <div className="overflow-hidden rounded-2xl border-4 border-[#2B1D16] bg-[#2B1D16] shadow-2xl shadow-black/45">
                  <div
                    data-photo-curtain
                    className="relative aspect-[16/11] w-full overflow-hidden rounded-xl"
                  >
                    <SafeImage
                      src="/images/terrace-cup-day.jpg"
                      alt="Secangkir kopi Nadika di meja kayu menghadap kabut lembah Olinda, Melbourne"
                      fill
                      sizes="(max-width: 640px) 84vw, 32vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Golden-Hour Visit Mood Preview (Zero-Signup Mini-Experience v2) */}
        <div
          data-story-fade
          className="relative mt-16 overflow-hidden rounded-3xl border border-[#F4EFE6]/14 bg-[#201511]/75 p-6 backdrop-blur-sm transition-colors duration-500 sm:p-8 lg:mt-24 lg:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-64 w-96 rounded-full blur-[90px] transition-all duration-700"
            style={{ backgroundColor: activeMood.glowColor }}
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#E5A052] uppercase">
                Pratinjau Suasana Bukit
              </p>
              <h3 className="mt-2 font-serif text-2xl text-[#F4EFE6] sm:text-3xl">
                Pilih jam kunjunganmu di{" "}
                <em className="type-italic-accent text-[#F5C582]">
                  Dandenong Ranges
                </em>
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Pilih suasana jam kunjungan"
              className="flex flex-wrap gap-2"
            >
              {VISIT_MOODS.map((mood) => {
                const isSelected = mood.id === activeMood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveMoodId(mood.id)}
                    className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-wide tabular-nums transition-all duration-300 ${
                      isSelected
                        ? "border-[#E5A052] bg-[#A83226] text-[#F4EFE6]"
                        : "border-[#F4EFE6]/16 bg-[#1A120E]/65 text-[#D2C7B9] hover:border-[#E5A052]/55 hover:text-[#F4EFE6]"
                    }`}
                  >
                    <MoodIcon id={mood.id} />
                    <span>{mood.time}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 mt-7 grid gap-6 border-t border-[#F4EFE6]/12 pt-6 sm:grid-cols-12 sm:items-center">
            <div className="sm:col-span-7">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] uppercase tabular-nums">
                <span className={activeMood.accentText}>
                  {activeMood.label}
                </span>
                <span aria-hidden="true" className="text-[#F4EFE6]/25">
                  &bull;
                </span>
                <span className="text-[#D2C7B9]">
                  Perkiraan {activeMood.temp}
                </span>
              </div>
              <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-[#D2C7B9] sm:text-[15px]">
                {activeMood.atmosphere}
              </p>
            </div>

            <div className="flex flex-col items-start gap-2 sm:col-span-5 sm:items-end sm:text-right">
              <span className="text-[11px] font-medium tracking-[0.16em] text-[#D2C7B9]/75 uppercase">
                Rekomendasi Pasangan Jam Ini
              </span>
              <p className="font-serif text-lg text-[#F4EFE6] sm:text-xl">
                {activeMood.pairing}
              </p>
              <button
                type="button"
                onClick={() => scrollTo("#menu", -72)}
                className="mt-1 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold tracking-wide text-[#E5A052] transition-colors hover:text-[#F4EFE6]"
              >
                <span>Lihat di Daftar Menu</span>
                <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* 3 simple pillars separated by hairline #F4EFE6/15 */}
        <div
          data-story-fade
          className="mt-14 grid divide-y divide-[#F4EFE6]/15 border-y border-[#F4EFE6]/15 md:mt-16 md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {NADIKA_CONFIG.brand.pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className="py-7 first:pt-7 last:pb-7 md:px-8 md:py-8 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="font-serif text-2xl text-[#F4EFE6]">
                  {pillar.title}
                </h3>
                <span className="text-xs tracking-widest text-[#E5A052]/85 tabular-nums">
                  0{index + 1}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D2C7B9]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Organic curved hill-contour SVG divider flowing smoothly into Cream MenuSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="block h-[54px] w-full sm:h-[78px] lg:h-[96px]"
        >
          <path
            d="M0,78 C260,30 510,96 810,56 C1060,22 1270,58 1440,36 L1440,110 L0,110 Z"
            fill="#E5A052"
            fillOpacity="0.1"
          />
          <path
            d="M0,90 C310,42 590,104 920,62 C1140,34 1310,66 1440,50 L1440,110 L0,110 Z"
            fill="#F4EFE6"
          />
        </svg>
      </div>
    </section>
  );
};
