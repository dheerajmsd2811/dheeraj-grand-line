"use client";

import React from "react";
import Image from "next/image";
import { GOING_MERRY_ART, THOUSAND_SUNNY_ART } from "@/data/destinations";
import { useVoyage } from "@/context/VoyageContext";

interface ShipVoyageLayerProps {
  shipProgress: number; // 0 to 1 across the voyage
}

export function ShipVoyageLayer({ shipProgress }: ShipVoyageLayerProps) {
  const { activeShip, currentDestination, reducedMotion } = useVoyage();
  const isSunny = activeShip === "sunny";

  // Horizontal travel across viewport sea-lane clear of the bottom-left Log Pose (34% -> 78%)
  const horizontalPct = reducedMotion
    ? 36
    : 34 + Math.sin(shipProgress * Math.PI * 2) * 8 + shipProgress * 42;
  const clampedX = Math.max(34, Math.min(78, horizontalPct));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[15] h-36 overflow-hidden sm:h-44"
    >
      {/* Atmospheric Sky-to-Sea Reflections & Moving Clouds */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background: `linear-gradient(180deg, transparent 0%, ${currentDestination.palette.seaTop}44 45%, ${currentDestination.palette.seaBottom}cc 100%)`,
        }}
      />

      {/* Seagulls & Wind Streaks */}
      {!reducedMotion && (
        <svg
          viewBox="0 0 1200 140"
          className="absolute inset-x-0 top-0 h-20 w-full opacity-45"
          style={{
            transform: `translate3d(${-shipProgress * 90}px, 0, 0)`,
          }}
        >
          <path d="M180 42 Q190 30 200 42 Q210 30 220 42" fill="none" stroke="#e2e8f0" strokeWidth="1.8" />
          <path d="M460 28 Q468 18 476 28 Q484 18 492 28" fill="none" stroke="#fde68a" strokeWidth="1.5" />
          <path d="M840 50 Q850 38 860 50 Q870 38 880 50" fill="none" stroke="#e2e8f0" strokeWidth="1.8" />
          <line x1="120" y1="68" x2="260" y2="68" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="16 10" />
          <line x1="680" y1="74" x2="860" y2="74" stroke="rgba(255,255,255,0.18)" strokeWidth="1" strokeDasharray="20 12" />
        </svg>
      )}

      {/* Sailing Ship Vessel (Going Merry pre-Enies Lobby -> Thousand Sunny post-Enies Lobby) */}
      <div
        className="absolute bottom-6 hidden transition-[left] duration-300 ease-out md:block"
        style={{
          left: `${clampedX}%`,
        }}
      >
        <div
          className={`relative flex items-center gap-2.5 rounded-2xl border p-1.5 pr-3 shadow-2xl backdrop-blur-md transition-all duration-700 ${
            isSunny
              ? "border-amber-300/60 bg-slate-950/75 shadow-[0_0_28px_rgba(251,191,36,0.3)]"
              : "border-sky-200/45 bg-slate-950/75 shadow-[0_0_24px_rgba(56,189,248,0.25)]"
          } ${reducedMotion ? "" : "animate-ship-bob"}`}
        >
          <div className="relative h-12 w-20 overflow-hidden rounded-xl border border-white/15">
            <Image
              src={isSunny ? THOUSAND_SUNNY_ART : GOING_MERRY_ART}
              alt={isSunny ? "Thousand Sunny sailing" : "Going Merry sailing"}
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
          <div className="leading-tight">
            <div
              className={`font-crest text-[10px] font-bold tracking-[0.14em] ${
                isSunny ? "text-amber-300" : "text-sky-200"
              }`}
            >
              {isSunny ? "THOUSAND SUNNY" : "GOING MERRY"}
            </div>
            <div className="font-mono-tech text-[9px] text-slate-300">
              {currentDestination.islandName}
            </div>
          </div>
        </div>
      </div>

      {/* Animated Foreground Ocean Waves & Foam */}
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="absolute bottom-0 h-14 w-[130%] opacity-65"
        style={{
          transform: reducedMotion
            ? undefined
            : `translate3d(${-(shipProgress * 220) % 240}px, 0, 0)`,
        }}
      >
        <path
          d="M0 45 Q 90 20, 180 45 T 360 45 T 540 45 T 720 45 T 900 45 T 1080 45 T 1260 45 T 1440 45 L 1440 90 L 0 90 Z"
          fill={currentDestination.palette.seaBottom}
          opacity="0.85"
        />
        <path
          d="M0 55 Q 90 36, 180 55 T 360 55 T 540 55 T 720 55 T 900 55 T 1080 55 T 1260 55 T 1440 55"
          fill="none"
          stroke={isSunny ? "rgba(251,191,36,0.35)" : "rgba(186,230,253,0.35)"}
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
