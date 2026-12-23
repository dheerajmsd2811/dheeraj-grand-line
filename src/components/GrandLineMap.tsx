"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, Check, Navigation, Ship, X, ArrowRight, BookOpen } from "lucide-react";
import {
  DESTINATIONS,
  Destination,
  GOING_MERRY_ART,
  MAP_DESTINATIONS,
  THOUSAND_SUNNY_ART,
} from "@/data/destinations";
import { useVoyage } from "@/context/VoyageContext";

export function GrandLineMap() {
  const {
    isMapOpen,
    closeMap,
    currentDestination,
    activeShip,
    visitedIds,
    navigateToDestination,
    navigateToRoute,
    playSfx,
    reducedMotion,
    currentRoute,
  } = useVoyage();

  const [hoveredDest, setHoveredDest] = useState<Destination | null>(null);
  const [sailingTarget, setSailingTarget] = useState<Destination | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const focusedDest = sailingTarget ?? hoveredDest ?? currentDestination;
  const isSunny = activeShip === "sunny";

  // SVG coordinates (viewBox 1000 x 560) for animated ship route interpolation
  const currentSvgPt = useMemo(
    () => ({
      x: currentDestination.mapCoords.x * 10,
      y: currentDestination.mapCoords.y * 5.6,
    }),
    [currentDestination]
  );

  const targetSvgPt = useMemo(
    () => ({
      x: focusedDest.mapCoords.x * 10,
      y: focusedDest.mapCoords.y * 5.6,
    }),
    [focusedDest]
  );

  useEffect(() => {
    if (!isMapOpen) {
      setSailingTarget(null);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        const curr = hoveredDest ?? currentDestination;
        const idx = MAP_DESTINATIONS.findIndex((d) => d.id === curr.id);
        const next = MAP_DESTINATIONS[(idx + 1) % MAP_DESTINATIONS.length];
        setHoveredDest(next);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        const curr = hoveredDest ?? currentDestination;
        const idx = MAP_DESTINATIONS.findIndex((d) => d.id === curr.id);
        const prev =
          MAP_DESTINATIONS[(idx - 1 + MAP_DESTINATIONS.length) % MAP_DESTINATIONS.length];
        setHoveredDest(prev);
      } else if (e.key === "Enter" && hoveredDest) {
        const activeEl = document.activeElement;
        if (activeEl && (activeEl.tagName === "BUTTON" || activeEl.tagName === "A")) return;
        e.preventDefault();
        handleSelectIsland(hoveredDest);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMapOpen, hoveredDest, currentDestination]);

  const handleSelectIsland = (dest: Destination, customRoute?: string) => {
    const cleanCurrent = currentRoute.replace(/\/+$/, "") || "/";
    // When on `/` continuous voyage, clicking an island marker guides camera along the ocean (except Blog hub)
    const target =
      customRoute ??
      (cleanCurrent === "/" && dest.id !== "library-of-ohara"
        ? `/#${dest.sectionAnchor}`
        : dest.route);

    if (reducedMotion) {
      navigateToDestination(dest.id, target);
      return;
    }
    setSailingTarget(dest);
    playSfx("wave");
    window.setTimeout(() => {
      navigateToDestination(dest.id, target);
    }, 460);
  };

  return (
    <AnimatePresence>
      {isMapOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Grand Line Parchment Navigation Map"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.05 : 0.28 }}
          className="fixed inset-0 z-[100] flex flex-col bg-[#08121f]/95 text-slate-100 backdrop-blur-xl"
        >
          {/* Top Nautical Header */}
          <div className="flex items-center justify-between border-b border-amber-400/25 bg-[#0c1828]/90 px-4 py-3 sm:px-8">
            <div className="flex items-center gap-3">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                  isSunny
                    ? "border-amber-300 bg-amber-400/20 text-amber-300"
                    : "border-sky-300 bg-sky-400/20 text-sky-300"
                }`}
              >
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-crest text-base font-bold tracking-[0.14em] text-amber-100 sm:text-lg">
                  GRAND LINE NAVIGATION CHART
                </h2>
                <p className="font-mono-tech text-[11px] text-amber-300/85">
                  Active Vessel: {isSunny ? "Thousand Sunny (New World)" : "Going Merry (Paradise)"} ·{" "}
                  {visitedIds.length}/{DESTINATIONS.length} Explored
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden font-mono-tech text-[11px] text-slate-400 lg:inline">
                Arrows to aim Log Pose · Enter to sail · Esc to close
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeMap}
                aria-label="Close Grand Line Map"
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-100 transition hover:border-amber-300 hover:bg-amber-400/25"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
          </div>

          {/* Parchment Sea Map + Island Directory Split */}
          <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[1fr_360px]">
            {/* Left: Interactive Parchment Sea Chart (Desktop / Tablet Map View) */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#1d2e3d_0%,#0c1724_70%,#060d17_100%)] p-4 sm:p-8">
              <motion.div
                initial={reducedMotion ? false : { scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto my-auto hidden h-[54vh] min-h-[340px] max-h-[540px] w-full max-w-5xl overflow-hidden rounded-3xl border-2 border-amber-600/45 bg-[linear-gradient(135deg,#e9d6b3_0%,#dfc394_48%,#d2b17f_100%)] p-4 text-[#2b1d0e] shadow-[0_24px_80px_rgba(0,0,0,0.65)] md:block"
              >
                {/* Aged Parchment Texture & Compass Rose Grid */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-35"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 25% 30%, rgba(120,75,28,0.18), transparent 55%), linear-gradient(to right, rgba(92,58,24,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(92,58,24,0.14) 1px, transparent 1px)",
                    backgroundSize: "100% 100%, 64px 64px, 64px 64px",
                  }}
                />

                {/* Animated Grand Line Sea Route + Red Line + Context-Aware Sailing Ship */}
                <svg
                  viewBox="0 0 1000 560"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  {/* Calm Belt sea borders */}
                  <line x1="0" y1="68" x2="1000" y2="68" stroke="rgba(43,29,14,0.18)" strokeDasharray="8 8" />
                  <line x1="0" y1="492" x2="1000" y2="492" stroke="rgba(43,29,14,0.18)" strokeDasharray="8 8" />

                  {/* Red Line Divide at Enies Lobby / Midpoint */}
                  <path
                    d="M 490 0 L 520 560"
                    stroke="rgba(166, 48, 36, 0.28)"
                    strokeWidth="16"
                    strokeDasharray="14 6"
                  />

                  {/* Main Grand Line Sea Route */}
                  <path
                    d="M 90 370 Q 145 215 200 213 T 320 370 T 430 190 T 560 364 T 670 202 T 770 347 T 860 202 T 940 325"
                    fill="none"
                    stroke="rgba(120, 62, 18, 0.55)"
                    strokeWidth="3.5"
                    strokeDasharray="10 7"
                  />

                  {/* Animated Active Plot Vector from Current Island to Focused/Target Island */}
                  {(hoveredDest || sailingTarget) && focusedDest.id !== currentDestination.id && (
                    <line
                      x1={currentSvgPt.x}
                      y1={currentSvgPt.y}
                      x2={targetSvgPt.x}
                      y2={targetSvgPt.y}
                      stroke="#b45309"
                      strokeWidth="3"
                      strokeDasharray="6 4"
                    />
                  )}

                  {/* Compass Rose */}
                  <g transform="translate(82, 92)" opacity="0.48">
                    <circle cx="0" cy="0" r="36" fill="none" stroke="#5c3a18" strokeWidth="1.5" />
                    <polygon points="0,-40 7,-7 40,0 7,7 0,40 -7,7 -40,0 -7,-7" fill="#7c4716" />
                  </g>
                </svg>

                {/* Context-Aware Animated Ship Token Moving Along Route */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    left: `${(sailingTarget ?? currentDestination).mapCoords.x}%`,
                    top: `${(sailingTarget ?? currentDestination).mapCoords.y}%`,
                  }}
                  transition={{ duration: reducedMotion ? 0.05 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-12"
                >
                  <div
                    className={`flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold shadow-lg ${
                      isSunny
                        ? "border-amber-700 bg-amber-400 text-slate-950"
                        : "border-sky-900 bg-sky-100 text-slate-950"
                    }`}
                  >
                    <Ship className="h-3 w-3" />
                    <span>{isSunny ? "Sunny" : "Merry"}</span>
                  </div>
                </motion.div>

                {/* 9 Interactive Map Islands */}
                {MAP_DESTINATIONS.map((dest) => {
                  const isCurrent = currentDestination.id === dest.id;
                  const isVisited = visitedIds.includes(dest.id);
                  const isHovered = focusedDest.id === dest.id;

                  return (
                    <button
                      key={dest.id}
                      type="button"
                      onMouseEnter={() => {
                        setHoveredDest(dest);
                        playSfx("compass");
                      }}
                      onFocus={() => setHoveredDest(dest)}
                      onClick={() => handleSelectIsland(dest)}
                      data-cursor="travel"
                      style={{
                        left: `${dest.mapCoords.x}%`,
                        top: `${dest.mapCoords.y}%`,
                      }}
                      aria-label={`Sail to ${dest.islandName} — ${dest.portfolioLabel}${
                        isCurrent ? " (Current Location)" : isVisited ? " (Visited)" : ""
                      }`}
                      className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                    >
                      {isCurrent && (
                        <span
                          className="absolute -inset-2.5 rounded-full border-2 border-amber-700/75 animate-ping"
                          aria-hidden="true"
                        />
                      )}

                      <span
                        className={`relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-2 shadow-lg transition-transform duration-300 lg:h-14 lg:w-14 ${
                          isHovered || isCurrent ? "scale-115" : "group-hover:scale-110"
                        }`}
                        style={{
                          borderColor: isCurrent
                            ? "#92400e"
                            : isHovered
                            ? "#b45309"
                            : "#5c3a18",
                          boxShadow: isHovered || isCurrent ? `0 0 22px ${dest.palette.accent}` : undefined,
                        }}
                      >
                        <Image
                          src={dest.artwork}
                          alt={dest.islandName}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                        {isVisited && !isCurrent && (
                          <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-700 text-white">
                            <Check className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                        )}
                      </span>

                      <span
                        className={`mt-1 flex flex-col items-center whitespace-nowrap rounded-md border px-2 py-0.5 text-center shadow transition ${
                          isCurrent || isHovered
                            ? "border-[#5c3a18] bg-[#2b1d0e] text-amber-100"
                            : "border-[#8c6438]/60 bg-[#f6ead2]/95 text-[#2b1d0e]"
                        }`}
                      >
                        <span className="font-crest text-[10px] font-bold tracking-wider">
                          {dest.islandName}
                        </span>
                        <span
                          className={`font-mono-tech text-[9px] ${
                            isCurrent || isHovered ? "text-amber-300" : "text-[#7c4716]"
                          }`}
                        >
                          {dest.portfolioLabel}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </motion.div>

              {/* Selected Island & Ship Preview Bar */}
              <div className="mx-auto mt-4 flex w-full max-w-5xl flex-col gap-3 rounded-2xl border border-amber-400/25 bg-slate-950/85 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-amber-400/40">
                    <Image
                      src={
                        hoveredDest
                          ? hoveredDest.artwork
                          : isSunny
                          ? THOUSAND_SUNNY_ART
                          : GOING_MERRY_ART
                      }
                      alt={hoveredDest ? hoveredDest.islandName : isSunny ? "Thousand Sunny" : "Going Merry"}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-tech text-[10px] uppercase tracking-widest text-amber-300">
                        {sailingTarget
                          ? "Sailing Now"
                          : hoveredDest
                          ? "Course Plotted"
                          : "Anchored At"}{" "}
                        · {focusedDest.islandName}
                      </span>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-slate-200">
                        {focusedDest.portfolioLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-200">{focusedDest.mapDescription}</p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectIsland(focusedDest)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 transition hover:bg-amber-300"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sail to {focusedDest.islandName}</span>
                  </button>
                  {focusedDest.route !== "/" && !focusedDest.route.startsWith("/#") && (
                    <button
                      type="button"
                      onClick={() => handleSelectIsland(focusedDest, focusedDest.route)}
                      className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:border-amber-300"
                    >
                      Open Page ↗
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right / Mobile Hybrid: Accessible Destination List & Quick Ship Chapters */}
            <aside className="border-t border-amber-400/20 bg-[#091322] p-5 lg:border-l lg:border-t-0">
              <div className="flex items-center justify-between pb-3">
                <div className="flex items-center gap-2">
                  <Ship
                    className={`h-4 w-4 ${isSunny ? "text-amber-300" : "text-sky-300"}`}
                    aria-hidden="true"
                  />
                  <h3 className="font-crest text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                    Grand Line Islands
                  </h3>
                </div>
                <span className="font-mono-tech text-[10px] text-slate-400">9 Ports</span>
              </div>

              <ul className="space-y-1.5">
                {MAP_DESTINATIONS.map((dest, idx) => {
                  const cleanCurrent = currentRoute.replace(/\/+$/, "") || "/";
                  const cleanTarget = dest.route.replace(/\/+$/, "") || "/";
                  const isActive =
                    cleanCurrent === cleanTarget || currentDestination.id === dest.id;

                  return (
                    <li key={dest.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredDest(dest)}
                        onClick={() => handleSelectIsland(dest)}
                        className={`group flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                          isActive
                            ? "border-amber-400/70 bg-amber-400/15 text-white"
                            : "border-white/10 bg-white/[0.03] text-slate-200 hover:border-amber-300/40 hover:bg-white/10"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono-tech text-[10px] text-amber-300/80">
                            0{idx + 1}
                          </span>
                          <div>
                            <div className="text-sm font-semibold">
                              {dest.islandName}{" "}
                              <span className="text-xs font-normal text-slate-400">
                                — {dest.portfolioLabel}
                              </span>
                            </div>
                          </div>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-amber-300"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Dedicated Quick Links for /about & Enies Lobby Transformation */}
              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    closeMap();
                    navigateToRoute("/about");
                  }}
                  className="rounded-xl border border-amber-300/25 bg-amber-400/10 px-3 py-2 text-left transition hover:border-amber-300"
                >
                  <div className="font-mono-tech text-[9px] uppercase text-amber-300">
                    Origin Story
                  </div>
                  <div className="text-xs font-semibold text-white">About Me</div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeMap();
                    navigateToRoute("/#act-enies-lobby");
                  }}
                  className="rounded-xl border border-red-400/30 bg-red-500/10 px-3 py-2 text-left transition hover:border-red-300"
                >
                  <div className="font-mono-tech text-[9px] uppercase text-red-300">
                    Act 3 Finale
                  </div>
                  <div className="text-xs font-semibold text-white">Enies Lobby</div>
                </button>
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs text-slate-300">
                <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-widest text-amber-300">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Log Pose Guidance</span>
                </div>
                <p className="mt-1 leading-relaxed text-slate-400">
                  Press <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-white">M</kbd>{" "}
                  anytime to open this chart, or <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-white">Esc</kbd> to return to port.
                </p>
              </div>
            </aside>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
