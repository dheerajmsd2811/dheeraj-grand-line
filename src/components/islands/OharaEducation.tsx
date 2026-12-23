"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, ChevronDown } from "lucide-react";
import { EDUCATION } from "@/data/journey";
import { DISCIPLINES } from "@/data/expertise";
import { PROFILE } from "@/data/profile";
import { useVoyage } from "@/context/VoyageContext";
import { TreasureRelic } from "@/components/TreasureRelic";
import { Footer } from "@/components/Footer";

export function OharaEducation() {
  const { navigateToDestination } = useVoyage();
  const [bookOpened, setBookOpened] = useState(true);

  return (
    <div className="min-h-screen bg-[#0c1912] text-amber-50">
      <section className="relative overflow-hidden border-b border-amber-400/20 pb-20 pt-24">
        <Image
          src="/images/islands/ohara.jpg"
          alt="Ohara Tree of Knowledge Library"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="bg-parchment-lines absolute inset-0 bg-gradient-to-b from-[#08120c]/90 via-[#0e1f15]/80 to-[#0c1912]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full border border-amber-400/45 bg-amber-400/15 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
              05 · Ohara Library · Education &amp; Foundations
            </span>
            <TreasureRelic id="ohara-poneglyph" label="Ancient UX Poneglyph" />
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.04] text-amber-50 sm:text-6xl">
            KNOWLEDGE IS THE GREATEST TREASURE.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-emerald-100/85">
            {PROFILE.philosophy.quote} Formal academic grounding in UX Design &amp; Development paired
            with five years of continuous engineering craft.
          </p>

          {/* Interactive Book-Opening Education Tome */}
          <div className="mt-10 space-y-6">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="overflow-hidden rounded-3xl border border-amber-400/35 bg-[#102218]/90 shadow-2xl backdrop-blur-xl"
              >
                <button
                  type="button"
                  aria-expanded={bookOpened}
                  onClick={() => setBookOpened((v) => !v)}
                  className="flex w-full items-center justify-between gap-4 p-7 text-left"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-300/40 bg-amber-400/15 text-amber-300">
                      <BookOpen className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="font-mono-tech text-xs uppercase tracking-widest text-amber-300">
                        {edu.period} · {edu.institution}
                      </div>
                      <h2 className="mt-1 font-display text-3xl text-white sm:text-4xl">
                        {edu.qualification}
                      </h2>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-amber-300 transition-transform ${
                      bookOpened ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {bookOpened && (
                  <div className="border-t border-amber-300/20 px-7 pb-8 pt-6">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                      <div className="space-y-4 lg:col-span-7">
                        <div className="font-mono-tech text-[11px] uppercase tracking-widest text-emerald-300">
                          Archive Record
                        </div>
                        <p className="text-base leading-relaxed text-emerald-50/90">
                          {edu.description}
                        </p>
                        <p className="text-sm leading-relaxed text-emerald-100/75">
                          Holding a Bachelor of Science in UX Design &amp; Development, Dheeraj
                          bridges visual hierarchy with practical front-end, Shopify, and CMS
                          engineering so websites feel intentional and load reliably on every
                          device.
                        </p>
                      </div>

                      <div className="rounded-2xl border border-amber-300/20 bg-[#0b1811]/85 p-5 lg:col-span-5">
                        <div className="font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
                          Core Academic &amp; Craft Pillars
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {edu.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-lg border border-amber-300/25 bg-amber-400/10 px-3 py-1.5 font-mono-tech text-xs text-amber-100"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Poneglyph Knowledge Tablets: Verified Disciplines */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DISCIPLINES.map((d) => (
              <div
                key={d.index}
                className="rounded-3xl border border-amber-400/25 bg-[#0f2017]/90 p-6"
              >
                <div className="font-mono-tech text-xs text-amber-300">Tablet {d.index}</div>
                <h3 className="mt-2 font-display text-2xl text-white">{d.title}</h3>
                <p className="mt-2 text-sm text-emerald-100/80">{d.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {d.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-emerald-300/25 bg-emerald-400/10 px-2 py-0.5 font-mono-tech text-[11px] text-emerald-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-end gap-3">
            <Link
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                navigateToDestination("library-of-ohara", "/blog");
              }}
              className="rounded-full border border-amber-300/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-amber-200 hover:bg-amber-400/15"
            >
              Read Manuscripts: Library of Ohara →
            </Link>
            <Link
              href="/faq"
              onClick={(e) => {
                e.preventDefault();
                navigateToDestination("zou", "/faq");
              }}
              className="rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-amber-300"
            >
              Next Island: Zou (FAQ) →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
