"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { EXPERIENCES, TESTIMONIALS } from "@/data/journey";
import { useVoyage } from "@/context/VoyageContext";
import { TreasureRelic } from "@/components/TreasureRelic";
import { Footer } from "@/components/Footer";

export function SabaodyExperience({ initialFocus = "experience" }: { initialFocus?: "experience" | "testimonials" }) {
  const { navigateToDestination, reducedMotion } = useVoyage();
  const [selectedExpId, setSelectedExpId] = useState<string>(EXPERIENCES[0].id);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (initialFocus === "testimonials") {
      document.getElementById("crew-testimonials")?.scrollIntoView({ behavior: "auto" });
    }
  }, [initialFocus]);

  useEffect(() => {
    if (!autoplay || paused || reducedMotion) return;
    const id = window.setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [autoplay, paused, reducedMotion]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#121926] text-slate-100">
      {/* Floating Iridescent Bubbles */}
      {!reducedMotion && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          {[14, 32, 54, 72, 88].map((left, i) => (
            <div
              key={left}
              className="absolute bottom-8 h-16 w-16 rounded-full border border-sky-200/25 bg-[radial-gradient(circle_at_30%_30%,rgba(244,114,182,0.22),rgba(56,189,248,0.08),transparent)]"
              style={{
                left: `${left}%`,
                animation: `bubbleRise ${10 + i * 2}s ease-in-out infinite`,
                animationDelay: `${i * 1.4}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Sabaody Hero */}
      <section className="relative border-b border-sky-300/20 pb-16 pt-24">
        <Image
          src="/images/islands/sabaody.jpg"
          alt="Sabaody Archipelago Mangrove Islands"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0f1622]/90 via-[#152134]/80 to-[#121926]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full border border-sky-300/45 bg-sky-400/15 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-widest text-sky-200">
              04 · Sabaody Archipelago · Experience &amp; The Crew
            </span>
            <TreasureRelic id="sabaody-bubble" label="Yarukiman Resin Bubble" />
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.04] text-white sm:text-6xl">
            THE PEOPLE AND PLACES THAT SHAPED THE JOURNEY.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-sky-100/85">
            5+ years of shipping production websites, WordPress platforms, Shopify stores, and
            responsive interfaces across product teams and digital agencies.
          </p>

          {/* Interactive Chronological Career Timeline */}
          <div className="relative mt-12 pl-6 sm:pl-10">
            {/* Animated Vertical Voyage Line */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-2.5 top-4 w-0.5 bg-gradient-to-b from-sky-300 via-pink-400/60 to-amber-300/40 sm:left-4"
            />

            <div className="space-y-5">
              {EXPERIENCES.map((exp) => {
                const isSelected = selectedExpId === exp.id;
                return (
                  <div key={exp.id} className="relative">
                    {/* Mangrove Node Marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[22px] top-6 h-4 w-4 rounded-full border-2 transition sm:-left-[30px] ${
                        exp.current
                          ? "border-amber-300 bg-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.9)]"
                          : isSelected
                          ? "border-sky-300 bg-sky-400"
                          : "border-white/40 bg-slate-900"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => setSelectedExpId(exp.id)}
                      aria-expanded={isSelected}
                      className={`w-full rounded-3xl border p-6 text-left backdrop-blur-xl transition ${
                        isSelected
                          ? "border-sky-300/60 bg-slate-950/85 shadow-2xl"
                          : "border-white/15 bg-slate-950/60 hover:border-sky-300/40"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono-tech text-xs text-amber-300">
                              {exp.period}
                            </span>
                            {exp.current && (
                              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                                Current Role
                              </span>
                            )}
                          </div>
                          <h2 className="mt-1 font-display text-3xl text-white">
                            {exp.company} — <span className="text-sky-200">{exp.role}</span>
                          </h2>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">{exp.details}</p>

                      {isSelected && (
                        <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-sky-300/25 bg-sky-400/10 px-3 py-1 font-mono-tech text-xs text-sky-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* THE CREW — Testimonials Carousel & Grid */}
      <section id="crew-testimonials" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-pink-300">
              The Crew · Endorsements
            </span>
            <h2 className="mt-2 font-display text-4xl text-white sm:text-5xl">
              A GOOD CREW MAKES EVERY JOURNEY BETTER.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoplay((v) => !v)}
              aria-label={autoplay ? "Pause testimonial rotation" : "Resume testimonial rotation"}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-200 hover:border-pink-300"
            >
              {autoplay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{autoplay ? "Auto" : "Paused"}</span>
            </button>
            <Link
              href="/education"
              onClick={(e) => {
                e.preventDefault();
                navigateToDestination("ohara", "/education");
              }}
              className="rounded-full bg-sky-400 px-4 py-1.5 text-xs font-bold text-slate-950 hover:bg-sky-300"
            >
              Next Island: Ohara →
            </Link>
          </div>
        </div>

        {/* Interactive Swipeable Scroll Carousel */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const diff = endX - touchStartX.current;
            if (Math.abs(diff) > 40) {
              setActiveTestimonial((prev) =>
                diff < 0
                  ? (prev + 1) % TESTIMONIALS.length
                  : (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
              );
            }
            touchStartX.current = null;
          }}
          className="mt-8 rounded-3xl border border-pink-300/30 bg-slate-950/80 p-7 shadow-2xl backdrop-blur-xl sm:p-10"
        >
          <div className="flex items-center justify-between font-mono-tech text-xs text-pink-300">
            <span>
              Nautical Message Scroll {TESTIMONIALS[activeTestimonial].index} / 0
              {TESTIMONIALS.length}
            </span>
            <span>{paused ? "Paused on focus/hover" : "Swipe or use arrows"}</span>
          </div>

          <blockquote className="mt-5 font-display text-2xl leading-relaxed text-white sm:text-3xl">
            &ldquo;{TESTIMONIALS[activeTestimonial].quote}&rdquo;
          </blockquote>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div>
              <div className="text-base font-bold text-white">
                {TESTIMONIALS[activeTestimonial].author}
              </div>
              <div className="text-xs text-sky-200">
                {TESTIMONIALS[activeTestimonial].role} · {TESTIMONIALS[activeTestimonial].company}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setActiveTestimonial(
                    (activeTestimonial - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
                className="rounded-full border border-white/20 p-2.5 text-white hover:border-pink-300"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setActiveTestimonial((activeTestimonial + 1) % TESTIMONIALS.length)
                }
                className="rounded-full border border-white/20 p-2.5 text-white hover:border-pink-300"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* All 3 Verified Testimonials Visible Simultaneously */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, idx) => (
            <button
              key={t.index}
              type="button"
              onClick={() => setActiveTestimonial(idx)}
              className={`rounded-2xl border p-5 text-left transition ${
                idx === activeTestimonial
                  ? "border-pink-300/60 bg-pink-500/10"
                  : "border-white/10 bg-slate-950/60 hover:border-white/25"
              }`}
            >
              <div className="font-mono-tech text-[10px] text-pink-300">Scroll {t.index}</div>
              <div className="mt-1 font-semibold text-white">{t.author}</div>
              <div className="text-xs text-sky-200">
                {t.role} · {t.company}
              </div>
              <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-300">
                &ldquo;{t.quote}&rdquo;
              </p>
            </button>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
