"use client";

import { useEffect, type PointerEvent, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

export interface BidirectionalRevealOptions {
  duration?: number;
  stagger?: number;
  yDown?: number;
  yUp?: number;
  ease?: string;
};

/**
 * Bidirectional GSAP ScrollTrigger reveal (onEnter + onEnterBack).
 * Clamps `start` only (never `end`) and kills in-flight tweens on leave
 * so elements near the bottom of the page never get stuck at opacity 0.
 */
export function bindBidirectionalReveal(
  triggerEl: HTMLElement,
  targets: gsap.TweenTarget,
  options: BidirectionalRevealOptions = {}
) {
  const {
    duration = 0.54,
    stagger = 0.065,
    yDown = 24,
    yUp = -16,
    ease = "power3.out",
  } = options;

  const list = gsap.utils.toArray<HTMLElement>(targets);
  if (list.length === 0) return;

  gsap.set(list, { opacity: 0, y: yDown });

  ScrollTrigger.create({
    trigger: triggerEl,
    start: "clamp(top 92%)",
    end: "bottom 8%",
    onEnter: () => {
      gsap.fromTo(
        list,
        { opacity: 0, y: yDown },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease,
          overwrite: "auto",
          clearProps: "transform",
        }
      );
    },
    onEnterBack: () => {
      gsap.fromTo(
        list,
        { opacity: 0, y: yUp },
        {
          opacity: 1,
          y: 0,
          duration: duration * 0.9,
          stagger: stagger * 0.85,
          ease,
          overwrite: "auto",
          clearProps: "transform",
        }
      );
    },
    onLeave: () => {
      gsap.killTweensOf(list);
      gsap.set(list, { opacity: 0, y: yUp });
    },
    onLeaveBack: () => {
      gsap.killTweensOf(list);
      gsap.set(list, { opacity: 0, y: yDown });
    },
  });
};

/**
 * Bidirectional editorial clip-path curtain reveal for featured photography.
 */
export function bindBidirectionalClipReveal(
  triggerEl: HTMLElement,
  targets: gsap.TweenTarget
) {
  const list = gsap.utils.toArray<HTMLElement>(targets);
  if (list.length === 0) return;

  gsap.set(list, {
    clipPath: "inset(12% 0% 0% 0%)",
    scale: 1.045,
    opacity: 0.78,
  });

  ScrollTrigger.create({
    trigger: triggerEl,
    start: "clamp(top 90%)",
    end: "bottom 8%",
    onEnter: () => {
      gsap.fromTo(
        list,
        { clipPath: "inset(12% 0% 0% 0%)", scale: 1.045, opacity: 0.78 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "clipPath,transform",
        }
      );
    },
    onEnterBack: () => {
      gsap.fromTo(
        list,
        { clipPath: "inset(0% 0% 10% 0%)", scale: 1.035, opacity: 0.82 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "clipPath,transform",
        }
      );
    },
    onLeave: () => {
      gsap.killTweensOf(list);
      gsap.set(list, {
        clipPath: "inset(0% 0% 10% 0%)",
        scale: 1.035,
        opacity: 0.82,
      });
    },
    onLeaveBack: () => {
      gsap.killTweensOf(list);
      gsap.set(list, {
        clipPath: "inset(12% 0% 0% 0%)",
        scale: 1.045,
        opacity: 0.78,
      });
    },
  });
};

/**
 * Optical 35mm lens rack-focus reveal (S7):
 * Pulls imagery smoothly from subtle film blur into crisp focus as user scrolls.
 */
export function bindOpticalRackFocus(
  targets: gsap.TweenTarget
) {
  const list = gsap.utils.toArray<HTMLElement>(targets);
  if (list.length === 0) return;

  list.forEach((el) => {
    gsap.fromTo(
      el,
      { filter: "blur(9px)", scale: 1.045, opacity: 0.58 },
      {
        filter: "blur(0px)",
        scale: 1,
        opacity: 1,
        ease: "none",
        clearProps: "filter",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          end: "top 44%",
          scrub: 0.35,
        },
      }
    );
  });
};

/**
 * Progressive-enhancement View Transitions API wrapper (S15).
 * Runs immediate fallback if unsupported or prefers-reduced-motion is active.
 */
