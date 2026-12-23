"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Anchor, BookOpen, Compass, Sunrise } from "lucide-react";
import { useVoyage } from "@/context/VoyageContext";

export function CinematicTransition() {
  const { isTransitioning, transitionStyle, transitionTarget, activeShip, reducedMotion } =
    useVoyage();

  const accent = transitionTarget?.palette.accent ?? "#f59e0b";
  const bg = transitionTarget?.palette.seaBottom ?? "#061426";

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.08 : 0.24 }}
          className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center overflow-hidden"
        >
          {reducedMotion ? (
            <div className="absolute inset-0 bg-slate-950/85" />
          ) : transitionStyle === "ocean" || transitionStyle === "desert" ? (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
              style={{
                background: `linear-gradient(115deg, ${bg} 0%, ${accent}33 65%, ${bg} 100%)`,
              }}
            />
          ) : transitionStyle === "blueprint" ? (
            <motion.div
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0 0% 0 0)" }}
              exit={{ clipPath: "inset(0 0 0 100%)" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="bg-blueprint-grid absolute inset-0 bg-[#061c26]/95"
            />
          ) : transitionStyle === "fortress" || transitionStyle === "enies-farewell" ? (
            <>
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                exit={{ x: "-100%" }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-amber-400/50 bg-[#0e1522]"
              />
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: "0%" }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-amber-400/50 bg-[#0e1522]"
              />
            </>
          ) : transitionStyle === "parchment" || transitionStyle === "library" ? (
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              exit={{ scaleY: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-parchment-lines absolute inset-0 origin-top bg-[#14110b]/95"
            />
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${accent}38 0%, ${bg} 72%)`,
              }}
            />
          )}

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
            className="relative z-10 flex flex-col items-center gap-3 text-center"
          >
            <div
              className="flex h-14 w-14 items-center justify-center rounded-full border bg-slate-950/80 shadow-2xl"
              style={{ borderColor: accent }}
            >
              {transitionStyle === "library" || transitionStyle === "parchment" ? (
                <BookOpen className="h-6 w-6" style={{ color: accent }} />
              ) : transitionStyle === "sunrise" ? (
                <Sunrise className="h-6 w-6" style={{ color: accent }} />
              ) : activeShip === "merry" ? (
                <Anchor className="h-6 w-6" style={{ color: accent }} />
              ) : (
                <Compass className="h-6 w-6 animate-spin" style={{ color: accent }} />
              )}
            </div>
            {transitionTarget && (
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-amber-200/90">
                  {activeShip === "sunny" ? "Thousand Sunny" : "Going Merry"} · Setting Course
                </p>
                <p className="mt-1 font-crest text-xl font-bold tracking-[0.14em] text-white sm:text-2xl">
                  {transitionTarget.islandName}
                </p>
                <p className="text-xs text-slate-300">{transitionTarget.portfolioLabel}</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
