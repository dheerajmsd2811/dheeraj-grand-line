"use client";

import React from "react";
import Link from "next/link";
import { Compass, Ship } from "lucide-react";
import { useVoyage } from "@/context/VoyageContext";
import { LogPose } from "@/components/LogPose";
import { SoundController } from "@/components/SoundController";

export function ThousandSunnyHub() {
  const {
    currentRoute,
    currentDestination,
    activeShip,
    openMap,
    navigateToDestination,
    treasuresFound,
  } = useVoyage();

  const isSunny = activeShip === "sunny";

  return (
    <>
      {/* Minimalist Grand Line Top Horizon Header (No conventional hamburger/dropdown clutter) */}
      <header className="fixed inset-x-0 top-0 z-[70] border-b border-white/10 bg-slate-950/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Brand Anchor */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateToDestination("dawn-island", "/");
              }}
              aria-label="Dheeraj Kumar Home — Dawn Island"
              className="group flex items-center gap-2.5 rounded-full py-1 pr-2 text-white transition hover:opacity-90"
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-lg border shadow-sm transition-colors duration-500 ${
                  isSunny
                    ? "border-amber-400/60 bg-gradient-to-br from-amber-500/25 to-orange-500/20"
                    : "border-sky-400/45 bg-gradient-to-br from-sky-500/20 to-amber-500/15"
                }`}
              >
                <svg viewBox="0 0 64 64" width="20" height="20" fill="none" aria-hidden="true">
                  <rect x="16" y="12" width="6" height="40" fill="#f59e0b" />
                  <path d="M28 15A17 17 0 0 1 28 49" stroke="currentColor" strokeWidth="6" />
                </svg>
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-crest text-sm font-bold tracking-[0.16em] text-white">
                  DHEERAJ
                </span>
                <span className="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-amber-300/90">
                  Developer Ecosystem
                </span>
              </span>
            </Link>

            {/* Context-Aware Ship & Current Island Status */}
            <div className="hidden max-w-[300px] items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 md:flex">
              <Ship
                className={`h-3.5 w-3.5 shrink-0 ${isSunny ? "text-amber-300" : "text-sky-300"}`}
                aria-hidden="true"
              />
              <span className="truncate font-mono-tech text-[10px] uppercase tracking-wider text-slate-200">
                {isSunny ? "Thousand Sunny" : "Going Merry"} · {currentDestination.islandName}
              </span>
            </div>
          </div>

          {/* Right Utilities: Relics, Sound Toggle, Quick Blog/Work Pills, Grand Line Chart CTA */}
          <div className="flex items-center gap-2">
            {treasuresFound.length > 0 && (
              <span
                title="Grand Line Relics Discovered"
                className="hidden items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/10 px-2.5 py-1 font-mono-tech text-[11px] text-amber-300 sm:inline-flex"
              >
                ★ {treasuresFound.length}/5
              </span>
            )}

            <Link
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                navigateToDestination("library-of-ohara", "/blog");
              }}
              aria-current={currentRoute.startsWith("/blog") ? "page" : undefined}
              className={`hidden rounded-full border px-3 py-1.5 text-xs font-medium transition lg:inline-flex ${
                currentRoute.startsWith("/blog")
                  ? "border-amber-300/60 bg-amber-400/15 text-amber-200"
                  : "border-white/15 bg-white/5 text-slate-200 hover:border-amber-300/40 hover:text-white"
              }`}
            >
              Library of Ohara
            </Link>

            <SoundController compact />

            <button
              type="button"
              onClick={openMap}
              data-cursor="travel"
              aria-label="Open Grand Line Sea Chart navigation"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                isSunny
                  ? "border-amber-300/60 bg-amber-400/20 text-amber-200 hover:bg-amber-400/30 hover:text-white"
                  : "border-sky-300/45 bg-sky-400/15 text-sky-100 hover:border-amber-300/60 hover:text-white"
              }`}
            >
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Grand Line Map</span>
            </button>

            <Link
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateToDestination("loguetown", "/contact");
              }}
              className="hidden rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-amber-300 sm:inline-flex"
            >
              Loguetown ↗
            </Link>
          </div>
        </div>
      </header>

      {/* Persistent Floating Circular Log Pose Trigger (Compact circle on mobile, full pill on md+) */}
      <div className="fixed bottom-4 left-4 z-[75] md:hidden">
        <LogPose compact />
      </div>
      <div className="fixed bottom-6 left-6 z-[75] hidden md:block">
        <LogPose />
      </div>
    </>
  );
}
