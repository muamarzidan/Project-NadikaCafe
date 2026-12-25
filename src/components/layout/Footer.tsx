"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUp, ArrowUpRight } from "lucide-react";

import { NADIKA_CONFIG } from "@/config/nadika";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { FooterHorizonScene } from "@/components/ui/FooterHorizonScene";
import { SafeImage } from "@/components/ui/SafeImage";
import { navigateWithTransition } from "@/lib/motion";


export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const pathname = usePathname();
  const router = useRouter();

  const handleLinkClick = (href: string) => {
    if (pathname === "/") {
      scrollTo(href, -76);
      return;
    }
    navigateWithTransition(() => router.push(`/${href}`));
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#F4EFE6]/10 bg-[#1A1310] pt-16 text-[#F4EFE6]">
      <div className="nadika-container relative z-10">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          {/* Brand column */}
          <div className="md:col-span-5">
            <div className="relative h-16 w-16">
              <SafeImage
                src="/images/logo-nadika-white.png"
                alt="NADIKA Coffee & Eatery"
                fill
                sizes="72px"
                className="object-contain object-left"
              />
            </div>
            <p className="mt-5 max-w-md font-serif text-lg italic leading-relaxed text-[#F4EFE6]/92">
              &ldquo;{NADIKA_CONFIG.brand.tagline}&rdquo;
            </p>
            <p className="mt-2 font-hand text-xl text-[#E5A052]">
              {NADIKA_CONFIG.brand.hashtag}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D2C7B9]/80 uppercase">
              Jelajahi
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {NADIKA_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={pathname === "/" ? item.href : `/${item.href}`}
                    onClick={(event) => {
                      event.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className="cursor-pointer text-[#F4EFE6]/82 transition-colors hover:text-[#E5A052]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/galeri"
                  onClick={(event) => {
                    event.preventDefault();
                    navigateWithTransition(() => router.push("/galeri"));
                  }}
                  className="cursor-pointer text-[#F4EFE6]/82 transition-colors hover:text-[#E5A052]"
                >
                  Arsip Galeri
                </Link>
              </li>
              <li>
                <a
                  href={pathname === "/" ? "#reservasi" : "/#reservasi"}
                  onClick={(event) => {
                    event.preventDefault();
                    handleLinkClick("#reservasi");
                  }}
                  className="cursor-pointer text-[#F4EFE6]/82 transition-colors hover:text-[#E5A052]"
                >
                  Reservasi
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Socials */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D2C7B9]/80 uppercase">
              Lokasi &amp; Sosial
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#D2C7B9]">
              {NADIKA_CONFIG.location.shortAddress}
            </p>
            <p className="mt-1 text-xs text-[#D2C7B9]/75">
              Juga dikenal di peta sebagai{" "}
              <span className="text-[#F4EFE6]/92">
                {NADIKA_CONFIG.brand.mapAlias}
              </span>
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {NADIKA_CONFIG.contact.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F4EFE6]/16 px-3.5 py-1.5 text-xs font-medium text-[#F4EFE6]/88 transition-colors hover:border-[#E5A052]/70 hover:text-[#E5A052]"
                >
                  <span>{social.platform}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright bar right above the scenic Dandenong Ranges sunset horizon */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#F4EFE6]/10 pt-6 text-xs text-[#D2C7B9]/80 sm:flex-row sm:items-center">
          <p>&copy; 2026 {NADIKA_CONFIG.brand.name}. Semua hak dilindungi.</p>
          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end sm:gap-6">
            <p>{NADIKA_CONFIG.brand.openingHours.combinedLabel}</p>
            <button
              type="button"
              onClick={() => scrollTo(0, 0)}
              aria-label="Kembali ke bagian atas halaman"
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F4EFE6]/16 px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] text-[#F4EFE6]/88 uppercase transition-colors hover:border-[#E5A052]/70 hover:text-[#E5A052]"
            >
              <span>Kembali ke Atas</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Multi-layer animated Dandenong Ranges sunset, drifting clouds & editorial NADIKA silhouette */}
      <FooterHorizonScene />
    </footer>
  );
};