export function navigateWithTransition(navigate: () => void) {
  if (typeof document === "undefined") {
    navigate();
    return;
  }

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const docWithVT = document as Document & {
    startViewTransition?: (callback: () => void) => void;
  };

  if (prefersReduced || typeof docWithVT.startViewTransition !== "function") {
    navigate();
    return;
  }

  docWithVT.startViewTransition(() => {
    navigate();
  });
};

/**
 * Tactile adaptive ripple spawned on pointerdown (respects reduced motion).
 */
export function triggerTactileRipple(
  event: PointerEvent<HTMLElement>
) {
  if (event.button !== 0) return;
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const ripple = document.createElement("span");
  ripple.className = "btn-ripple";
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left}px`;
  ripple.style.top = `${event.clientY - rect.top}px`;
  target.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove(), {
    once: true,
  });
};

/**
 * Non-destructive celebration particle burst on form success.
 * Uses a fixed overlay layer whenever the anchor element clips overflow.
 */
export function triggerCelebrationBurst(
  anchorEl: HTMLElement | null,
  palette: string[] = ["#E5A052", "#A83226", "#F4EFE6", "#D98A42"]
) {
  if (!anchorEl || typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const rect = anchorEl.getBoundingClientRect();
  const layer = document.createElement("span");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText =
    `position:fixed;left:${rect.left}px;top:${rect.top}px;` +
    `width:${rect.width}px;height:${rect.height}px;` +
    "pointer-events:none;overflow:visible;z-index:130;";
  document.body.appendChild(layer);

  const count = 20;
  let remaining = count;

  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("span");
    dot.style.cssText =
      "position:absolute;left:50%;top:50%;width:7px;height:7px;pointer-events:none;" +
      `background:${palette[i % palette.length]};` +
      `border-radius:${i % 3 === 0 ? "9999px" : "2px"};`;
    layer.appendChild(dot);

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const dist = 48 + Math.random() * 64;

    gsap.fromTo(
      dot,
      { x: 0, y: 0, scale: 0, rotation: 0, opacity: 1 },
      {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 14,
        scale: 0.7 + Math.random() * 0.8,
        rotation: (Math.random() - 0.5) * 300,
        opacity: 0,
        duration: 0.8 + Math.random() * 0.35,
        ease: "power3.out",
        onComplete: () => {
          dot.remove();
          remaining -= 1;
          if (remaining === 0) {
            layer.remove();
          }
        },
      }
    );
  }
};

const FOCUSABLE_SELECTOR =
  'a[href], area[href], button:not(:disabled), input:not(:disabled):not([type="hidden"]), ' +
  'select:not(:disabled), textarea:not(:disabled), details > summary:first-of-type, ' +
  '[contenteditable]:not([contenteditable="false"]), [tabindex]:not([tabindex="-1"])';

function getVisibleFocusables(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  ).filter((el) => {
    if (el.closest("[hidden], [inert]")) return false;
    const style = window.getComputedStyle(el);
    if (
      style.display === "none" ||
      style.visibility === "hidden" ||
      style.visibility === "collapse"
    ) {
      return false;
    }
    return el.getClientRects().length > 0;
  });
};

/**
 * Accessible keyboard focus trap for modals & mobile drawers:
 * - Saves previously focused trigger and restores focus on close
 * - Traps Tab / Shift+Tab cleanly inside the overlay
 * - Closes on Escape
 */
export function useFocusTrap(
  containerRef: RefObject<HTMLElement | null>,
  isOpen: boolean,
  onClose: () => void
) {
  useEffect(() => {
    if (!isOpen) return;

    const container = containerRef.current;
    if (!container) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const focusables = getVisibleFocusables(container);
    if (focusables.length > 0) {
      focusables[0].focus();
    } else {
      if (!container.hasAttribute("tabindex")) {
        container.setAttribute("tabindex", "-1");
      }
      container.focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const currentFocusables = getVisibleFocusables(container);
      if (currentFocusables.length === 0) {
        event.preventDefault();
        container.focus();
        return;
      }

      const first = currentFocusables[0];
      const last = currentFocusables[currentFocusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (
          !(active instanceof HTMLElement) ||
          !container.contains(active) ||
          active === first ||
          active === container
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        !(active instanceof HTMLElement) ||
        !container.contains(active) ||
        active === last
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused && previouslyFocused.isConnected) {
        previouslyFocused.focus();
      }
    };
  }, [containerRef, isOpen, onClose]);
};
