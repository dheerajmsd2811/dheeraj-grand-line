"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Project, ProjectGalleryPlate } from "@/data/projects";
import { ProjectVisualPlate } from "@/components/ProjectVisualPlate";
import { useVoyage } from "@/context/VoyageContext";

interface ImageLightboxProps {
  project: Project;
  plates: ProjectGalleryPlate[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (idx: number) => void;
}

export function ImageLightbox({
  project,
  plates,
  activeIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const { reducedMotion } = useVoyage();
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null && plates[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % plates.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + plates.length) % plates.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, activeIndex, plates.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} gallery viewer`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.05 : 0.22 }}
          onClick={onClose}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const diff = endX - touchStartX.current;
            if (Math.abs(diff) > 45) {
              if (diff < 0) {
                onChangeIndex((activeIndex + 1) % plates.length);
              } else {
                onChangeIndex((activeIndex - 1 + plates.length) % plates.length);
              }
            }
            touchStartX.current = null;
          }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col gap-4 rounded-3xl border border-white/15 bg-slate-950/95 p-5 shadow-2xl sm:p-7"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
                  {project.title} · Plate {activeIndex + 1} of {plates.length}
                </div>
                <h3 className="mt-0.5 text-lg font-semibold text-white">
                  {plates[activeIndex].title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close enlarged view"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:border-amber-400 hover:bg-amber-400/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <ProjectVisualPlate
              project={project}
              plate={plates[activeIndex]}
              className="min-h-[300px] sm:min-h-[380px]"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-300">{plates[activeIndex].caption}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex - 1 + plates.length) % plates.length)}
                  aria-label="Previous gallery plate"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/15"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % plates.length)}
                  aria-label="Next gallery plate"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/15"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
