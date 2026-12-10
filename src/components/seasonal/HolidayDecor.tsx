"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Christmas decorations, shown automatically from 1 December to 6 January (visitor's local date)
 * and gone the rest of the year — no deploy needed to switch them on or off.
 * Decided on the client so cached/ISR pages never get stuck showing (or hiding) them.
 */
export function isHolidaySeason(d: Date) {
  const m = d.getMonth();
  return m === 11 || (m === 0 && d.getDate() <= 6);
}

function useHolidaySeason() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(isHolidaySeason(new Date())), []);
  return on;
}

// Baubles hanging from the bottom edge of the header: [left %, string length px, size px, colour]
const BAUBLES: [number, number, number, string][] = [
  [3, 10, 14, "#D64545"], [9, 18, 12, "#F0A500"], [16, 7, 15, "#00BFA5"], [24, 15, 12, "#FAFAF8"],
  [31, 9, 14, "#D64545"], [39, 20, 13, "#F0A500"], [47, 11, 15, "#00BFA5"], [55, 17, 12, "#D64545"],
  [62, 8, 14, "#FAFAF8"], [70, 16, 13, "#F0A500"], [77, 10, 15, "#00BFA5"], [85, 19, 12, "#D64545"],
  [92, 9, 14, "#F0A500"], [98, 14, 12, "#00BFA5"],
];

export function HolidayGarland() {
  const on = useHolidaySeason();
  if (!on) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-full h-10 overflow-visible">
      {BAUBLES.map(([left, len, size, colour], i) => (
        <span
          key={left}
          className={`holiday-bauble absolute top-0 flex flex-col items-center ${i % 2 ? "hidden sm:flex" : ""}`}
          style={{ left: `${left}%`, animationDelay: `${(i % 5) * -0.7}s` }}
        >
          <span className="w-px bg-soulo-gold/60" style={{ height: len }} />
          <svg width={size} height={size + 4} viewBox="0 0 20 24">
            <rect x="7" y="0" width="6" height="4" rx="1" fill="#C9A227" />
            <circle cx="10" cy="14" r="9" fill={colour} />
            <circle cx="10" cy="14" r="9" fill="none" stroke="rgba(0,0,0,.15)" />
            <ellipse cx="7" cy="11" rx="2.4" ry="3.2" fill="rgba(255,255,255,.55)" />
          </svg>
        </span>
      ))}
    </div>
  );
}

const DISMISS_KEY = "soulo-holiday-ribbon-dismissed";

export function HolidayRibbon() {
  const on = useHolidaySeason();
  const [dismissed, setDismissed] = useState(true);
  useEffect(() => {
    try {
      setDismissed(localStorage.getItem(DISMISS_KEY) === String(new Date().getFullYear()));
    } catch {
      setDismissed(false);
    }
  }, []);
  if (!on || dismissed) return null;

  const close = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_KEY, String(new Date().getFullYear()));
    } catch {
      /* storage unavailable — dismiss for this page view only */
    }
  };

  return (
    <div className="holiday-ribbon text-soulo-white text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-center gap-x-3 gap-y-1 flex-wrap text-center">
        <span aria-hidden>🎄</span>
        <span className="font-medium">Happy holidays from SouloSpotter!</span>
        <Link href="/guides/white-christmas" className="underline underline-offset-2 hover:text-soulo-gold">
          Snowy Christmas trips
        </Link>
        <span aria-hidden className="text-white/40">·</span>
        <Link href="/guides/beach-christmas" className="underline underline-offset-2 hover:text-soulo-gold">
          Beach Christmas trips
        </Link>
        <button
          type="button"
          onClick={close}
          aria-label="Dismiss holiday message"
          className="ml-1 rounded px-1.5 text-white/70 hover:text-white hover:bg-white/10"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
