"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { NADIKA_CONFIG } from "@/config/nadika";
import { SafeImage } from "@/components/ui/SafeImage";


gsap.registerPlugin(ScrollTrigger);

export function AtmosphereSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mainPhotoRef = useRef<HTMLDivElement>(null);
  const offsetPhotoRef = useRef<HTMLDivElement>(null);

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

        gsap.from("[data-story-fade]", {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        });

        // Subtle editorial clip-path photo curtain reveal (Delta Cafés style)
        gsap.fromTo(
          "[data-photo-curtain]",
          { clipPath: "inset(14% 0% 0% 0%)", scale: 1.05, opacity: 0.85 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            opacity: 1,
            duration: 1.05,
            stagger: 0.16,
            ease: "power3.out",
            clearProps: "clipPath,transform",
            scrollTrigger: {
              trigger: section,
              start: "top 72%",
              once: true,
            },
          }
        );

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
        {/* Editorial asymmetrical split */}
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Narrative copy */}
          <div className="lg:col-span-5">
            <p
              data-story-fade
              className="text-xs font-medium tracking-[0.2em] text-[#E5A052] uppercase"
            >
              01 &bull; Cerita &amp; Atmosfer
            </p>

            <h2
              data-story-fade
              className="mt-4 font-serif text-3xl leading-[1.15] font-medium tracking-[-0.02em] text-[#F4EFE6] sm:text-4xl lg:text-[2.9rem]"
            >
              Nadika, Ruang rehat di antara Awan dan Senja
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
                    className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-[#F4EFE6]/12"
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

        {/* 3 simple pillars separated by hairline #F4EFE6/15 */}
        <div
          data-story-fade
          className="mt-16 grid divide-y divide-[#F4EFE6]/15 border-y border-[#F4EFE6]/15 md:mt-24 md:grid-cols-3 md:divide-x md:divide-y-0"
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
                <span className="text-xs tracking-widest text-[#E5A052]/85">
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
