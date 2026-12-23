"use client";

import React from "react";
import { Sparkles, Check } from "lucide-react";
import { useVoyage } from "@/context/VoyageContext";

interface TreasureRelicProps {
  id: string;
  label: string;
  className?: string;
}

export function TreasureRelic({ id, label, className = "" }: TreasureRelicProps) {
  const { treasuresFound, discoverTreasure } = useVoyage();
  const found = treasuresFound.includes(id);

  return (
    <button
      type="button"
      onClick={() => discoverTreasure(id, label)}
      title={found ? `Found: ${label}` : `Hidden Grand Line Relic — Click to collect`}
      aria-label={found ? `Collected treasure: ${label}` : `Collect hidden Grand Line relic: ${label}`}
      className={`group inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider transition ${
        found
          ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
          : "border-amber-400/35 bg-amber-500/10 text-amber-300/85 hover:border-amber-300 hover:bg-amber-400/20 hover:text-amber-100"
      } ${className}`}
    >
      {found ? (
        <Check className="h-3 w-3 text-emerald-300" aria-hidden="true" />
      ) : (
        <Sparkles className="h-3 w-3 animate-pulse text-amber-300" aria-hidden="true" />
      )}
      <span>{found ? "Relic Logged" : "Relic"}</span>
    </button>
  );
}
