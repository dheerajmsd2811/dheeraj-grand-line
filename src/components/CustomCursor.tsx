"use client";

import React, { useEffect, useRef, useState } from "react";
import { CursorMode, useVoyage } from "@/context/VoyageContext";

export function CustomCursor() {
  const { reducedMotion, cursorMode, setCursorMode } = useVoyage();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => {
      const ok = finePointer.matches && !reducedMotion;
      setEnabled(ok);
      if (ok) {
        document.body.classList.add("nautical-cursor-active");
      } else {
        document.body.classList.remove("nautical-cursor-active");
      }
    };
    update();
    finePointer.addEventListener("change", update);
    return () => {
      finePointer.removeEventListener("change", update);
      document.body.classList.remove("nautical-cursor-active");
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const hintEl = target?.closest("[data-cursor]") as HTMLElement | null;
      if (hintEl) {
        const mode = hintEl.getAttribute("data-cursor") as CursorMode | null;
        if (mode) setCursorMode(mode);
      } else if (target?.closest("a[target='_blank']")) {
        setCursorMode("external");
      } else if (target?.closest("a, button, summary, [role='button'], [role='tab']")) {
        setCursorMode("pointer");
      } else {
        setCursorMode("default");
      }
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled, visible, setCursorMode]);

  if (!enabled || !visible) return null;

  const label =
    cursorMode === "explore"
      ? "EXPLORE"
      : cursorMode === "travel"
      ? "TRAVEL"
      : cursorMode === "external"
      ? "OPEN ↗"
      : null;

  const expanded = cursorMode !== "default";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120] overflow-hidden">
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 -ml-5 -mt-5 flex items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color] duration-200 ${
          label
            ? "h-16 w-16 -ml-8 -mt-8 border-amber-300/80 bg-amber-400/15 backdrop-blur-[2px]"
            : expanded
            ? "h-10 w-10 -ml-5 -mt-5 border-amber-300/65 bg-amber-400/10"
            : "h-7 w-7 -ml-3.5 -mt-3.5 border-white/45 bg-transparent"
        }`}
      >
        {label ? (
          <span className="font-mono-tech text-[9px] font-semibold tracking-[0.16em] text-amber-200">
            {label}
          </span>
        ) : null}
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.9)]"
      />
    </div>
  );
}
