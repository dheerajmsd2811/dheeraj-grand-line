import React from "react";
import { Project, ProjectGalleryPlate } from "@/data/projects";

interface ProjectVisualPlateProps {
  project: Project;
  plate?: ProjectGalleryPlate;
  compact?: boolean;
  className?: string;
}

export function ProjectVisualPlate({
  project,
  plate,
  compact = false,
  className = "",
}: ProjectVisualPlateProps) {
  const layoutType = plate?.layoutType ?? "desktop-hero";

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/15 p-4 sm:p-6 ${className}`}
      style={{
        background: `radial-gradient(circle at 80% 15%, ${project.accent}28, transparent 58%), linear-gradient(145deg, ${project.surfaceTint} 0%, #090d14 100%)`,
      }}
    >
      {/* Subtle Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(to right, ${project.accent}22 1px, transparent 1px), linear-gradient(to bottom, ${project.accent}22 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      {/* Browser / Device Frame */}
      <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-white/15 bg-slate-950/75 p-4 shadow-2xl backdrop-blur-sm">
        {/* Top Browser Chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <span className="truncate rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono-tech text-[10px] text-slate-300">
            {project.domain}
          </span>
          <span
            className="rounded px-1.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-wider text-slate-950 font-bold"
            style={{ backgroundColor: project.accent }}
          >
            {project.region}
          </span>
        </div>

        {/* Center Visual Composition */}
        <div className={`my-auto py-4 ${compact ? "py-3" : "py-6"}`}>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em]" style={{ color: project.accent }}>
            {project.index} · {project.kicker}
          </div>
          <div className={`mt-1.5 font-display font-normal text-white ${compact ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"}`}>
            {project.title}
          </div>
          {plate && !compact && (
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-300">
              {plate.title} — {plate.caption}
            </p>
          )}

          {/* Layout Wireframe Accent Bars */}
          {layoutType === "desktop-hero" && (
            <div className="mt-4 grid grid-cols-12 gap-2">
              <div className="col-span-7 rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
                <div className="h-2 w-16 rounded-full" style={{ backgroundColor: project.accent }} />
                <div className="mt-2 h-2 w-full rounded bg-white/15" />
                <div className="mt-1.5 h-2 w-4/5 rounded bg-white/10" />
              </div>
              <div
                className="col-span-5 rounded-lg border border-white/10 p-2.5"
                style={{ backgroundColor: `${project.accent}18` }}
              >
                <div className="h-full min-h-[38px] rounded border border-dashed border-white/20" />
              </div>
            </div>
          )}

          {layoutType === "architecture-grid" && (
            <div className="mt-4 grid grid-cols-3 gap-2">
              {project.tags.slice(0, 3).map((tag) => (
                <div
                  key={tag}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-center font-mono-tech text-[10px] text-slate-200"
                >
                  {tag}
                </div>
              ))}
            </div>
          )}

          {layoutType === "mobile-flow" && (
            <div className="mt-4 flex items-center gap-3">
              <div className="w-24 rounded-xl border border-white/20 bg-white/[0.05] p-2">
                <div className="mx-auto mb-1.5 h-1 w-6 rounded-full bg-white/25" />
                <div className="h-2 w-full rounded" style={{ backgroundColor: project.accent }} />
                <div className="mt-1.5 h-1.5 w-3/4 rounded bg-white/15" />
                <div className="mt-1.5 h-4 w-full rounded bg-white/10" />
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="h-2 w-3/4 rounded bg-white/15" />
                <div className="h-2 w-1/2 rounded bg-white/10" />
                <div className="inline-block rounded-full border border-white/15 px-2 py-0.5 font-mono-tech text-[9px] text-slate-300">
                  Mobile-First Verified
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Metadata Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[11px] text-slate-400">
          <span className="font-mono-tech uppercase tracking-wider">{project.shortCategory}</span>
          <span className="text-emerald-300">● {project.status}</span>
        </div>
      </div>
    </div>
  );
}
