"use client";

import { useEffect, useState } from "react";


interface MelbourneClockState {
  timeLabel: string;
  statusLabel: string;
  isOpen: boolean;
  isGoldenHour: boolean;
};

function getMelbournePresence(): MelbourneClockState {
  const now = new Date();
  const timeFormatter = new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Melbourne",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = timeFormatter.formatToParts(now);
  const hourStr = parts.find((p) => p.type === "hour")?.value ?? "16";
  const minuteStr = parts.find((p) => p.type === "minute")?.value ?? "00";
  const hour = Number(hourStr);
  const minute = Number(minuteStr);
  const decimalHour = hour + minute / 60;

  const isOpen = decimalHour >= 13 && decimalHour < 21;
  const isGoldenHour = decimalHour >= 16 && decimalHour < 18.5;

  let statusLabel = "Buka 13.00";
  if (isGoldenHour) {
    statusLabel = "Golden Hour";
  } else if (isOpen) {
    statusLabel = "Buka Sekarang";
  }

  return {
    timeLabel: `${hourStr}:${minuteStr}`,
    statusLabel,
    isOpen,
    isGoldenHour,
  };
};

/**
 * Live Contextual Presence Badge (Navbar Add-On v2).
 * Displays real-time Melbourne (Olinda) clock + open/golden-hour status
 * safely after client mount to prevent SSR hydration mismatch.
 */
export function LiveMelbourneStatus({ compact = false }: { compact?: boolean; }) {
  const [presence, setPresence] = useState<MelbourneClockState | null>(null);

  useEffect(() => {
    const sync = () => setPresence(getMelbournePresence());
    sync();
    const timer = window.setInterval(sync, 30000);
    return () => window.clearInterval(timer);
  }, []);

  if (!presence) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-7 w-28 items-center rounded-full border border-transparent opacity-0"
      />
    );
  }

  return (
    <div
      title="Waktu lokal Olinda, Melbourne (Australia/Melbourne)"
      className={`inline-flex items-center gap-2 rounded-full border border-[#F4EFE6]/14 bg-[#1D1410]/55 px-3 py-1 text-[11px] font-medium tracking-[0.1em] text-[#F4EFE6]/88 uppercase tabular-nums backdrop-blur-sm ${
        compact ? "w-fit" : ""
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          presence.isGoldenHour
            ? "bg-[#E5A052] shadow-[0_0_8px_#E5A052]"
            : presence.isOpen
              ? "bg-[#65B883]"
              : "bg-[#D2C7B9]/55"
        }`}
      />
      <span>Olinda {presence.timeLabel}</span>
      <span aria-hidden="true" className="text-[#F4EFE6]/25">
        &bull;
      </span>
      <span
        className={
          presence.isGoldenHour
            ? "text-[#E5A052]"
            : presence.isOpen
              ? "text-[#F4EFE6]/92"
              : "text-[#D2C7B9]/80"
        }
      >
        {presence.statusLabel}
      </span>
    </div>
  );
};
