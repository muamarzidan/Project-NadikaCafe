"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MapPin, Menu, MessageCircle, X } from "lucide-react";

import { NADIKA_CONFIG, buildWhatsAppUrl } from "@/config/nadika";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { AmbienceAudioToggle } from "@/components/layout/AmbienceAudioToggle";
import { LiveMelbourneStatus } from "@/components/layout/LiveMelbourneStatus";
import { CloudSweepLayer } from "@/components/ui/CloudSweepLayer";
import { Magnetic } from "@/components/ui/Magnetic";
import { SafeImage } from "@/components/ui/SafeImage";
import {
  navigateWithTransition,
  triggerTactileRipple,
  useFocusTrap,
} from "@/lib/motion";


export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const drawerRef = useRef<HTMLDivElement>(null);
  const { scrollTo, stopScroll, startScroll } = useSmoothScroll();
  const pathname = usePathname();
  const router = useRouter();

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  useFocusTrap(drawerRef, mobileOpen, closeMobileMenu);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
      if (window.scrollY < window.innerHeight * 0.45) {
        setActiveSection("");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-Spy tracking visible sections on homepage
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(pathname === "/galeri" ? "#galeri" : "");
      return;
    }

    const sectionIds = NADIKA_CONFIG.navigation.map((item) =>
      item.href.replace("#", "")
    );
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      stopScroll();
    } else {
      startScroll();
    }
    return () => startScroll();
  }, [mobileOpen, stopScroll, startScroll]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (pathname === "/") {
      scrollTo(href, -76);
      return;
    }
    if (href === "#hero") {
      navigateWithTransition(() => router.push("/"));
      return;
    }
    navigateWithTransition(() => router.push(`/${href}`));
  };

  const whatsappReserveUrl = buildWhatsAppUrl(
    NADIKA_CONFIG.contact.templates.reservationDefault
  );

  return (
    <>
      <header
        suppressHydrationWarning
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          isScrolled ? "pt-3 sm:pt-4" : "pt-5 sm:pt-6"
        }`}
      >
        <div className="nadika-container">
          <nav
            aria-label="Navigasi utama"
            className={`flex w-full items-center justify-between transition-all duration-500 ${
              isScrolled
                ? "nadika-glass rounded-full px-4 py-2.5 sm:px-6"
                : "rounded-full border border-transparent bg-transparent px-0 py-1"
            }`}
          >
            {/* Left: White Nadika Logo + Live Melbourne Contextual Presence (xl+) */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => handleNavClick("#hero")}
                aria-label="Kembali ke beranda — NADIKA Coffee & Eatery"
                className="relative flex cursor-pointer items-center gap-3 rounded-lg"
              >
                <div className="relative h-10 w-10 sm:h-11 sm:w-11">
                  <SafeImage
                    src="/images/logo-nadika-white.png"
                    alt="NADIKA Coffee & Eatery"
                    fill
                    sizes="48px"
                    priority
                    className="object-contain object-left"
                  />
                </div>
              </button>
              <div className="hidden xl:flex">
                <LiveMelbourneStatus />
              </div>
            </div>

            {/* Center (Desktop): Smooth scroll / cross-route anchor links with Scroll-Spy & Sibling Dimming */}
            <ul className="sibling-dim-group hidden items-center gap-8 md:flex lg:gap-10">
              {NADIKA_CONFIG.navigation.map((item) => {
                const isActive =
                  activeSection === item.href ||
                  (pathname === "/galeri" && item.href === "#galeri");
                return (
                  <li key={item.href} className="sibling-dim-item">
                    <a
                      href={pathname === "/" ? item.href : `/${item.href}`}
                      data-active={isActive ? "true" : "false"}
                      onClick={(event) => {
                        event.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className={`nav-link-underline cursor-pointer py-1 text-sm font-medium tracking-wide transition-colors duration-200 ${
                        isActive
                          ? "text-[#E5A052]"
                          : "text-[#F4EFE6]/88 hover:text-[#E5A052]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Right: Magnetic Audio Toggle + Cloud-Sweep WA CTA (Desktop) */}
            <div className="hidden items-center gap-3 md:flex">
              <Magnetic>
                <AmbienceAudioToggle />
              </Magnetic>
              <a
                href={whatsappReserveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={triggerTactileRipple}
                className="btn-nadika-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-4.5 py-2.5 text-xs font-semibold tracking-wide"
              >
                <CloudSweepLayer />
                <MessageCircle
                  className="relative z-10 h-3.5 w-3.5"
                  strokeWidth={1.5}
                />
                <span className="relative z-10">Reservasi WA</span>
              </a>
            </div>

            {/* Mobile controls (44x44px touch targets) */}
            <div className="flex items-center gap-2 md:hidden">
              <AmbienceAudioToggle />
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Buka menu navigasi"
                aria-expanded={mobileOpen}
                className="nadika-glass inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#F4EFE6] transition-colors hover:border-[#E5A052]/60"
              >
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer (Warm Espresso Dusk) */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal={mobileOpen ? "true" : undefined}
        aria-label="Menu navigasi seluler"
        suppressHydrationWarning
        aria-hidden={!mobileOpen}
        inert={!mobileOpen ? true : undefined}
        className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#1A1310] px-6 py-7 transition-all duration-500 md:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="relative h-11 w-11">
            <SafeImage
              src="/images/logo-nadika-white.png"
              alt="NADIKA Coffee & Eatery"
              fill
              sizes="48px"
              className="object-contain object-left"
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Tutup menu navigasi"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/16 text-[#F4EFE6]"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <nav
          aria-label="Navigasi seluler"
          className="my-auto flex flex-col gap-5"
        >
          {NADIKA_CONFIG.navigation.map((item, idx) => (
            <a
              key={item.href}
              href={pathname === "/" ? item.href : `/${item.href}`}
              onClick={(event) => {
                event.preventDefault();
                handleNavClick(item.href);
              }}
              className="group flex cursor-pointer items-baseline gap-4 border-b border-[#F4EFE6]/10 pb-4"
            >
              <span className="text-xs tracking-widest text-[#E5A052]">
                0{idx + 1}
              </span>
              <span className="font-serif text-3xl text-[#F4EFE6] transition-colors group-hover:text-[#E5A052]">
                {item.label}
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-4">
          <LiveMelbourneStatus compact />
          <p className="text-xs leading-relaxed text-[#D2C7B9]">
            {NADIKA_CONFIG.brand.openingHours.combinedLabel}
          </p>
          <div className="grid grid-cols-2 gap-3">
            <a
              href={NADIKA_CONFIG.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#F4EFE6]/20 px-4 py-3 text-xs font-medium text-[#F4EFE6]"
            >
              <MapPin className="h-4 w-4 text-[#E5A052]" strokeWidth={1.5} />
              <span>Rute Maps</span>
            </a>
            <a
              href={whatsappReserveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-nadika-primary inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold"
            >
              <CloudSweepLayer />
              <MessageCircle
                className="relative z-10 h-4 w-4"
                strokeWidth={1.5}
              />
              <span className="relative z-10">Reservasi WA</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
