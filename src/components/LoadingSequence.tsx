"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass } from "lucide-react";
import { useVoyage } from "@/context/VoyageContext";
import { GOING_MERRY_ART, THOUSAND_SUNNY_ART } from "@/data/destinations";

export function LoadingSequence() {
  const { introLoaded, setIntroLoaded, reducedMotion } = useVoyage();
  const [progress, setProgress] = useState(0);
  const [failedAssets, setFailedAssets] = useState(false);

  useEffect(() => {
    if (introLoaded) return;

    if (reducedMotion) {
      setProgress(100);
      const t = window.setTimeout(() => setIntroLoaded(true), 120);
      return () => window.clearTimeout(t);
    }

    let cancelled = false;
    const criticalAssets = [
      "/images/islands/dawn-island.jpg",
      GOING_MERRY_ART,
      THOUSAND_SUNNY_ART,
    ];

    let loadedCount = 0;
    const totalTasks = criticalAssets.length + 1; // +1 for document.fonts.ready

    const bump = () => {
      if (cancelled) return;
      loadedCount += 1;
      const pct = Math.min(98, Math.round((loadedCount / totalTasks) * 100));
      setProgress((prev) => Math.max(prev, pct));
    };

    const preloadImg = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new window.Image();
        img.onload = () => {
          bump();
          resolve();
        };
        img.onerror = () => {
          setFailedAssets(true);
          bump();
          resolve();
        };
        img.src = src;
      });

    const fontsPromise =
      typeof document !== "undefined" && document.fonts
        ? document.fonts.ready.then(bump).catch(bump)
        : Promise.resolve().then(bump);

    const safetyTimeout = window.setTimeout(() => {
      if (!cancelled) {
        setProgress(100);
        setIntroLoaded(true);
      }
    }, 2400);

    Promise.all([fontsPromise, ...criticalAssets.map(preloadImg)]).then(() => {
      if (cancelled) return;
      window.clearTimeout(safetyTimeout);
      setProgress(100);
      window.setTimeout(() => {
        if (!cancelled) setIntroLoaded(true);
      }, 260);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimeout);
    };
  }, [introLoaded, reducedMotion, setIntroLoaded]);

  return (
    <AnimatePresence>
      {!introLoaded && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Preparing for the Grand Line"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reducedMotion ? 0.05 : 0.55 } }}
          className="fixed inset-0 z-[110] flex flex-col items-center justify-center overflow-hidden bg-[#040e1c] px-6 text-center text-white"
        >
          {/* Ambient navy horizon glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.16),transparent_60%)]"
          />

          {/* Subtle Compass Rose */}
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-amber-400/35 bg-slate-950/70 shadow-[0_0_50px_rgba(245,158,11,0.18)]">
            <Compass
              className={`h-10 w-10 text-amber-300 ${reducedMotion ? "" : "animate-spin"}`}
              style={{ animationDuration: "9s" }}
              aria-hidden="true"
            />
          </div>

          <p className="mt-7 font-crest text-sm font-bold tracking-[0.26em] text-amber-200 sm:text-base">
            PREPARING FOR THE GRAND LINE...
          </p>

          {/* Animated Nautical Rope / Progress Line */}
          <div className="mt-5 h-1.5 w-64 overflow-hidden rounded-full border border-white/10 bg-white/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-amber-400 to-amber-300 transition-[width] duration-300"
              style={{ width: `${Math.max(10, progress)}%` }}
            />
          </div>

          <div className="mt-3 flex items-center gap-3 font-mono-tech text-xs text-slate-400">
            <span>{progress}%</span>
            <span>·</span>
            <span>{failedAssets ? "Ready with fallback chart" : "Charting sea currents"}</span>
          </div>

          <button
            type="button"
            onClick={() => setIntroLoaded(true)}
            className="mt-8 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-slate-300 transition hover:border-amber-400/50 hover:text-white"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
