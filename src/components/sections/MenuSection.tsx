"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronLeft,
  ChevronRight,
  Coffee,
  CupSoda,
  MessageCircle,
  Utensils,
} from "lucide-react";

import {
  NADIKA_CONFIG,
  buildWhatsAppUrl,
  type MenuCategory,
  type MenuItem,
} from "@/config/nadika";
import { SafeImage } from "@/components/ui/SafeImage";
import { bindBidirectionalReveal } from "@/lib/motion";


gsap.registerPlugin(ScrollTrigger);

type FilterId = "semua" | MenuCategory;

const ITEMS_PER_PAGE = 6;

function CategoryIcon({ category }: { category: MenuCategory; }) {
  if (category === "kopi") {
    return <Coffee className="h-3.5 w-3.5" strokeWidth={1.5} />;
  }
  if (category === "non-kopi") {
    return <CupSoda className="h-3.5 w-3.5" strokeWidth={1.5} />;
  }
  return <Utensils className="h-3.5 w-3.5" strokeWidth={1.5} />;
};

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<FilterId>("semua");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string>(
    NADIKA_CONFIG.menu[0]?.id ?? ""
  );

  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const spotlightRef = useRef<HTMLDivElement>(null);
  const spotlightCardRef = useRef<HTMLElement>(null);
  const spotlightSheenRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number; } | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, ready: false });

  const filteredItems = useMemo(() => {
    if (activeCategory === "semua") return NADIKA_CONFIG.menu;
    return NADIKA_CONFIG.menu.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredItems.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredItems.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredItems, safePage]);

  const activeItem: MenuItem | undefined = useMemo(() => {
    return (
      filteredItems.find((item) => item.id === selectedId) ??
      paginatedItems[0] ??
      filteredItems[0]
    );
  }, [filteredItems, paginatedItems, selectedId]);

  const activeItemGlobalIndex = useMemo(() => {
    if (!activeItem) return 0;
    const idx = filteredItems.findIndex((item) => item.id === activeItem.id);
    return idx >= 0 ? idx : 0;
  }, [activeItem, filteredItems]);

  const handleCategoryChange = (category: FilterId) => {
    setActiveCategory(category);
    setCurrentPage(1);
    const nextList =
      category === "semua"
        ? NADIKA_CONFIG.menu
        : NADIKA_CONFIG.menu.filter((item) => item.category === category);
    if (nextList[0]) {
      setSelectedId(nextList[0].id);
    }
  };

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.min(Math.max(1, nextPage), totalPages);
    setCurrentPage(clamped);
    const firstOnPage = filteredItems[(clamped - 1) * ITEMS_PER_PAGE];
    if (firstOnPage) {
      setSelectedId(firstOnPage.id);
    }
  };

  const stepActiveItem = useCallback(
    (delta: -1 | 1) => {
      if (filteredItems.length <= 1) return;
      const nextIndex =
        (activeItemGlobalIndex + delta + filteredItems.length) %
        filteredItems.length;
      const nextItem = filteredItems[nextIndex];
      if (!nextItem) return;
      setSelectedId(nextItem.id);
      const targetPage = Math.floor(nextIndex / ITEMS_PER_PAGE) + 1;
      if (targetPage !== safePage) {
        setCurrentPage(targetPage);
      }
    },
    [activeItemGlobalIndex, filteredItems, safePage]
  );

  const handleSpotlightTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleSpotlightTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      stepActiveItem(dx < 0 ? 1 : -1);
    }
  };

  const handleSectionKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepActiveItem(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepActiveItem(-1);
    }
  };

  // Section scroll-triggered bidirectional editorial entrance
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        bindBidirectionalReveal(section, "[data-menu-reveal]", {
          duration: 0.56,
          stagger: 0.07,
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Desktop-only subtle 3D perspective tilt (±2.2deg) & warm golden specular sheen on Spotlight
  useEffect(() => {
    const card = spotlightCardRef.current;
    const sheen = spotlightSheenRef.current;
    if (!card) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    const rotXTo = gsap.quickTo(card, "rotateX", {
      duration: 0.55,
      ease: "power3.out",
    });
    const rotYTo = gsap.quickTo(card, "rotateY", {
      duration: 0.55,
      ease: "power3.out",
    });

    const handleMove = (event: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      rotXTo((0.5 - py) * 4.4);
      rotYTo((px - 0.5) * 4.4);
      if (sheen) {
        sheen.style.opacity = "1";
        sheen.style.background = `radial-gradient(420px circle at ${px * 100}% ${py * 100}%, rgba(229, 160, 82, 0.18), transparent 62%)`;
      }
    };

    const handleLeave = () => {
      rotXTo(0);
      rotYTo(0);
      if (sheen) {
        sheen.style.opacity = "0";
      }
    };

    card.addEventListener("mousemove", handleMove);
    card.addEventListener("mouseleave", handleLeave);

    return () => {
      card.removeEventListener("mousemove", handleMove);
      card.removeEventListener("mouseleave", handleLeave);
      gsap.set(card, { clearProps: "rotateX,rotateY" });
    };
  }, [activeItem?.id]);

  // Measure sliding filter pill smoothly without layout jitter (tracks resize & font load)
  useLayoutEffect(() => {
    const updatePill = () => {
      const btn = buttonRefs.current[activeCategory];
      if (!btn) return;
      setPillStyle({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
        ready: true,
      });
    };

    updatePill();

    const tabsEl = tabsRef.current;
    const resizeObserver =
      typeof ResizeObserver !== "undefined" && tabsEl
        ? new ResizeObserver(updatePill)
        : null;
    if (resizeObserver && tabsEl) {
      resizeObserver.observe(tabsEl);
    }

    window.addEventListener("resize", updatePill);
    void document.fonts?.ready.then(updatePill);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updatePill);
    };
  }, [activeCategory]);

  // Smooth spotlight entrance when active menu item changes
  useEffect(() => {
    const el = spotlightRef.current;
    if (!el || !activeItem) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-spotlight-media]",
        { opacity: 0.35, scale: 1.035 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
      gsap.fromTo(
        "[data-spotlight-text]",
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, el);

    return () => ctx.revert();
  }, [activeItem?.id, activeItem]);

  // Subtle thumbnail grid entrance when switching category or page
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-menu-thumb]",
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.38,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, grid);

    return () => ctx.revert();
  }, [activeCategory, safePage]);

  const promoWaUrl = buildWhatsAppUrl(
    NADIKA_CONFIG.contact.templates.promoInquiry
  );

  return (
    <section
      id="menu"
      data-band="cream"
      ref={sectionRef}
      onKeyDown={handleSectionKeyDown}
      className="relative bg-[#F4EFE6] pb-32 pt-20 text-[#231814] sm:pb-40 sm:pt-28"
    >
      <div className="nadika-container">
        {/* Section Heading */}
        <div data-menu-reveal className="max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#A83226] uppercase">
            Menu Nadika
          </p>
          <h2 className="type-h2 mt-3 font-serif font-medium text-[#1D1410]">
            Pilihan seduhan dan dapur hangat untuk{" "}
            <em className="type-italic-accent text-[#A83226]">sore</em> di
            Nadika
          </h2>
          <p className="mt-3 max-w-[64ch] text-sm leading-relaxed text-[#3B2E26]/82 sm:text-[15px]">
            Diracik sederhana dengan rasa yang jelas — dari kopi harian, minuman
            segar berlapis, sampai makanan rumahan hangat.
          </p>
        </div>

        {/* Master-Detail Responsive Showcase Grid
            Mobile (< lg): Filter -> Active Spotlight -> 3-col Mini Grid (+ auto pagination)
            Desktop (lg+): Left = Large Active Spotlight | Right = Filter above 3x2 Grid (+ auto pagination) */}
        <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-x-10 lg:gap-y-6 xl:gap-x-14">
          {/* 1. Filter Tabs Bar (Top on mobile; Right-column Top on desktop) */}
          <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-7 lg:col-start-6 lg:row-start-1">
            <span className="hidden text-xs font-medium tracking-[0.14em] text-[#3B2E26]/78 uppercase tabular-nums sm:inline">
              {String(filteredItems.length).padStart(2, "0")} Pilihan
            </span>

            <div
              ref={tabsRef}
              role="tablist"
              aria-label="Filter kategori menu"
              className="relative flex w-full sm:w-fit justify-between items-center rounded-full border border-[#2C1E17]/14 bg-[#EAE1D2] p-1"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[#A83226] transition-all duration-300 ease-out"
                style={{
                  transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                  width: `${pillStyle.width}px`,
                  opacity: pillStyle.ready ? 1 : 0,
                }}
              />

              {NADIKA_CONFIG.menuCategories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    ref={(el) => {
                      buttonRefs.current[cat.id] = el;
                    }}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`relative z-10 inline-flex min-h-[40px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 sm:min-h-[42px] sm:px-5 sm:text-[13px] ${
                      isActive
                        ? "text-[#F4EFE6]"
                        : "text-[#2C1E17]/80 hover:text-[#1D1410]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Large Active Menu Spotlight (Middle on mobile; Left Column on desktop) */}
          {activeItem && (
            <div
              ref={spotlightRef}
              data-menu-reveal
              className="lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1"
              style={{ perspective: "900px" }}
            >
              <article
                ref={spotlightCardRef}
                onTouchStart={handleSpotlightTouchStart}
                onTouchEnd={handleSpotlightTouchEnd}
                className="group/spotlight relative overflow-hidden rounded-3xl border border-[#2C1E17]/12 bg-[#FAF7F2] shadow-sm will-change-transform"
              >
                {/* Desktop-only warm golden specular sheen tracking cursor */}
                <div
                  ref={spotlightSheenRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-500"
                />

                {/* Large Featured Photo */}
                <div
                  data-cursor-label="Detail"
                  className="relative aspect-[16/11] w-full overflow-hidden bg-[#261A14] sm:aspect-[16/10] lg:aspect-[5/4]"
                >
                  {activeItem.image ? (
                    <div
                      data-spotlight-media
                      className="relative h-full w-full will-change-transform"
                    >
                      <SafeImage
                        key={activeItem.id}
                        src={activeItem.image}
                        alt={activeItem.imageAlt ?? activeItem.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                        priority={activeItem.id === NADIKA_CONFIG.menu[0]?.id}
                      />
                    </div>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2C1E17] to-[#1D1410] p-8 text-center">
                      <span className="font-serif text-3xl text-[#F4EFE6]/90">
                        {activeItem.name}
                      </span>
                    </div>
                  )}

                  {/* Subtle top-left editorial index & category pill */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-[#F4EFE6]/18 bg-[#1D1410]/72 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#F4EFE6] uppercase tabular-nums backdrop-blur-sm">
                    <span className="text-[#E5A052]">
                      {String(activeItemGlobalIndex + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="text-[#F4EFE6]/30">
                      &bull;
                    </span>
                    <span>{activeItem.categoryLabel}</span>
                  </div>

                  {/* Desktop hover-only thin glass chevrons (keeps Spotlight pure on mobile & at rest) */}
                  {filteredItems.length > 1 && (
                    <div className="pointer-events-none absolute right-4 bottom-4 z-10 hidden items-center gap-2 opacity-0 transition-opacity duration-300 [@media(hover:hover)]:flex [@media(hover:hover)]:group-hover/spotlight:pointer-events-auto [@media(hover:hover)]:group-hover/spotlight:opacity-100">
                      <button
                        type="button"
                        onClick={() => stepActiveItem(-1)}
                        aria-label="Menu sebelumnya"
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/22 bg-[#1D1410]/70 text-[#F4EFE6] backdrop-blur-md transition-colors hover:border-[#E5A052] hover:text-[#E5A052]"
                      >
                        <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepActiveItem(1)}
                        aria-label="Menu berikutnya"
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/22 bg-[#1D1410]/70 text-[#F4EFE6] backdrop-blur-md transition-colors hover:border-[#E5A052] hover:text-[#E5A052]"
                      >
                        <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Large Title & Description */}
                <div className="p-6 sm:p-7 lg:p-8">
                  <div
                    data-spotlight-text
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#A83226] uppercase">
                      <CategoryIcon category={activeItem.category} />
                      <span>{activeItem.categoryLabel}</span>
                    </span>
                    {activeItem.price && activeItem.price.trim().length > 0 && (
                      <span className="rounded-full bg-[#EAE1D2] px-3 py-1 text-xs font-semibold text-[#1D1410]">
                        {/^(\$|aud|rp)/i.test(activeItem.price.trim())
                          ? activeItem.price.trim()
                          : `A$ ${activeItem.price.trim()}`}
                      </span>
                    )}
                  </div>

                  <h3
                    data-spotlight-text
                    className="mt-3 font-serif text-3xl leading-[1.12] font-medium tracking-[-0.02em] text-[#1D1410] sm:text-4xl"
                  >
                    {activeItem.name}
                  </h3>

                  <p
                    data-spotlight-text
                    className="mt-3.5 text-sm leading-relaxed text-[#3B2E26]/82 sm:text-[15px] sm:leading-[1.75]"
                  >
                    {activeItem.description}
                  </p>
                </div>
              </article>
            </div>
          )}

          {/* 3. Compact 3-Column Interactive Selector Grid + Automatic Pagination */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2">
            <div
              ref={gridRef}
              role="listbox"
              aria-label="Daftar pilihan menu Nadika"
              className="sibling-dim-group grid grid-cols-3 gap-2.5 sm:gap-4"
            >
              {paginatedItems.map((item, idx) => {
                const isSelected = activeItem?.id === item.id;
                const displayNumber =
                  (safePage - 1) * ITEMS_PER_PAGE + idx + 1;

                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    data-menu-thumb
                    onClick={() => setSelectedId(item.id)}
                    className={`sibling-dim-item group flex cursor-pointer flex-col overflow-hidden rounded-xl border text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A83226] sm:rounded-2xl ${
                      isSelected
                        ? "border-[#A83226] bg-[#FAF7F2] ring-1 ring-[#A83226]/30"
                        : "border-[#2C1E17]/12 bg-[#EFE7DA]/85 hover:border-[#A83226]/45 hover:bg-[#FAF7F2]"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#261A14]">
                      {item.image ? (
                        <SafeImage
                          src={item.image}
                          alt={item.imageAlt ?? item.name}
                          fill
                          sizes="(max-width: 640px) 32vw, (max-width: 1024px) 30vw, 18vw"
                          className={`object-cover transition-all duration-500 ease-out ${
                            isSelected
                              ? "scale-105 opacity-100"
                              : "opacity-90 group-hover:scale-105 group-hover:opacity-100"
                          }`}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#2C1E17] p-2 text-center">
                          <span className="font-serif text-xs text-[#F4EFE6]/80">
                            {item.name}
                          </span>
                        </div>
                      )}

                      {/* Active subtle dot + number pill */}
                      <span
                        className={`absolute top-2 left-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wider tabular-nums backdrop-blur-sm transition-colors ${
                          isSelected
                            ? "bg-[#A83226] text-[#F4EFE6]"
                            : "bg-[#1D1410]/65 text-[#F4EFE6]/85"
                        }`}
                      >
                        {String(displayNumber).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-2.5 sm:px-3 sm:py-2.5">
                      <span className="text-[10px] font-semibold tracking-[0.1em] text-[#A83226] uppercase">
                        {item.categoryLabel}
                      </span>
                      <span
                        className={`mt-0.5 line-clamp-2 font-serif text-xs leading-snug font-medium transition-colors sm:text-lg ${
                          isSelected
                            ? "text-[#A83226]"
                            : "text-[#1D1410] group-hover:text-[#A83226]"
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Automatic Editorial Pagination (renders cleanly once a category exceeds 6 items) */}
            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-between border-t border-[#2C1E17]/12 pt-5">
                <span className="text-xs font-medium tracking-[0.14em] text-[#3B2E26]/75 uppercase tabular-nums">
                  Halaman {String(safePage).padStart(2, "0")} /{" "}
                  {String(totalPages).padStart(2, "0")}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePageChange(safePage - 1)}
                    disabled={safePage <= 1}
                    aria-label="Halaman menu sebelumnya"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#2C1E17]/18 text-[#1D1410] transition-colors hover:border-[#A83226] hover:text-[#A83226] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: totalPages }, (_, idx) => {
                      const pageNum = idx + 1;
                      const isCurrent = pageNum === safePage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => handlePageChange(pageNum)}
                          aria-label={`Halaman ${pageNum}`}
                          aria-current={isCurrent ? "page" : undefined}
                          className={`h-11 min-w-11 cursor-pointer rounded-full px-3 text-xs font-semibold tabular-nums transition-colors ${
                            isCurrent
                              ? "bg-[#A83226] text-[#F4EFE6]"
                              : "border border-[#2C1E17]/15 text-[#2C1E17]/80 hover:border-[#A83226]/50 hover:text-[#A83226]"
                          }`}
                        >
                          {String(pageNum).padStart(2, "0")}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePageChange(safePage + 1)}
                    disabled={safePage >= totalPages}
                    aria-label="Halaman menu berikutnya"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#2C1E17]/18 text-[#1D1410] transition-colors hover:border-[#A83226] hover:text-[#A83226] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Subtle bottom CTA row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#2C1E17]/12 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-[#3B2E26]/75">
            Ingin tahu daftar menu lengkap, varian dingin/panas, atau promo yang
            sedang berlaku?
          </p>
          <a
            href={promoWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#A83226]/35 bg-transparent px-5 py-2.5 text-xs font-semibold tracking-wide text-[#A83226] transition-colors duration-300 hover:border-[#A83226] hover:bg-[#A83226] hover:text-[#F4EFE6] sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
            <span>Tanya menu lengkap &amp; promo terbaru via WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Organic curved hill-contour SVG divider flowing into Espresso Dusk Gallery */}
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
            d="M0,48 C290,94 610,20 960,64 C1180,92 1330,62 1440,42 L1440,110 L0,110 Z"
            fill="#D98A42"
            fillOpacity="0.16"
          />
          <path
            d="M0,62 C320,104 650,32 1010,74 C1210,96 1350,74 1440,56 L1440,110 L0,110 Z"
            fill="#211612"
          />
        </svg>
      </div>
    </section>
  );
};
