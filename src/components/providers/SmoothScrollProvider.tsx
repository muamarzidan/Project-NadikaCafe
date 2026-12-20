"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";


gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  stopScroll: () => void;
  startScroll: () => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  stopScroll: () => {},
  startScroll: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
};

export function SmoothScrollProvider({ children }: { children: ReactNode; }) {
  const lenisRef = useRef<Lenis | null>(null);
  const prevOverflowRef = useRef<string | null>(null);
  const prevPaddingRightRef = useRef<string | null>(null);
  const scrollLockedRef = useRef(false);

  useEffect(() => {
    const refreshScrollTrigger = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("load", refreshScrollTrigger);
    void document.fonts?.ready.then(refreshScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return () => {
        window.removeEventListener("load", refreshScrollTrigger);
      };
    }

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.14,
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on("scroll", handleScroll);

    const tickerUpdate = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerUpdate);
    gsap.ticker.lagSmoothing(0);

    window.addEventListener("resize", refreshScrollTrigger, { passive: true });

    return () => {
      window.removeEventListener("load", refreshScrollTrigger);
      window.removeEventListener("resize", refreshScrollTrigger);
      gsap.ticker.remove(tickerUpdate);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = -72) => {
      const lenis = lenisRef.current;

      const resolveElement = (selector: string): HTMLElement | null => {
        if (selector.startsWith("#")) {
          let rawId = selector.slice(1);
          try {
            rawId = decodeURIComponent(rawId);
          } catch {
            return null;
          }
          return document.getElementById(rawId);
        }
        return document.querySelector<HTMLElement>(selector);
      };

      const resolvedTarget =
        typeof target === "string" ? resolveElement(target) ?? target : target;

      if (lenis) {
        lenis.scrollTo(resolvedTarget, {
          offset,
          duration: 0.85,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "auto" });
      } else if (resolvedTarget instanceof HTMLElement) {
        const top =
          resolvedTarget.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
      }
    },
    []
  );

  const stopScroll = useCallback(() => {
    if (scrollLockedRef.current) return;
    scrollLockedRef.current = true;
    prevOverflowRef.current = document.body.style.overflow;
    prevPaddingRightRef.current = document.body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      const currentPad =
        parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = `${currentPad + scrollbarWidth}px`;
    }

    lenisRef.current?.stop();
    document.body.style.overflow = "hidden";
  }, []);

  const startScroll = useCallback(() => {
    if (!scrollLockedRef.current) return;
    scrollLockedRef.current = false;
    lenisRef.current?.start();
    document.body.style.overflow = prevOverflowRef.current ?? "";
    document.body.style.paddingRight = prevPaddingRightRef.current ?? "";
    prevOverflowRef.current = null;
    prevPaddingRightRef.current = null;
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, stopScroll, startScroll }}>
      {children}
    </SmoothScrollContext.Provider>
  );
};
