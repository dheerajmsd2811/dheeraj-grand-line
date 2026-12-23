"use client";

import React, { useRef, useState } from "react";
import { useVoyage } from "@/context/VoyageContext";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
  cursorHint?: "default" | "explore" | "travel" | "external" | "pointer";
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.22,
  cursorHint = "pointer",
  onClick,
  ...rest
}: MagneticButtonProps) {
  const { reducedMotion, setCursorMode } = useVoyage();
  const ref = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const maxShift = 10;
    const x = Math.max(-maxShift, Math.min(maxShift, dx * strength));
    const y = Math.max(-maxShift, Math.min(maxShift, dy * strength));
    setOffset({ x, y });
  };

  const handleMouseEnter = () => {
    setCursorMode(cursorHint);
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
    setCursorMode("default");
  };

  return (
    <button
      ref={ref}
      type={rest.type ?? "button"}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: reducedMotion
          ? undefined
          : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 80ms linear",
      }}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
}
