"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cog, Layers, ShieldCheck, ShoppingBag, Smartphone, Compass } from "lucide-react";
import { DISCIPLINES, SERVICES } from "@/data/expertise";
import { PROJECTS } from "@/data/projects";
import { TESTIMONIALS } from "@/data/journey";
import { useVoyage } from "@/context/VoyageContext";
import { TreasureRelic } from "@/components/TreasureRelic";
import { Footer } from "@/components/Footer";

const STATION_ICONS = [Compass, Cog, ShoppingBag, Smartphone, Layers, ShieldCheck];

export function Water7Expertise() {
  const { navigateToRoute, navigateToDestination, playSfx } = useVoyage();
  const [activeIndex, setActiveIndex] = useState(0);

  const selected = SERVICES[activeIndex] ?? SERVICES[0];
  const associatedProjects = PROJECTS.filter((p) =>
    selected.featuredProjectSlugs?.includes(p.slug)
  );

  return (
    <div className="min-h-screen bg-[#061c26] text-cyan-50">
      {/* Water 7 Blueprint Canal Hero */}
      <section className="relative overflow-hidden border-b border-cyan-300/20 pb-16 pt-24">
        <Image
          src="/images/islands/water-7.jpg"
          alt="Water 7 Architectural Canals and Drydocks"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="bg-blueprint-grid absolute inset-0 bg-gradient-to-b from-[#04151e]/90 via-[#072330]/82 to-[#061c26]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-cyan-400/45 bg-cyan-400/15 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-widest text-cyan-300">
                02 · Water 7 · Expertise &amp; Capabilities
              </span>
              <span className="font-mono-tech text-xs text-cyan-200/80">
                Web Development · Shopify · UI/UX
              </span>
            </div>
            <TreasureRelic id="water7-blueprint" label="Franky's Master Blueprint" />
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.04] text-white sm:text-6xl">
            TURNING IDEAS INTO DIGITAL REALITY.
            <span className="mt-2 block text-3xl text-cyan-300 sm:text-4xl">
              Web Development, Shopify &amp; UI/UX Services in Bangalore.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-cyan-100/85">
            From UX wireframes and custom web development to Shopify stores, responsive front-end
            implementation, and ongoing website management.
          </p>

          {/* Interactive Workshop Dockyard Stations (Asymmetric Schematic + Inspector) */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: 6 Distinct Workshop Stations */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {SERVICES.map((svc, idx) => {
                const Icon = STATION_ICONS[idx % STATION_ICONS.length];
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      playSfx("select");
                    }}
                    className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition ${
                      isActive
                        ? "border-cyan-300 bg-cyan-400/15 shadow-[0_0_28px_rgba(34,211,238,0.2)]"
                        : "border-cyan-200/15 bg-slate-950/70 hover:border-cyan-300/45 hover:bg-slate-900/80"
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition ${
                        isActive
                          ? "border-cyan-300 bg-cyan-400 text-slate-950"
                          : "border-cyan-400/30 bg-cyan-500/10 text-cyan-300 group-hover:bg-cyan-400/20"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-cyan-300">
                        {svc.dockyardStation}
                      </div>
                      <div className="text-base font-semibold text-white">{svc.title}</div>
                      <div className="truncate text-xs text-slate-400">{svc.stationMetaphor}</div>
                    </div>
                    <span className="font-mono-tech text-xs text-cyan-200">{svc.index}</span>
                  </button>
                );
              })}
            </div>

            {/* Right: Blueprint Detail Inspector */}
            <div className="flex flex-col justify-between rounded-3xl border border-cyan-300/30 bg-slate-950/85 p-6 shadow-2xl backdrop-blur-xl sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-300/15 pb-4">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-cyan-300">
                    {selected.dockyardStation}
                  </span>
                  <Link
                    href={`/services/${selected.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToRoute(`/services/${selected.slug}`);
                    }}
                    className="font-mono-tech text-xs text-amber-300 hover:underline"
                  >
                    Open Full Service Spec →
                  </Link>
                </div>

                <h2 className="mt-4 font-display text-4xl text-white">{selected.h1}</h2>
                <p className="mt-3 text-base leading-relaxed text-cyan-100/90">{selected.lead}</p>

                <div className="mt-6">
                  <h3 className="font-mono-tech text-[11px] uppercase tracking-widest text-cyan-300">
                    What&apos;s Included
                  </h3>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {selected.includedItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-slate-200"
                      >
                        <span className="mt-0.5 text-cyan-300">◆</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {associatedProjects.length > 0 && (
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <h3 className="font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
                      Associated Shipped Projects
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {associatedProjects.map((p) => (
                        <Link
                          key={p.slug}
                          href={`/work/${p.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateToRoute(`/work/${p.slug}`);
                          }}
                          data-cursor="explore"
                          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white hover:border-cyan-300"
                        >
                          <span>{p.title}</span>
                          <span className="font-mono-tech text-[10px] text-cyan-300">
                            ({p.region})
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-cyan-300/15 pt-5">
                <Link
                  href={`/services/${selected.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoute(`/services/${selected.slug}`);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 px-5 py-2.5 text-xs font-semibold text-cyan-100 hover:bg-cyan-400/15"
                >
                  <span>Read more about {selected.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={`/contact?service=${encodeURIComponent(selected.title)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoute(`/contact?service=${encodeURIComponent(selected.title)}`);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-300"
                >
                  <span>Get a Quote for {selected.title} ↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Disciplines & Regional Landing Pages */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-cyan-300">
              Verified Disciplines &amp; Tooling
            </div>
            <h2 className="mt-2 font-display text-4xl text-white">Three engineering pillars</h2>
          </div>
          <Link
            href="/work"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("alabasta", "/work");
            }}
            className="text-xs font-semibold uppercase tracking-wider text-amber-300 hover:text-white"
          >
            See Shipped Projects at Alabasta →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {DISCIPLINES.map((d) => (
            <div
              key={d.index}
              className="rounded-3xl border border-cyan-300/20 bg-slate-950/70 p-6"
            >
              <div className="font-mono-tech text-xs text-cyan-300">{d.index}</div>
              <h3 className="mt-2 font-display text-2xl text-white">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{d.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {d.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-cyan-300/20 bg-cyan-500/10 px-2.5 py-1 font-mono-tech text-xs text-cyan-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Dedicated Freelance Locations + Client Proof */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Link
            href="/freelance-web-developer-bangalore"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute("/freelance-web-developer-bangalore");
            }}
            className="group rounded-3xl border border-white/15 bg-white/[0.03] p-6 transition hover:border-cyan-300/60"
          >
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
              Local Hub · Bengaluru
            </div>
            <h3 className="mt-2 font-display text-3xl text-white group-hover:text-cyan-200">
              Freelance Web Developer in Bangalore →
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Direct communication and clear timelines for startups, small businesses, and brands
              in Bengaluru without agency overhead.
            </p>
          </Link>

          <Link
            href="/freelance-web-developer-india"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute("/freelance-web-developer-india");
            }}
            className="group rounded-3xl border border-white/15 bg-white/[0.03] p-6 transition hover:border-cyan-300/60"
          >
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
              Remote Coverage · India, Australia &amp; UAE
            </div>
            <h3 className="mt-2 font-display text-3xl text-white group-hover:text-cyan-200">
              Freelance Web Developer in India →
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Remote-first web development for businesses across India, Australia, and the UAE,
              delivered by one dedicated developer.
            </p>
          </Link>
        </div>

        {/* Peer & Client Proof */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.index}
              className="rounded-2xl border border-cyan-300/15 bg-slate-950/65 p-5"
            >
              <p className="text-xs leading-relaxed text-slate-300">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-3 text-xs font-semibold text-white">
                {t.author} · <span className="text-cyan-300">{t.company}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
