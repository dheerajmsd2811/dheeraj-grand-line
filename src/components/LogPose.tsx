"use client";

import React from "react";
import { DESTINATIONS } from "@/data/destinations";
import { useVoyage } from "@/context/VoyageContext";

export function LogPose({ compact = false }: { compact?: boolean }) {
  const {
    currentDestination,
    activeShip,
    visitedIds,
    voyageProgress,
    openMap,
    reducedMotion,
  } = useVoyage();

  const isSunny = activeShip === "sunny";
  const pct = Math.round(voyageProgress * 100);
  // Needle blends destination bearing with fine scroll motion
  const needleRotation = currentDestination.logPoseAngle + Math.round(voyageProgress * 18);

  return (
    <button
      type="button"
      onClick={openMap}
      data-cursor="travel"
      aria-label={`Log Pose (${isSunny ? "Thousand Sunny New World mode" : "Going Merry Grand Line mode"}) pointing to ${currentDestination.islandName} — ${currentDestination.portfolioLabel}. Click to open Grand Line Map.`}
      className={`group relative flex items-center gap-3 rounded-full border text-left shadow-2xl backdrop-blur-xl transition-all duration-500 ${
        isSunny
          ? "border-amber-300/60 bg-gradient-to-r from-[#231407]/90 via-slate-950/85 to-[#0b2a38]/90 shadow-[0_0_28px_rgba(251,191,36,0.28)] hover:border-amber-200"
          : "border-sky-300/45 bg-slate-950/85 shadow-[0_0_24px_rgba(56,189,248,0.24)] hover:border-amber-300/70"
      } ${compact ? "p-1.5" : "py-2 pl-2 pr-4"}`}
    >
      {/* Circular Glass Log Pose Compass */}
      <span
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-500 ${
          isSunny
            ? "border-amber-400 bg-[radial-gradient(circle_at_35%_30%,#f59e0b44,#0b2538_70%)] shadow-[0_0_16px_rgba(251,191,36,0.45)]"
            : "border-sky-300/75 bg-[radial-gradient(circle_at_35%_30%,#38bdf833,#071629_72%)] shadow-[0_0_14px_rgba(56,189,248,0.35)]"
        }`}
      >
        {/* Sunny Sunburst Mane Ring (Visible after Enies Lobby Transformation!) */}
        {isSunny && (
          <svg
            viewBox="0 0 48 48"
            className={`pointer-events-none absolute -inset-1 h-[52px] w-[52px] text-amber-400/70 ${
              reducedMotion ? "" : "animate-spin"
            }`}
            style={{ animationDuration: "24s" }}
            aria-hidden="true"
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <polygon
                key={i}
                points="24,1 26,5 22,5"
                fill="currentColor"
                transform={`rotate(${i * 30} 24 24)`}
              />
            ))}
          </svg>
        )}

        {/* Rotating Magnetic Log Pose Needle */}
        <svg
          viewBox="0 0 36 36"
          className="relative z-10 h-8 w-8"
          style={{
            transform: `rotate(${needleRotation}deg)`,
            transition: reducedMotion
              ? "none"
              : "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          aria-hidden="true"
        >
          <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <polygon
            points="18,3 21.5,18 14.5,18"
            fill={isSunny ? "#fbbf24" : "#38bdf8"}
          />
          <polygon points="18,33 20.5,18 15.5,18" fill="#64748b" />
          <circle cx="18" cy="18" r="2.4" fill="#fffbeb" />
        </svg>

        {/* Voyage Progress Ring */}
        <svg
          viewBox="0 0 44 44"
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="22"
            cy="22"
            r="19.5"
            fill="none"
            stroke={isSunny ? "rgba(251, 191, 36, 0.75)" : "rgba(56, 189, 248, 0.65)"}
            strokeWidth="2"
            strokeDasharray={122.5}
            strokeDashoffset={122.5 - 122.5 * Math.max(0.08, voyageProgress)}
            className="transition-[stroke-dashoffset] duration-300"
          />
        </svg>
      </span>

      {!compact && (
        <span className="min-w-0">
          <span className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em]">
            <span className={isSunny ? "text-amber-300" : "text-sky-300"}>
              {isSunny ? "Sunny Log Pose" : "Merry Log Pose"}
            </span>
            <span className="text-slate-500">·</span>
            <span className="text-slate-300">
              {visitedIds.length}/{DESTINATIONS.length}
            </span>
          </span>
          <span className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-white">
            <span className="truncate">{currentDestination.islandName}</span>
            <span className="font-normal text-slate-400">
              ({currentDestination.portfolioLabel})
            </span>
            <span className="font-mono-tech text-[10px] text-amber-300">{pct}%</span>
          </span>
        </span>
      )}
    </button>
  );
}
