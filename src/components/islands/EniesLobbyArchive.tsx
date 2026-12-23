"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, LayoutGrid, List, Search } from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS, ProjectScope } from "@/data/projects";
import { useVoyage } from "@/context/VoyageContext";
import { ProjectVisualPlate } from "@/components/ProjectVisualPlate";
import { Footer } from "@/components/Footer";

export function EniesLobbyArchive() {
  const { navigateToRoute, navigateToDestination, playSfx } = useVoyage();
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectScope>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"editorial" | "index">("editorial");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PROJECTS.length };
    for (const p of PROJECTS) {
      counts[p.shortCategory] = (counts[p.shortCategory] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (selectedCategory !== "All" && p.shortCategory !== selectedCategory) return false;
      if (!q) return true;
      const haystack = [
        p.title,
        p.category,
        p.shortCategory,
        p.region,
        p.domain,
        p.kicker,
        p.summary,
        p.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#141115] text-stone-100">
      {/* Enies Lobby Monumental Fortress Hero */}
      <section className="relative overflow-hidden border-b border-red-400/20 pb-14 pt-24">
        <Image
          src="/images/islands/alabasta.jpg"
          alt="Alabasta Sandstone Kingdom"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#120e13]/90 via-[#191319]/80 to-[#141115]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full border border-amber-400/45 bg-amber-500/15 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
              03 · Alabasta · Selected Work Archive
            </span>
            <span className="font-mono-tech text-xs text-stone-300">
              100+ Live Websites · India, Australia &amp; UAE
            </span>
          </div>

          <h1 className="mt-5 font-display text-5xl leading-[1.02] text-white sm:text-6xl">
            EVERY PROJECT HAS A STORY.
            <span className="mt-2 block text-3xl text-red-300 sm:text-4xl">
              Website &amp; Shopify Portfolio.
            </span>
          </h1>

          {/* Interactive Filter, Search & View Mode Controls */}
          <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-white/15 bg-slate-950/75 p-4 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
            <div role="tablist" aria-label="Filter projects by discipline" className="flex flex-wrap gap-2">
              {PROJECT_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                const count = categoryCounts[cat.id] ?? 0;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      playSfx("select");
                    }}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "border-red-400 bg-red-500 text-white"
                        : "border-white/15 bg-white/5 text-stone-300 hover:border-red-300/40 hover:text-white"
                    }`}
                  >
                    {cat.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:w-64 sm:flex-none">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search client or stack..."
                  aria-label="Search client or technology stack"
                  className="w-full rounded-full border border-white/15 bg-slate-900/90 py-2 pl-9 pr-4 text-xs text-white placeholder-stone-400 focus:border-red-400 focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setViewMode(viewMode === "editorial" ? "index" : "editorial")}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:border-amber-300"
              >
                {viewMode === "editorial" ? (
                  <>
                    <List className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Index View</span>
                  </>
                ) : (
                  <>
                    <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Visual View</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between font-mono-tech text-xs text-stone-400">
            <span>
              Showing {filteredProjects.length} of {PROJECTS.length} projects
            </span>
            <Link
              href="/experience"
              onClick={(e) => {
                e.preventDefault();
                navigateToDestination("marine-hq", "/experience");
              }}
              className="text-amber-300 hover:text-white"
            >
              Next Island: Marine Headquarters (Experience) →
            </Link>
          </div>
        </div>
      </section>

      {/* Projects Gallery */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        {filteredProjects.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-12 text-center">
            <p className="font-display text-2xl text-white">No matching client missions found.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 rounded-full bg-red-500 px-5 py-2 text-xs font-bold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === "index" ? (
          /* Compact Index Table View */
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-slate-950/80">
            <div className="divide-y divide-white/10">
              {filteredProjects.map((project) => (
                <div
                  key={project.slug}
                  className="flex flex-col gap-3 px-6 py-4 transition hover:bg-white/[0.04] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="font-mono-tech text-xs text-red-300">{project.index}</span>
                    <div>
                      <Link
                        href={`/work/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToRoute(`/work/${project.slug}`);
                        }}
                        data-cursor="explore"
                        className="font-display text-2xl text-white hover:text-amber-300"
                      >
                        {project.title}
                      </Link>
                      <div className="font-mono-tech text-[11px] text-stone-400">
                        {project.category} · {project.region} · {project.domain}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/work/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute(`/work/${project.slug}`);
                      }}
                      className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white hover:border-amber-300"
                    >
                      Mission Brief →
                    </Link>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-amber-200 hover:bg-white/20"
                    >
                      <span>Live</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Editorial Asymmetric Visual Composition (Non-generic variable span layout) */
          <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
            {filteredProjects.map((project, idx) => {
              const spanClass =
                idx % 5 === 0
                  ? "md:col-span-7"
                  : idx % 5 === 1
                  ? "md:col-span-5"
                  : idx % 5 === 2
                  ? "md:col-span-5"
                  : idx % 5 === 3
                  ? "md:col-span-7"
                  : "md:col-span-12";

              return (
                <article
                  key={project.slug}
                  className={`group flex flex-col justify-between rounded-3xl border border-white/15 bg-slate-950/80 p-5 shadow-2xl transition duration-300 hover:-translate-y-1 hover:border-red-400/55 ${spanClass}`}
                >
                  <div
                    className={`grid grid-cols-1 gap-5 ${
                      idx % 5 === 4 ? "lg:grid-cols-12 lg:items-center" : ""
                    }`}
                  >
                    <Link
                      href={`/work/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute(`/work/${project.slug}`);
                      }}
                      data-cursor="explore"
                      className={`block overflow-hidden rounded-2xl ${
                        idx % 5 === 4 ? "lg:col-span-7" : ""
                      }`}
                    >
                      <ProjectVisualPlate
                        project={project}
                        plate={project.galleryPlates[0]}
                        compact={idx % 5 !== 0 && idx % 5 !== 4}
                        className="min-h-[220px] transition duration-500 group-hover:scale-[1.015]"
                      />
                    </Link>

                    <div className={idx % 5 === 4 ? "lg:col-span-5" : ""}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono-tech uppercase tracking-wider text-red-300">
                          {project.index} · {project.domain} · {project.region}
                        </span>
                        <span className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono-tech text-[10px] text-stone-300">
                          {project.shortCategory}
                        </span>
                      </div>

                      <h2 className="mt-2 font-display text-3xl text-white sm:text-4xl">
                        <Link
                          href={`/work/${project.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateToRoute(`/work/${project.slug}`);
                          }}
                          data-cursor="explore"
                          className="hover:text-amber-300"
                        >
                          {project.title}
                        </Link>
                      </h2>
                      <div className="mt-1 font-mono-tech text-[11px] uppercase tracking-wider text-amber-200/80">
                        {project.kicker}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-stone-300">
                        {project.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[11px] text-stone-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <Link
                      href={`/work/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute(`/work/${project.slug}`);
                      }}
                      data-cursor="explore"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300 hover:text-white"
                    >
                      <span>Open Mission Brief</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-stone-200 hover:border-amber-300 hover:text-white"
                    >
                      <span>Visit live site</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
