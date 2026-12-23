"use client";

import React from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useVoyage } from "@/context/VoyageContext";

export function SoundController({ compact = false }: { compact?: boolean }) {
  const { soundEnabled, toggleSound, reducedMotion } = useVoyage();

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={soundEnabled}
      aria-label={soundEnabled ? "Mute ocean audio" : "Enable gentle ocean audio"}
      title={
        reducedMotion
          ? "Audio effects paused when Reduced Motion is active"
          : soundEnabled
          ? "Mute ocean ambience & SFX"
          : "Enable ocean ambience & SFX (OFF by default)"
      }
      className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/65 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md transition hover:border-amber-400/50 hover:text-white"
    >
      {soundEnabled ? (
        <Volume2 className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-slate-400 group-hover:text-slate-200" aria-hidden="true" />
      )}
      {!compact && (
        <span className="font-mono-tech uppercase tracking-wider text-[11px]">
          {soundEnabled ? "Sound On" : "Sound Off"}
        </span>
      )}
    </button>
  );
}
