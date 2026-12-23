"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Compass, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { DISCIPLINES } from "@/data/expertise";
import { EDUCATION, EXPERIENCES, TESTIMONIALS } from "@/data/journey";
import { useVoyage } from "@/context/VoyageContext";
import { TreasureRelic } from "@/components/TreasureRelic";
import { Footer } from "@/components/Footer";

export function GoingMerryAbout() {
  const { navigateToDestination, navigateToRoute } = useVoyage();
  const [expandedExpId, setExpandedExpId] = useState<string>(EXPERIENCES[0].id);

  return (
    <div className="min-h-screen bg-[#1a120c] text-amber-50">
      {/* Warm Sunset Harbor Hero */}
      <section className="relative overflow-hidden border-b border-amber-300/20 pt-24 pb-16">
        <Image
          src="/images/islands/going-merry.jpg"
          alt="Going Merry Sunset Harbor"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="bg-parchment-lines absolute inset-0 bg-gradient-to-b from-[#170e09]/85 via-[#24170f]/80 to-[#1a120c]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-amber-400/45 bg-amber-500/15 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
                01 · Going Merry · About Dheeraj Kumar
              </span>
              <span className="font-mono-tech text-xs text-amber-200/75">
                {PROFILE.education} · {PROFILE.yearsExperience} Experience
              </span>
            </div>
            <TreasureRelic id="going-merry-journal" label="Merry's Adventure Logbook" />
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.04] text-amber-50 sm:text-6xl">
            EVERY ADVENTURE BEGINS SOMEWHERE.
            <span className="mt-2 block text-3xl text-amber-300 sm:text-4xl">
              About Dheeraj Kumar, Web Developer in Bangalore.
            </span>
          </h1>

          {/* Split Composition: Left Going Merry Illustration & Metadata / Right Biography */}
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-amber-300/35 bg-[#261910]/90 p-4 shadow-2xl">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/images/islands/going-merry.jpg"
                    alt="Going Merry Wooden Caravel"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>

                <div className="mt-5 rounded-2xl border border-amber-300/20 bg-[#170f09]/80 p-5">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-amber-300">
                    {PROFILE.philosophy.title}
                  </div>
                  <blockquote className="mt-2 font-display text-2xl italic text-amber-50">
                    &ldquo;{PROFILE.philosophy.quote}&rdquo;
                  </blockquote>
                  <p className="mt-2 font-mono-tech text-[11px] text-amber-200/75">
                    {PROFILE.philosophy.attribution}
                  </p>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-amber-300/15 bg-[#1b120b]/75 p-3">
                    <dt className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase text-amber-300">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Born</span>
                    </dt>
                    <dd className="mt-1 font-medium text-amber-50">
                      {PROFILE.dob} · {PROFILE.bornIn}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-amber-300/15 bg-[#1b120b]/75 p-3">
                    <dt className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase text-amber-300">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Based In</span>
                    </dt>
                    <dd className="mt-1 font-medium text-amber-50">{PROFILE.location}</dd>
                  </div>
                  <div className="rounded-xl border border-amber-300/15 bg-[#1b120b]/75 p-3">
                    <dt className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase text-amber-300">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Education</span>
                    </dt>
                    <dd className="mt-1 font-medium text-amber-50">{PROFILE.education}</dd>
                  </div>
                  <div className="rounded-xl border border-amber-300/15 bg-[#1b120b]/75 p-3">
                    <dt className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase text-amber-300">
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delivery</span>
                    </dt>
                    <dd className="mt-1 font-medium text-amber-50">
                      {PROFILE.yearsExperience} Shipping Web Projects
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
              <div className="rounded-3xl border border-amber-300/20 bg-[#23170e]/85 p-7 backdrop-blur-md">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-amber-300">
                  Adventure Journal · Biography
                </div>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-amber-100/90">
                  {PROFILE.aboutFullParagraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/work"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToDestination("alabasta", "/work");
                    }}
                    data-cursor="explore"
                    className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 transition hover:bg-amber-300"
                  >
                    <span>Explore Selected Work</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToDestination("loguetown", "/contact");
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-amber-100 hover:bg-amber-400/15"
                  >
                    <span>Get in Touch</span>
                  </Link>
                </div>
              </div>

              {/* Verified Disciplines Preview */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {DISCIPLINES.map((d) => (
                  <div
                    key={d.index}
                    className="rounded-2xl border border-amber-300/20 bg-[#23170e]/75 p-4"
                  >
                    <div className="font-mono-tech text-[10px] text-amber-300">{d.index}</div>
                    <h2 className="mt-1 text-sm font-bold text-amber-50">{d.title}</h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-amber-100/75">{d.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Professional Journey Timeline */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-amber-300">
              Voyage Logbook · Chronology
            </div>
            <h2 className="mt-2 font-display text-4xl text-white">
              Web development experience &amp; education
            </h2>
          </div>
          <Link
            href="/expertise"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("water-7", "/expertise");
            }}
            className="text-xs font-semibold uppercase tracking-wider text-amber-300 hover:text-white"
          >
            Next Island: Water 7 (Expertise) →
          </Link>
        </div>

        <div className="mt-8 space-y-3">
          {EXPERIENCES.map((exp) => {
            const expanded = expandedExpId === exp.id;
            return (
              <div
                key={exp.id}
                className={`rounded-2xl border transition ${
                  expanded
                    ? "border-amber-400/60 bg-[#2a1c12]"
                    : "border-amber-300/15 bg-[#22160e] hover:border-amber-300/40"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpandedExpId(exp.id)}
                  className="flex w-full flex-wrap items-center justify-between gap-3 px-6 py-4 text-left"
                >
                  <div>
                    <div className="font-mono-tech text-xs text-amber-300">{exp.period}</div>
                    <div className="mt-0.5 text-lg font-semibold text-white">
                      {exp.role} · <span className="text-amber-200">{exp.company}</span>
                    </div>
                  </div>
                  <span className="rounded-full border border-amber-300/30 px-3 py-1 font-mono-tech text-[11px] text-amber-200">
                    {expanded ? "Expanded" : "Read Chapter"}
                  </span>
                </button>
                {expanded && (
                  <div className="border-t border-amber-300/15 px-6 pb-5 pt-4">
                    <p className="text-sm leading-relaxed text-amber-100/90">{exp.details}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-amber-300/25 bg-amber-400/10 px-2.5 py-1 font-mono-tech text-[11px] text-amber-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {EDUCATION.map((edu) => (
            <div
              key={edu.id}
              className="rounded-2xl border border-emerald-400/25 bg-[#162218]/90 px-6 py-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-mono-tech text-xs text-emerald-300">{edu.period}</div>
                  <div className="mt-0.5 text-lg font-semibold text-white">{edu.qualification}</div>
                </div>
                <Link
                  href="/education"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToDestination("ohara", "/education");
                  }}
                  className="text-xs font-semibold text-amber-300 hover:text-white"
                >
                  View in Ohara Library →
                </Link>
              </div>
              <p className="mt-2 text-sm text-emerald-100/85">{edu.description}</p>
            </div>
          ))}
        </div>

        {/* Endorsements Strip */}
        <div className="mt-14">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl text-white">Words From Teams &amp; Clients</h2>
            <Link
              href="/testimonials"
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute("/testimonials");
              }}
              className="text-xs font-semibold text-amber-300 hover:text-white"
            >
              Visit The Crew →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.index}
                className="flex flex-col justify-between rounded-2xl border border-amber-300/20 bg-[#23170e]/85 p-5"
              >
                <p className="text-sm leading-relaxed text-amber-100/90">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-4 border-t border-amber-300/15 pt-3 text-xs">
                  <div className="font-semibold text-white">{t.author}</div>
                  <div className="text-amber-300/85">
                    {t.role} · {t.company}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
