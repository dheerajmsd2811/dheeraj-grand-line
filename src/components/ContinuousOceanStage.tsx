"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { DESTINATIONS } from "@/data/destinations";
import { useVoyage } from "@/context/VoyageContext";
import { ShipVessel } from "@/components/ShipVessel";

interface ContinuousOceanStageProps {
  scrollProgress: number; // 0 to 1
  eniesScrub: number; // 0 to 1 while scrolling through Enies Lobby chapter
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function lerpColor(hexA: string, hexB: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

export function ContinuousOceanStage({
  scrollProgress,
  eniesScrub,
}: ContinuousOceanStageProps) {
  const { activeShip, reducedMotion } = useVoyage();

  const env = useMemo(() => {
    const scaled = scrollProgress * (DESTINATIONS.length - 1);
    const idxA = Math.min(DESTINATIONS.length - 1, Math.max(0, Math.floor(scaled)));
    const idxB = Math.min(DESTINATIONS.length - 1, idxA + 1);
    const t = scaled - idxA;

    const destA = DESTINATIONS[idxA];
    const destB = DESTINATIONS[idxB];

    return {
      skyTop: lerpColor(destA.palette.bg, destB.palette.bg, t),
      seaTop: lerpColor(destA.palette.seaTop, destB.palette.seaTop, t),
      seaBottom: lerpColor(destA.palette.seaBottom, destB.palette.seaBottom, t),
      accent: lerpColor(destA.palette.accent, destB.palette.accent, t),
      scaled,
    };
  }, [scrollProgress]);

  const distFromEnies = Math.abs(env.scaled - 4);
  const turbulence = Math.max(0, 1 - distFromEnies * 1.1);
  const inEniesZone = env.scaled >= 3.55 && env.scaled <= 4.75;

  // Background Going Merry -> Thousand Sunny choreography inside the ocean stage
  const scrub = inEniesZone
    ? eniesScrub > 0
      ? eniesScrub
      : Math.min(1, Math.max(0, (env.scaled - 3.65) / 0.9))
    : env.scaled > 4.75
    ? 1
    : 0;

  const merryOpacity =
    env.scaled > 4.75
      ? 0
      : !inEniesZone
      ? 1
      : reducedMotion
      ? scrub < 0.5
        ? 1
        : 0
      : scrub < 0.24
      ? 1
      : Math.max(0, 1 - (scrub - 0.24) / 0.24);

  const sunnyOpacity =
    env.scaled > 4.75
      ? 1
      : !inEniesZone
      ? 0
      : reducedMotion
      ? scrub >= 0.5
        ? 1
        : 0
      : scrub < 0.52
      ? 0
      : Math.min(1, (scrub - 0.52) / 0.28);

  // Camera & ship sailing track across the background ocean:
  // Opening: wide scenic right-of-center ocean; Sailing: glides across the sea horizon clear of left text
  const openingFactor = Math.max(0, 1 - scrollProgress / 0.08);
  const shipXDesktop = reducedMotion
    ? 72
    : 70 * openingFactor +
      (72 + Math.sin(scrollProgress * Math.PI * 3.5) * 6) * (1 - openingFactor);

  // Keep the ship anchored cleanly in the right-hand ocean vista clear of left copy & bottom-left Log Pose
  const eniesCenterPull = 0;
  const shipLeftPct = Math.max(70, Math.min(80, shipXDesktop - eniesCenterPull));

  const merryLift = reducedMotion ? 0 : inEniesZone ? Math.max(0, scrub - 0.32) * -46 : 0;
  const merryScale = reducedMotion
    ? 1
    : (1.06 * openingFactor + 0.96 * (1 - openingFactor)) *
      (1 - (inEniesZone ? Math.max(0, scrub - 0.32) * 0.14 : 0));

  const sunnyScale = reducedMotion
    ? 1
    : inEniesZone
    ? 0.86 + Math.min(1, Math.max(0, (scrub - 0.48) / 0.42)) * 0.18
    : 1.02 + Math.sin(scrollProgress * Math.PI * 4) * 0.03;

  const dawnFlash = inEniesZone ? Math.max(0, (scrub - 0.44) / 0.45) : 0;

  const sunX = 28 + scrollProgress * 56;
  const sunY =
    scrollProgress < 0.5 ? 20 + scrollProgress * 22 : 31 - (scrollProgress - 0.5) * 20;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${env.skyTop} 0%, ${env.seaTop} 56%, ${env.seaBottom} 100%)`,
      }}
    >
      {/* Celestial Sun / Dawn Light */}
      <div
        className="absolute h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-500 sm:h-[28rem] sm:w-[28rem]"
        style={{
          left: `${sunX}%`,
          top: `${sunY}%`,
          background: `radial-gradient(circle, ${env.accent}66 0%, ${env.accent}20 48%, transparent 74%)`,
          opacity: 0.78 + dawnFlash * 0.22,
        }}
      />

      {/* Parallax Drifting Sky Clouds & Flying Seagulls */}
      {!reducedMotion && (
        <>
          <div
            className="absolute inset-x-0 top-8 flex w-[260vw] justify-around opacity-30 will-change-transform"
            style={{ transform: `translate3d(${-scrollProgress * 46}vw, 0, 0)` }}
          >
            <div className="h-32 w-96 rounded-full bg-white/25 blur-2xl" />
            <div className="h-40 w-[30rem] rounded-full bg-amber-200/20 blur-3xl" />
            <div className="h-32 w-80 rounded-full bg-sky-200/20 blur-2xl" />
            <div className="h-44 w-[32rem] rounded-full bg-amber-100/20 blur-3xl" />
            <div className="h-32 w-96 rounded-full bg-white/20 blur-2xl" />
          </div>

          <svg
            viewBox="0 0 1200 180"
            className="absolute inset-x-0 top-[18vh] h-32 w-full opacity-45 will-change-transform"
            style={{ transform: `translate3d(${-scrollProgress * 120}px, 0, 0)` }}
          >
            <path d="M220 55 Q232 41 244 55 Q256 41 268 55" fill="none" stroke="#f8fafc" strokeWidth="1.8" />
            <path d="M560 36 Q570 24 580 36 Q590 24 600 36" fill="none" stroke="#fde68a" strokeWidth="1.6" />
            <path d="M920 64 Q932 50 944 64 Q956 50 968 64" fill="none" stroke="#f8fafc" strokeWidth="1.8" />
          </svg>
        </>
      )}

      {/* =====================================================================
          CONTINUOUS HORIZONTAL PANNING GRAND LINE ISLAND PANORAMA (1000vw)
          Islands glide past on the background horizon as the ship sails!
      ===================================================================== */}
      <div
        className="absolute bottom-[28vh] left-0 flex h-[54vh] w-[1000vw] will-change-transform"
        style={{
          transform: reducedMotion
            ? `translate3d(${-Math.round(env.scaled) * 100}vw, 0, 0)`
            : `translate3d(${-env.scaled * 100}vw, 0, 0)`,
        }}
      >
        {DESTINATIONS.map((dest) => {
          const dist = Math.abs(dest.order - env.scaled);
          const near = dist <= 1.6;
          return (
            <div key={dest.id} className="relative h-full w-screen shrink-0 overflow-hidden">
              {near && (
                <div
                  className="absolute inset-0"
                  style={{
                    opacity: Math.max(0.15, 0.72 - dist * 0.35),
                    WebkitMaskImage:
                      "radial-gradient(ellipse 84% 76% at 62% 52%, rgba(0,0,0,1) 36%, rgba(0,0,0,0) 96%)",
                    maskImage:
                      "radial-gradient(ellipse 84% 76% at 62% 52%, rgba(0,0,0,1) 36%, rgba(0,0,0,0) 96%)",
                  }}
                >
                  <Image
                    src={dest.artwork}
                    alt=""
                    fill
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Golden Farewell Embers During Enies Lobby Transformation */}
      {!reducedMotion && inEniesZone && (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ opacity: Math.min(1, scrub * 1.4) }}
        >
          {[48, 56, 62, 68, 74, 80, 86].map((left, idx) => (
            <span
              key={left}
              className="absolute bottom-[28vh] h-2.5 w-2.5 rounded-full bg-amber-300 shadow-[0_0_14px_rgba(251,191,36,0.95)]"
              style={{
                left: `${left}%`,
                animation: `bubbleRise ${4 + idx * 0.55}s ease-in-out infinite`,
                animationDelay: `${idx * 0.3}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* =====================================================================
          CONTINUOUS OCEAN SEA SURFACE & CENTRAL SAILING SHIP + CREW
      ===================================================================== */}
      <div
        className="absolute inset-x-0 bottom-0 h-[36vh]"
        style={{
          background: `linear-gradient(180deg, transparent 0%, ${env.seaTop}b8 24%, ${env.seaBottom}f5 100%)`,
        }}
      >
        {/* Horizon Sun/Moon Reflection Shimmer */}
        <div
          className="absolute top-6 h-24 w-64 -translate-x-1/2 rounded-full blur-2xl"
          style={{
            left: `${sunX}%`,
            background: `radial-gradient(ellipse, ${env.accent}4a 0%, transparent 72%)`,
          }}
        />

