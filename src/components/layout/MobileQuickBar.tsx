"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, MessageCircle } from "lucide-react";

import { NADIKA_CONFIG, buildWhatsAppUrl } from "@/config/nadika";
import { CloudSweepLayer } from "@/components/ui/CloudSweepLayer";
import { triggerTactileRipple } from "@/lib/motion";


export function MobileQuickBar() {
  const [visible, setVisible] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const heroThreshold = Math.max(window.innerHeight * 0.72, 480);
      const delta = currentY - lastScrollYRef.current;

      if (currentY <= heroThreshold) {
        setVisible(false);
        lastScrollYRef.current = currentY;
        return;
      }

      if (delta > 6) {
        // Scrolling down -> hide cleanly
        setVisible(false);
        lastScrollYRef.current = currentY;
      } else if (delta < -6) {
        // Scrolling up -> fade up smoothly
        setVisible(true);
        lastScrollYRef.current = currentY;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(
    NADIKA_CONFIG.contact.templates.reservationDefault
  );

  return (
    <div
      suppressHydrationWarning
      aria-hidden={!visible}
      className={`fixed inset-x-4 bottom-4 z-30 transition-all duration-400 ease-out md:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <div className="nadika-glass mx-auto grid w-full grid-cols-2 gap-2 rounded-full p-1.5 shadow-lg shadow-black/30">
        <a
          href={NADIKA_CONFIG.location.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-3.5 py-2.5 text-xs font-medium text-[#F4EFE6] transition-colors active:bg-[#F4EFE6]/10"
        >
          <MapPin className="h-3.5 w-3.5 text-[#E5A052]" strokeWidth={1.5} />
          <span>Rute Maps</span>
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onPointerDown={triggerTactileRipple}
          className="btn-nadika-primary inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-3.5 py-2.5 text-xs font-semibold"
        >
          <CloudSweepLayer />
          <MessageCircle
            className="relative z-10 h-3.5 w-3.5"
            strokeWidth={1.5}
          />
          <span className="relative z-10">Chat WA</span>
        </a>
      </div>
    </div>
  );
};
