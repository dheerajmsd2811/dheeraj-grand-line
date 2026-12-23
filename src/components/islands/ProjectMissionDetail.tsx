"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Maximize2 } from "lucide-react";
import { PROJECTS, Project } from "@/data/projects";
import { useVoyage } from "@/context/VoyageContext";
import { ProjectVisualPlate } from "@/components/ProjectVisualPlate";
import { ImageLightbox } from "@/components/ImageLightbox";
import { Footer } from "@/components/Footer";

interface ProjectMissionDetailProps {
  project: Project;
  prev: Project;
  next: Project;
}

export function ProjectMissionDetail({ project, prev, next }: ProjectMissionDetailProps) {
  const { navigateToRoute, navigateToDestination } = useVoyage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const related = PROJECTS.filter(
    (p) => p.slug !== project.slug && (p.shortCategory === project.shortCategory || p.region === project.region)
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#141115] text-stone-100">
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-28">
        {/* Breadcrumbs & Back to Archive */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-3">
          <ol className="flex items-center gap-2 font-mono-tech text-xs text-stone-400">
            <li>
              <Link
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToDestination("dawn-island", "/");
                }}
                className="hover:text-white"
              >
                Grand Line
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/work"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToDestination("alabasta", "/work");
                }}
                className="hover:text-white"
              >
                Alabasta (Work)
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-amber-300" aria-current="page">
              {project.title}
            </li>
          </ol>

          <Link
            href="/work"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("alabasta", "/work");
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white hover:border-amber-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Project Archive</span>
          </Link>
        </nav>

        {/* Hero Header */}
        <header className="mt-8 rounded-3xl border border-white/15 bg-slate-950/85 p-7 shadow-2xl sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className="rounded-full px-3 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-widest text-slate-950"
              style={{ backgroundColor: project.accent }}
            >
              Mission {project.index} · {project.category}
            </span>
            <span className="font-mono-tech text-xs text-stone-300">
              {project.domain} · {project.region}
            </span>
          </div>

          <h1 className="mt-4 font-display text-5xl leading-tight text-white sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-amber-300">
            {project.kicker}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-stone-200">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-amber-300"
            >
              <span>Open Live Website</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href={`/contact?service=${encodeURIComponent(
                project.shortCategory === "Shopify" ? "Shopify Development" : "Web Development"
              )}`}
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute(
                  `/contact?service=${encodeURIComponent(
                    project.shortCategory === "Shopify" ? "Shopify Development" : "Web Development"
                  )}`
                );
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10"
            >
              <span>Discuss a Similar Project</span>
            </Link>
          </div>
        </header>

        {/* Hero Artwork Plate (Click to Enlarge in Lightbox) */}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            data-cursor="explore"
            aria-label={`Enlarge ${project.title} showcase plate`}
            className="group relative block w-full text-left"
          >
            <ProjectVisualPlate
              project={project}
              plate={project.galleryPlates[0]}
              className="min-h-[320px] sm:min-h-[380px]"
            />
            <span className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/85 px-3 py-1.5 font-mono-tech text-[11px] text-white backdrop-blur-md transition group-hover:border-amber-300">
              <Maximize2 className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              <span>Enlarge Gallery</span>
            </span>
          </button>
        </div>

        {/* Verified Project Metadata & Overview */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-7 lg:col-span-7">
            <h2 className="font-display text-3xl text-white">Project Overview &amp; Contribution</h2>
            <p className="mt-4 text-base leading-relaxed text-stone-200">{project.description}</p>
          </div>

          <dl className="grid grid-cols-2 gap-4 rounded-3xl border border-white/10 bg-slate-950/80 p-7 lg:col-span-5">
            <div>
              <dt className="font-mono-tech text-[10px] uppercase tracking-widest text-stone-400">
                Client
              </dt>
              <dd className="mt-1 text-sm font-semibold text-white">{project.title}</dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10px] uppercase tracking-widest text-stone-400">
                Industry
              </dt>
              <dd className="mt-1 text-sm font-semibold text-white">{project.kicker}</dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10px] uppercase tracking-widest text-stone-400">
                Scope
              </dt>
              <dd className="mt-1 text-sm font-semibold text-white">{project.shortCategory}</dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[10px] uppercase tracking-widest text-stone-400">
                Market
              </dt>
              <dd className="mt-1 text-sm font-semibold text-white">{project.region}</dd>
            </div>
            <div className="col-span-2 border-t border-white/10 pt-3">
              <dt className="font-mono-tech text-[10px] uppercase tracking-widest text-stone-400">
                Stack &amp; Focus
              </dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono-tech text-xs text-amber-200"
                  >
                    {tag}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        {/* Interactive 3-Plate Gallery (Click any plate for Lightbox) */}
        <div className="mt-12">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl text-white">Architecture &amp; Experience Plates</h2>
            <span className="font-mono-tech text-xs text-stone-400">Click any plate to enlarge</span>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {project.galleryPlates.map((plate, idx) => (
              <button
                key={plate.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                data-cursor="explore"
                className="group text-left"
              >
                <ProjectVisualPlate
                  project={project}
                  plate={plate}
                  compact
                  className="min-h-[210px] transition group-hover:border-amber-300/60"
                />
                <div className="mt-2.5 text-sm font-semibold text-white group-hover:text-amber-300">
                  {plate.title}
                </div>
                <div className="mt-0.5 text-xs text-stone-400">{plate.caption}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Previous / Next Project Navigation */}
        <div className="mt-14 grid grid-cols-1 gap-4 border-t border-white/15 pt-8 sm:grid-cols-2">
          <Link
            href={`/work/${prev.slug}`}
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute(`/work/${prev.slug}`);
            }}
            className="group flex items-center justify-between rounded-2xl border border-white/15 bg-slate-950/75 p-5 transition hover:border-amber-300/60"
          >
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-stone-400">
                ← Previous Mission ({prev.index})
              </div>
              <div className="mt-1 font-display text-2xl text-white group-hover:text-amber-300">
                {prev.title}
              </div>
            </div>
            <ArrowLeft className="h-5 w-5 text-stone-400 group-hover:text-amber-300" />
          </Link>

          <Link
            href={`/work/${next.slug}`}
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute(`/work/${next.slug}`);
            }}
            className="group flex items-center justify-between rounded-2xl border border-white/15 bg-slate-950/75 p-5 text-right transition hover:border-amber-300/60"
          >
            <ArrowRight className="h-5 w-5 text-stone-400 group-hover:text-amber-300" />
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-stone-400">
                Next Mission ({next.index}) →
              </div>
              <div className="mt-1 font-display text-2xl text-white group-hover:text-amber-300">
                {next.title}
              </div>
            </div>
          </Link>
        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="font-display text-3xl text-white">Related Missions</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/work/${r.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoute(`/work/${r.slug}`);
                  }}
                  data-cursor="explore"
                  className="rounded-2xl border border-white/15 bg-slate-950/75 p-5 transition hover:border-red-400/60"
                >
                  <div className="font-mono-tech text-[10px] text-red-300">
                    {r.index} · {r.region}
                  </div>
                  <div className="mt-1 font-display text-2xl text-white">{r.title}</div>
                  <p className="mt-1.5 text-xs text-stone-300">{r.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <ImageLightbox
        project={project}
        plates={project.galleryPlates}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(idx) => setLightboxIndex(idx)}
      />

      <Footer />
    </div>
  );
}