        {/* Back Ocean Swell */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute bottom-[16vh] h-20 w-[140%] opacity-65 will-change-transform"
          style={{
            transform: reducedMotion
              ? undefined
              : `translate3d(${-(scrollProgress * 420) % 240}px, ${
                  Math.sin(scrollProgress * 24) * (2 + turbulence * 6)
                }px, 0)`,
          }}
        >
          <path
            d="M0 55 Q 90 28, 180 55 T 360 55 T 540 55 T 720 55 T 900 55 T 1080 55 T 1260 55 T 1440 55 L 1440 120 L 0 120 Z"
            fill={env.seaTop}
          />
        </svg>

        {/* FULL-SIZED BACKGROUND SAILING SHIP + CREW (Going Merry -> Thousand Sunny) */}
        <div
          className="absolute bottom-[6vh] -translate-x-1/2 will-change-transform md:bottom-[8vh]"
          style={{
            left: `${shipLeftPct}%`,
            transform: `translate3d(-50%, ${
              reducedMotion ? 0 : Math.sin(scrollProgress * 28) * (4 + turbulence * 6)
            }px, 0)`,
          }}
        >
          <div className="relative flex items-end justify-center">
            {/* Going Merry Vessel */}
            {merryOpacity > 0.01 && (
              <div
                className={`w-[210px] sm:w-[300px] lg:w-[400px] xl:w-[440px] ${
                  reducedMotion ? "" : "animate-ship-bob"
                }`}
                style={{
                  opacity: merryOpacity,
                  transform: `translate3d(0, ${merryLift}px, 0) scale(${merryScale})`,
                }}
              >
                <ShipVessel
                  vessel="merry"
                  turbulence={turbulence}
                  glowStrength={0.45 + dawnFlash * 0.55}
                />
              </div>
            )}

            {/* Thousand Sunny Vessel Emerging seamlessly at same horizon position */}
            {sunnyOpacity > 0.01 && (
              <div
                className={`${merryOpacity > 0.01 ? "absolute bottom-0" : ""} w-[225px] sm:w-[330px] lg:w-[430px] xl:w-[470px] ${
                  reducedMotion ? "" : "animate-ship-bob"
                }`}
                style={{
                  opacity: sunnyOpacity,
                  transform: `scale(${sunnyScale})`,
                }}
              >
                <ShipVessel
                  vessel="sunny"
                  turbulence={turbulence * 0.35}
                  glowStrength={0.85}
                />
              </div>
            )}
          </div>
        </div>

        {/* Mid & Front Rolling Waves Overlapping Ship Waterline */}
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="absolute bottom-[4vh] h-16 w-[145%] opacity-85 will-change-transform"
          style={{
            transform: reducedMotion
              ? undefined
              : `translate3d(${-(scrollProgress * 620) % 260}px, 0, 0)`,
          }}
        >
          <path
            d="M0 44 Q 90 16, 180 44 T 360 44 T 540 44 T 720 44 T 900 44 T 1080 44 T 1260 44 T 1440 44 L 1440 110 L 0 110 Z"
            fill={env.seaBottom}
          />
          <path
            d="M0 46 Q 90 18, 180 46 T 360 46 T 540 46 T 720 46 T 900 46 T 1080 46 T 1260 46 T 1440 46"
            fill="none"
            stroke={
              activeShip === "sunny" ? "rgba(253, 230, 138, 0.42)" : "rgba(186, 230, 253, 0.38)"
            }
            strokeWidth="2.4"
          />
        </svg>

        <div
          className="absolute inset-x-0 bottom-0 h-[5vh]"
          style={{ backgroundColor: env.seaBottom }}
        />
      </div>
    </div>
  );
}
