"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import type { GalleryItem } from "@/config/nadika";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { SafeImage } from "@/components/ui/SafeImage";
import { useFocusTrap } from "@/lib/motion";


interface LightboxModalProps {
  items: readonly GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
};

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const { stopScroll, startScroll } = useSmoothScroll();
  const dialogRef = useRef<HTMLDivElement>(null);
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useFocusTrap(dialogRef, isOpen, onClose);

  useEffect(() => {
    if (!isOpen) return;

    stopScroll();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" && activeIndex !== null) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === "ArrowRight" && activeIndex !== null) {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      startScroll();
    };
  }, [
    isOpen,
    activeIndex,
    items.length,
    onChangeIndex,
    stopScroll,
    startScroll,
  ]);

  if (!isOpen || activeIndex === null) return null;

  const current = items[activeIndex];
  const prevIndex = (activeIndex - 1 + items.length) % items.length;
  const nextIndex = (activeIndex + 1) % items.length;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Galeri foto ${String(activeIndex + 1).padStart(2, "0")} — ${current.moodLabel}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#18110E]/95 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl flex-col gap-4"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Minimal Top Bar: Number, Category, Time */}
        <div className="flex items-center justify-between text-xs tracking-widest text-[#D2C7B9] uppercase">
          <div className="flex items-center gap-3 tabular-nums">
            <span className="font-semibold text-[#E5A052]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <span aria-hidden="true" className="text-[#F4EFE6]/25">
              &bull;
            </span>
            <span className="text-[#F4EFE6]/92">{current.moodLabel}</span>
            <span aria-hidden="true" className="text-[#F4EFE6]/25">
              &bull;
            </span>
            <span>{current.timeHint}</span>
          </div>

          <Magnetic>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau foto"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/16 bg-[#261A14]/80 text-[#F4EFE6] transition-colors hover:border-[#E5A052]/70 hover:text-[#E5A052]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </Magnetic>
        </div>

        {/* Full-bleed Image Frame */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#F4EFE6]/12 bg-[#1D1410]">
          <SafeImage
            src={current.src}
            alt={current.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
            priority
          />

          <div className="absolute top-1/2 left-3 -translate-y-1/2 sm:left-4">
            <Magnetic>
              <button
                type="button"
                onClick={() => onChangeIndex(prevIndex)}
                aria-label="Foto sebelumnya"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/18 bg-[#1D1410]/72 text-[#F4EFE6] backdrop-blur-md transition-colors hover:border-[#E5A052]/80 hover:bg-[#1D1410]/92"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </Magnetic>
          </div>

          <div className="absolute top-1/2 right-3 -translate-y-1/2 sm:right-4">
            <Magnetic>
              <button
                type="button"
                onClick={() => onChangeIndex(nextIndex)}
                aria-label="Foto berikutnya"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/18 bg-[#1D1410]/72 text-[#F4EFE6] backdrop-blur-md transition-colors hover:border-[#E5A052]/80 hover:bg-[#1D1410]/92"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </div>
  );
};
