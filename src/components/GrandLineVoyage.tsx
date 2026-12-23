"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { DISCIPLINES, SERVICES } from "@/data/expertise";
import { EDUCATION, EXPERIENCES, HOME_FAQS, TESTIMONIALS } from "@/data/journey";
import { BLOG_POSTS } from "@/data/blogs";
import { useVoyage } from "@/context/VoyageContext";
import { MagneticButton } from "@/components/MagneticButton";
import { TreasureRelic } from "@/components/TreasureRelic";
import { ContactForm } from "@/components/ContactForm";
import { ContinuousOceanStage } from "@/components/ContinuousOceanStage";
import { EniesLobbyTransformation } from "@/components/EniesLobbyTransformation";
import { Footer } from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

export function GrandLineVoyage() {
  const {
    setVoyageProgress,
    setActiveDestinationFromScroll,
    setEniesTransformed,
    navigateToDestination,
    navigateToRoute,
    scrollToIslandIndex,
    clearScrollTarget,
    reducedMotion,
    playSfx,
    setHasEnteredGrandLine,
  } = useVoyage();

  const voyageRootRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [eniesScrub, setEniesScrub] = useState(0);
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(HOME_FAQS[0].id);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    if (!voyageRootRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: voyageRootRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollProgress(p);
          setVoyageProgress(p);
          if (p > 0.02) setHasEnteredGrandLine(true);

          let activeId = DESTINATIONS[0].id;
          const viewportMid = window.innerHeight * 0.45;
          for (const dest of DESTINATIONS) {
            const el = document.getElementById(dest.sectionAnchor);
            if (!el) continue;
            if (el.getBoundingClientRect().top <= viewportMid) {
              activeId = dest.id;
            }
          }
          setActiveDestinationFromScroll(activeId);
          const activeDest = DESTINATIONS.find((d) => d.id === activeId);
          if (activeDest?.era === "merry") {
            setEniesTransformed(false);
          } else if (activeDest?.era === "sunny") {
            setEniesTransformed(true);
          }
        },
      });

      if (!reducedMotion) {
        gsap.utils.toArray<HTMLElement>("[data-voyage-reveal]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 22, opacity: 0.78 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      }
    }, voyageRootRef);

    return () => ctx.revert();
  }, [
    reducedMotion,
    setVoyageProgress,
    setActiveDestinationFromScroll,
    setEniesTransformed,
    setHasEnteredGrandLine,
  ]);

  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) {
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        return;
      }
      document.getElementById(hash)?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
      });
    };

    window.addEventListener("popstate", scrollToHash);
    if (window.location.hash) {
      window.setTimeout(scrollToHash, 120);
    }
    return () => window.removeEventListener("popstate", scrollToHash);
  }, [reducedMotion]);

  useEffect(() => {
    if (scrollToIslandIndex === null) return;
    const target = DESTINATIONS[scrollToIslandIndex];
    if (target) {
      document.getElementById(target.sectionAnchor)?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
    clearScrollTarget();
  }, [scrollToIslandIndex, reducedMotion, clearScrollTarget]);

  const handleExploreVoyage = () => {
    playSfx("wave");
    setHasEnteredGrandLine(true);
    document.getElementById("act-dawn-about")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const featuredProjects = PROJECTS.slice(0, 4);
  const activeService = SERVICES[selectedServiceIdx] ?? SERVICES[0];
  const featuredBlogs = BLOG_POSTS.slice(0, 3);

  return (
    <div ref={voyageRootRef} className="relative">
      {/* FULL-SCREEN CONTINUOUS BACKGROUND STORYTELLING (Ocean, Islands, Ships & Crew) */}
      <ContinuousOceanStage scrollProgress={scrollProgress} eniesScrub={eniesScrub} />

      {/* FOREGROUND EDITORIAL PORTFOLIO (Kept airy & left-anchored so the ship & crew sail visibly in the background) */}
      <div className="relative z-10">
        {/* 1. OPENING — DEPARTURE FROM DAWN ISLAND */}
        <section
          id="act-dawn-island"
          aria-label="Opening — Departure from Dawn Island"
          className="flex min-h-screen items-start px-4 pb-56 pt-20 sm:items-center sm:px-8 sm:pb-40 sm:pt-24"
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="max-w-xl space-y-3 sm:space-y-5">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-sky-300/30 bg-slate-950/45 px-3 py-1 backdrop-blur-md">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-sky-200">
                  Dawn Island · Grand Line Departure
                </span>
                <span className="hidden text-slate-400 sm:inline">·</span>
                <span className="font-mono-tech text-[10px] text-amber-200">
                  {PROFILE.shortLocation}
                </span>
              </div>

              <h1 className="font-display text-5xl leading-[0.98] tracking-tight text-white drop-shadow-xl sm:text-7xl">
                DHEERAJ
                <span className="mt-1.5 block font-crest text-base font-bold tracking-[0.16em] text-amber-300 sm:mt-2 sm:text-2xl">
                  THE DEVELOPER&apos;S GRAND LINE
                </span>
              </h1>

              <p className="font-display text-xl italic text-sky-100 drop-shadow sm:text-3xl">
                &ldquo;Every journey begins with a dream.&rdquo;
              </p>

              <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-amber-200/95 sm:text-xs">
                WordPress Developer | Frontend Developer | Web Developer
              </p>

              <p className="max-w-lg text-xs leading-relaxed text-slate-100 drop-shadow sm:text-base">
                {PROFILE.heroTagline}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3">
                <MagneticButton
                  onClick={handleExploreVoyage}
                  cursorHint="travel"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-950 shadow-[0_0_28px_rgba(245,158,11,0.45)] transition hover:bg-amber-300 sm:px-6 sm:py-3 sm:text-xs"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Explore My Voyage</span>
                </MagneticButton>

                <Link
                  href="/work"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToDestination("alabasta", "/work");
                  }}
                  data-cursor="explore"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-slate-950/50 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md transition hover:border-amber-300 sm:px-5 sm:py-3 sm:text-xs"
                >
                  <span>View My Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <TreasureRelic id="east-blue-compass" label="Dawn Island Log Compass" />
              </div>

              <div className="grid max-w-md grid-cols-3 gap-3 border-t border-white/20 pt-3 sm:gap-4 sm:pt-4">
                <div>
                  <div className="font-display text-2xl text-amber-300 sm:text-3xl">
                    {PROFILE.yearsExperience}
                  </div>
                  <div className="text-[11px] text-slate-100">{PROFILE.yearsLabel}</div>
                </div>
                <div>
                  <div className="font-display text-2xl text-amber-300 sm:text-3xl">
                    {PROFILE.websitesLive}
                  </div>
                  <div className="text-[11px] text-slate-100">{PROFILE.websitesLabel}</div>
                </div>
                <div>
                  <div className="font-display text-2xl text-amber-300 sm:text-3xl">
                    {PROFILE.educationShort}
                  </div>
                  <div className="text-[11px] text-slate-100">{PROFILE.educationLabel}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. DAWN ISLAND — About Me (Going Merry Sailing in Background) */}
        <section
          id="act-dawn-about"
          aria-label="Dawn Island — About Me"
          className="px-4 py-24 pb-44 sm:px-8"
        >
          <div data-voyage-reveal className="mx-auto w-full max-w-7xl">
            <div className="max-w-xl space-y-4 rounded-3xl border border-amber-300/25 bg-slate-950/55 p-6 backdrop-blur-md sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-amber-300">
                  Dawn Island · About Me
                </span>
                <TreasureRelic id="going-merry-journal" label="Merry's Adventure Logbook" />
              </div>

              <h2 className="font-display text-3xl text-white sm:text-5xl">
                {PROFILE.aboutHeading}
              </h2>

              <div className="space-y-3 text-sm leading-relaxed text-amber-50/90">
                {PROFILE.aboutParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <blockquote className="border-l-2 border-amber-400/70 pl-4 font-display text-xl italic text-amber-100">
                &ldquo;{PROFILE.philosophy.quote}&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Link
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoute("/about");
                  }}
                  data-cursor="explore"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-amber-300"
                >
                  <span>Read Full Background</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="font-mono-tech text-[11px] text-amber-200/80">
                  {PROFILE.dob} · {PROFILE.clientsRegions}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. WATER 7 — Skills & Shipwright Blueprints */}
        <section
          id="act-water-7"
          aria-label="Water 7 — Skills and Shipwright Workshops"
          className="px-4 py-24 pb-44 sm:px-8"
        >
          <div data-voyage-reveal className="mx-auto w-full max-w-7xl">
            <div className="max-w-2xl space-y-5 rounded-3xl border border-cyan-300/25 bg-slate-950/55 p-6 backdrop-blur-md sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-tech text-[11px] uppercase tracking-widest text-cyan-300">
                    Water 7 · Skills &amp; Workshops
                  </span>
                  <TreasureRelic id="water7-blueprint" label="Galley-La Blueprint" />
                </div>
                <Link
                  href="/expertise"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToDestination("water-7", "/expertise");
                  }}
                  className="font-mono-tech text-xs text-cyan-200 hover:text-white"
                >
                  Full Dockyard →
                </Link>
              </div>

              <h2 className="font-display text-3xl text-white sm:text-5xl">
                TURNING IDEAS INTO DIGITAL REALITY.
              </h2>

              <div className="flex flex-wrap gap-2">
                {SERVICES.map((svc, idx) => {
                  const active = idx === selectedServiceIdx;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => {
                        setSelectedServiceIdx(idx);
                        playSfx("select");
                      }}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "border-cyan-300 bg-cyan-400 text-slate-950"
                          : "border-white/15 bg-slate-950/50 text-slate-200 hover:border-cyan-300/50"
                      }`}
                    >
                      {svc.title}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3 border-t border-white/15 pt-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-cyan-300">
                  {activeService.dockyardStation}
                </div>
                <p className="text-sm leading-relaxed text-slate-100">{activeService.summary}</p>
                <div className="flex flex-wrap gap-1.5">
                  {activeService.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-cyan-300/25 bg-cyan-500/10 px-2.5 py-1 font-mono-tech text-[11px] text-cyan-100"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <Link
                    href={`/services/${activeService.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToRoute(`/services/${activeService.slug}`);
                    }}
                    className="text-xs font-semibold text-cyan-300 hover:text-white"
                  >
                    Read {activeService.title} Spec →
                  </Link>
                  <span className="font-mono-tech text-[10px] text-slate-300">
                    {DISCIPLINES.map((d) => d.title).join(" · ")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. ALABASTA — Selected Projects */}
        <section
          id="act-alabasta"
          aria-label="Alabasta — Projects"
          className="px-4 py-24 pb-44 sm:px-8"
        >
          <div data-voyage-reveal className="mx-auto w-full max-w-7xl">
            <div className="max-w-2xl space-y-5 rounded-3xl border border-amber-300/25 bg-slate-950/55 p-6 backdrop-blur-md sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
                  Alabasta · Selected Work (12 Live Sites)
                </span>
                <Link
                  href="/work"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToDestination("alabasta", "/work");
                  }}
                  data-cursor="explore"
                  className="rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-300"
                >
                  All 12 Projects →
                </Link>
              </div>

              <h2 className="font-display text-3xl text-white sm:text-5xl">
                Websites and Shopify stores I&apos;ve built
              </h2>

              <div className="divide-y divide-white/10">
                {featuredProjects.map((project) => (
                  <div
                    key={project.slug}
                    className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="font-mono-tech text-[10px] text-amber-300">
                        {project.index} · {project.region} · {project.shortCategory}
                      </div>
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
                      <p className="text-xs text-slate-200">{project.summary}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <Link
                        href={`/work/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToRoute(`/work/${project.slug}`);
                        }}
                        className="text-xs font-semibold text-amber-300 hover:text-white"
                      >
                        Brief →
                      </Link>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-slate-200 hover:text-white"
                      >
                        <span>Live</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. MARINE HEADQUARTERS — Experience */}
        <section
          id="act-marine-hq"
          aria-label="Marine Headquarters — Experience"
          className="px-4 py-24 pb-44 sm:px-8"
        >
          <div data-voyage-reveal className="mx-auto w-full max-w-7xl">
            <div className="max-w-xl space-y-5 rounded-3xl border border-blue-300/25 bg-slate-950/55 p-6 backdrop-blur-md sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-widest text-blue-200">
                  Marine Headquarters · Experience
                </span>
                <Link
                  href="/experience"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToDestination("marine-hq", "/experience");
                  }}
                  className="font-mono-tech text-xs text-blue-200 hover:text-white"
                >
                  Full Timeline →
                </Link>
              </div>

              <h2 className="font-display text-3xl text-white sm:text-5xl">
                Web development experience
              </h2>

              <div className="space-y-3 border-l-2 border-blue-300/35 pl-4">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="space-y-0.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">
                        {exp.company} · <span className="text-blue-200">{exp.role}</span>
                      </span>
                      <span className="font-mono-tech text-amber-300">{exp.period}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-200">{exp.details}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. ENIES LOBBY — Emotional Farewell & Thousand Sunny Emergence in Background */}
        <EniesLobbyTransformation onScrubChange={setEniesScrub} />

        {/* 7. OHARA — Education (Thousand Sunny Sailing in Background) */}
        <section
          id="act-ohara"
          aria-label="Ohara — Education"
          className="px-4 py-24 pb-44 sm:px-8"
        >
          <div data-voyage-reveal className="mx-auto w-full max-w-7xl">
            <div className="max-w-xl space-y-4 rounded-3xl border border-amber-400/30 bg-slate-950/55 p-6 backdrop-blur-md sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
                  Ohara · Education
                </span>
                <TreasureRelic id="ohara-poneglyph" label="Ancient UX Poneglyph" />
              </div>

              <h2 className="font-display text-3xl text-white sm:text-5xl">UX design education</h2>

              <div className="space-y-2 border-t border-white/15 pt-4">
                <div className="font-mono-tech text-xs text-amber-300">{EDUCATION[0].period}</div>
                <h3 className="font-display text-2xl text-white">{EDUCATION[0].qualification}</h3>
                <p className="text-sm text-emerald-100/90">{EDUCATION[0].description}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {EDUCATION[0].skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-amber-300/25 bg-amber-400/10 px-2.5 py-1 font-mono-tech text-[11px] text-amber-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href="/education"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToDestination("ohara", "/education");
                }}
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-amber-300"
              >
                <span>Open Ohara Archive</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 8. SABAODY ARCHIPELAGO — Testimonials */}
        <section
          id="act-sabaody"
          aria-label="Sabaody Archipelago — Testimonials"
          className="px-4 py-24 pb-44 sm:px-8"
        >
          <div data-voyage-reveal className="mx-auto w-full max-w-7xl">
            <div className="max-w-xl space-y-5 rounded-3xl border border-pink-300/30 bg-slate-950/55 p-6 backdrop-blur-md sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-tech text-[11px] uppercase tracking-widest text-sky-200">
                    Sabaody · Testimonials
                  </span>
                  <TreasureRelic id="sabaody-bubble" label="Yarukiman Resin Bubble" />
                </div>
                <Link
                  href="/testimonials"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToDestination("sabaody", "/testimonials");
                  }}
                  className="font-mono-tech text-xs text-sky-200 hover:text-white"
                >
                  All Crew →
                </Link>
              </div>

              <h2 className="font-display text-3xl text-white sm:text-4xl">
                What clients and colleagues say
              </h2>

              <blockquote className="font-display text-xl leading-relaxed text-white sm:text-2xl">
                &ldquo;{TESTIMONIALS[activeTestimonial].quote}&rdquo;
              </blockquote>

              <div className="flex items-center justify-between border-t border-white/15 pt-4">
                <div>
                  <div className="text-sm font-semibold text-white">
                    {TESTIMONIALS[activeTestimonial].author}
                  </div>
                  <div className="text-xs text-sky-200">
                    {TESTIMONIALS[activeTestimonial].role} ·{" "}
                    {TESTIMONIALS[activeTestimonial].company}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setActiveTestimonial(
                        (activeTestimonial - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                      )
                    }
                    className="rounded-full border border-white/20 p-2 text-white hover:border-pink-300"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() =>
                      setActiveTestimonial((activeTestimonial + 1) % TESTIMONIALS.length)
                    }
                    className="rounded-full border border-white/20 p-2 text-white hover:border-pink-300"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. LIBRARY OF OHARA — Knowledge Archive & Blog */}
        <section
          id="act-library-of-ohara"
          aria-label="Library of Ohara — Blogs"
          className="px-4 py-24 pb-44 sm:px-8"
        >
          <div data-voyage-reveal className="mx-auto w-full max-w-7xl">
            <div className="max-w-2xl space-y-5 rounded-3xl border border-amber-300/30 bg-slate-950/55 p-6 backdrop-blur-md sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
                  Library of Ohara · Blog Archive
                </span>
                <Link
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToDestination("library-of-ohara", "/blog");
                  }}
                  data-cursor="explore"
                  className="rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-300"
                >
                  Enter Library →
                </Link>
              </div>

              <h2 className="font-display text-3xl text-white sm:text-5xl">
                THE LIBRARY OF OHARA
              </h2>

              <div className="divide-y divide-white/10">
                {featuredBlogs.map((post) => (
                  <div key={post.slug} className="py-3">
                    <div className="font-mono-tech text-[10px] text-amber-300">
                      {post.category} · {post.readingTime}
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute(`/blog/${post.slug}`);
                      }}
                      className="mt-0.5 block font-display text-2xl text-white hover:text-amber-200"
                    >
                      {post.title}
                    </Link>
                    <p className="mt-1 text-xs text-slate-200">{post.excerpt}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10. ZOU — FAQ */}
        <section
          id="act-zou"
          aria-label="Zou — Frequently Asked Questions"
          className="px-4 py-24 pb-44 sm:px-8"
        >
          <div data-voyage-reveal className="mx-auto w-full max-w-7xl">
            <div className="max-w-xl space-y-4 rounded-3xl border border-emerald-300/25 bg-slate-950/55 p-6 backdrop-blur-md sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-widest text-emerald-200">
                  Zou · Common Questions
                </span>
                <Link
                  href="/faq"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToDestination("zou", "/faq");
                  }}
                  className="font-mono-tech text-xs text-emerald-200 hover:text-white"
                >
                  All FAQs →
                </Link>
              </div>

              <h2 className="font-display text-3xl text-white sm:text-4xl">
                Hiring a web developer: common questions
              </h2>

              <div className="space-y-2">
                {HOME_FAQS.map((faq) => {
                  const open = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="overflow-hidden rounded-xl border border-white/15 bg-slate-950/50"
                    >
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setOpenFaqId(open ? null : faq.id)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold text-white sm:text-sm"
                      >
                        <span>{faq.question}</span>
                        <span className="font-mono-tech text-emerald-300">
                          {open ? "−" : "+"}
                        </span>
                      </button>
                      {open && (
                        <div className="border-t border-white/10 px-4 pb-3 pt-2 text-xs leading-relaxed text-slate-200">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 11. LOGUETOWN — Contact & Sunrise Horizon Finale */}
        <section
          id="act-loguetown"
          aria-label="Loguetown — The Next Adventure Starts Here"
          className="px-4 py-24 pb-44 sm:px-8"
        >
          <div data-voyage-reveal className="mx-auto w-full max-w-7xl">
            <div className="max-w-2xl space-y-5 rounded-3xl border border-amber-300/30 bg-slate-950/65 p-6 backdrop-blur-xl sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
                  Loguetown · Sunrise Harbor
                </span>
                <TreasureRelic id="laugh-tale-crown" label="Loguetown Dawn Crest" />
              </div>

              <h2 className="font-display text-4xl leading-[1.04] text-white sm:text-5xl">
                THE NEXT ADVENTURE STARTS HERE
              </h2>
              <p className="text-sm text-amber-100/90">
                {PROFILE.availability} Send a note or reach out directly.
              </p>

              <div className="flex flex-wrap gap-2">
                <Link
                  href="/work"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToDestination("alabasta", "/work");
                  }}
                  className="rounded-full bg-amber-400 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-amber-300"
                >
                  Explore Projects
                </Link>
                <Link
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToDestination("library-of-ohara", "/blog");
                  }}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/15"
                >
                  Read My Blog
                </Link>
                <Link
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToDestination("loguetown", "/contact");
                  }}
                  className="rounded-full border border-amber-300/45 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-amber-200 hover:bg-amber-400/15"
                >
                  Full Contact Page
                </Link>
              </div>

              <ContactForm compact />

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 text-xs">
                <div className="flex flex-wrap gap-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-1.5 text-amber-100 hover:text-amber-300"
                  >
                    <Mail className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <a
                    href={PROFILE.phoneHref}
                    className="flex items-center gap-1.5 text-amber-100 hover:text-amber-300"
                  >
                    <Phone className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    <span>{PROFILE.phone}</span>
                  </a>
                  <a
                    href={PROFILE.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-amber-100 hover:text-amber-300"
                  >
                    <MapPin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    <span>{PROFILE.location}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })
                  }
                  className="inline-flex items-center gap-1.5 font-semibold text-amber-300 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sail Back to Dawn Island</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
