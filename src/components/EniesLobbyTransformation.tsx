"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDown, Sunrise } from "lucide-react";
import { useVoyage } from "@/context/VoyageContext";

interface EniesLobbyTransformationProps {
  onScrubChange?: (progress: number) => void;
}

export function EniesLobbyTransformation({ onScrubChange }: EniesLobbyTransformationProps) {
  const { setEniesTransformed, reducedMotion, playSfx } = useVoyage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [phaseProgress, setPhaseProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const scrolled = Math.min(total, Math.max(0, -rect.top));
      const p = Math.min(1, Math.max(0, scrolled / total));
      setPhaseProgress(p);
      setEniesTransformed(p >= 0.55);
      onScrubChange?.(p);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [setEniesTransformed, onScrubChange]);

  const phaseText =
    phaseProgress < 0.36
      ? "Enies Lobby · Approaching the Waterfall"
      : phaseProgress < 0.64
      ? "Enies Lobby · The Final Voyage of the Going Merry"
      : "New Dawn · The Thousand Sunny Emerges";

  return (
    <section
      id="act-enies-lobby"
      ref={containerRef}
      aria-label="Enies Lobby — Going Merry Farewell and Thousand Sunny Emergence"
      className="relative min-h-[175vh]"
    >
      {/* Pure poetic sky captions leaving center-right & ocean completely open for the background ship transformation */}
      <div className="sticky top-0 flex min-h-screen w-full items-start px-4 pt-28 pb-36 sm:items-center sm:px-8 sm:pt-20 sm:pb-32">
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-md space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-400/45 bg-slate-950/55 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-red-200 backdrop-blur-md">
              {phaseProgress >= 0.62 && <Sunrise className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />}
              <span>{phaseText}</span>
            </span>

            <h2 className="font-crest text-3xl font-bold leading-tight tracking-[0.08em] text-white drop-shadow-xl sm:text-5xl">
              THE FINAL VOYAGE OF THE GOING MERRY
            </h2>

            <p className="font-display text-2xl italic leading-snug text-amber-200 drop-shadow-lg sm:text-3xl">
              &ldquo;Some journeys are remembered not because they lasted forever, but because they
              changed everything.&rdquo;
            </p>

            <p className="text-sm leading-relaxed text-slate-100/90 drop-shadow">
              Watch the ocean behind as the Going Merry completes its journey through Enies Lobby
              and the Thousand Sunny rises into the New World dawn.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  playSfx("wave");
                  document
                    .getElementById("act-ohara")
                    ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-slate-950/55 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-amber-200 backdrop-blur-md transition hover:bg-amber-400 hover:text-slate-950"
              >
                <span>Sail On Into the New World</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
