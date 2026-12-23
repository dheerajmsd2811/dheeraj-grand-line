"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { ProcessStep, ServiceFAQ } from "@/data/expertise";
import { PROJECTS } from "@/data/projects";
import { useVoyage } from "@/context/VoyageContext";
import { Footer } from "@/components/Footer";

interface ServiceDetailViewProps {
  eyebrow: string;
  locationBadge: string;
  h1: string;
  lead: string;
  serviceTitleForQuote: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  includedItems: string[];
  process: ProcessStep[];
  faqs: ServiceFAQ[];
  featuredProjectSlugs?: string[];
  relatedLinks: Array<{ label: string; href: string }>;
}

export function ServiceDetailView({
  eyebrow,
  locationBadge,
  h1,
  lead,
  serviceTitleForQuote,
  overviewHeading,
  overviewParagraphs,
  includedItems,
  process,
  faqs,
  featuredProjectSlugs = [],
  relatedLinks,
}: ServiceDetailViewProps) {
  const { navigateToRoute, navigateToDestination } = useVoyage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featured = PROJECTS.filter((p) => featuredProjectSlugs.includes(p.slug));

  return (
    <div className="bg-blueprint-grid min-h-screen bg-[#061c26] text-cyan-50">
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-28">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/expertise"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("water-7", "/expertise");
            }}
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-cyan-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Water 7 Dockyard</span>
          </Link>
          <span className="font-mono-tech text-xs text-cyan-200/75">{locationBadge}</span>
        </div>

        <div className="mt-6 rounded-3xl border border-cyan-300/25 bg-slate-950/85 p-7 shadow-2xl backdrop-blur-xl sm:p-10">
          <div className="font-mono-tech text-xs uppercase tracking-[0.2em] text-cyan-300">
            {eyebrow}
          </div>
          <h1 className="mt-3 font-display text-4xl leading-tight text-white sm:text-5xl">{h1}</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-cyan-100/85">{lead}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/contact?service=${encodeURIComponent(serviceTitleForQuote)}`}
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute(`/contact?service=${encodeURIComponent(serviceTitleForQuote)}`);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-cyan-300"
            >
              <span>Get a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                navigateToDestination("alabasta", "/work");
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10"
            >
              <span>See My Work</span>
            </Link>
          </div>
        </div>

        {/* Overview & Included */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-white/10 bg-slate-950/75 p-7 lg:col-span-7">
            <h2 className="font-display text-3xl text-white">{overviewHeading}</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-200">
              {overviewParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-cyan-300/20 bg-slate-950/80 p-7 lg:col-span-5">
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-cyan-300">
              What&apos;s Included
            </h2>
            <ul className="mt-4 space-y-2.5">
              {includedItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <span className="mt-1 text-cyan-300">◆</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4-Step Process */}
        <div className="mt-12">
          <h2 className="font-display text-3xl text-white">How We Work Together</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-cyan-300/20 bg-slate-950/75 p-5"
              >
                <div className="font-mono-tech text-xs text-cyan-300">{step.step}</div>
                <h3 className="mt-1.5 text-base font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Work */}
        {featured.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl text-white">Selected Related Projects</h2>
              <Link
                href="/work"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToDestination("alabasta", "/work");
                }}
                className="text-xs font-semibold text-cyan-300 hover:text-white"
              >
                Full Portfolio →
              </Link>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {featured.map((p) => (
                <div
                  key={p.slug}
                  className="flex flex-col justify-between rounded-2xl border border-white/15 bg-slate-950/80 p-5"
                >
                  <div>
                    <div className="font-mono-tech text-[10px] text-cyan-300">
                      {p.index} · {p.region}
                    </div>
                    <h3 className="mt-1 font-display text-2xl text-white">{p.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{p.summary}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <Link
                      href={`/work/${p.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute(`/work/${p.slug}`);
                      }}
                      className="text-xs font-semibold text-amber-300 hover:text-white"
                    >
                      Case Brief →
                    </Link>
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white"
                    >
                      <span>Live</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Service FAQs */}
        {faqs.length > 0 && (
          <div className="mt-12">
            <h2 className="font-display text-3xl text-white">Common Questions</h2>
            <div className="mt-5 space-y-2.5">
              {faqs.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-white/10 bg-slate-950/80"
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-white"
                    >
                      <span>{faq.question}</span>
                      <span className="font-mono-tech text-cyan-300">{open ? "−" : "+"}</span>
                    </button>
                    {open && (
                      <div className="border-t border-white/10 px-5 pb-4 pt-3 text-sm text-slate-300">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom CTA & Related Services */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-amber-400/30 bg-slate-950/85 p-7">
          <div>
            <h2 className="font-display text-3xl text-white">Ready to start your project?</h2>
            <p className="mt-1 text-sm text-slate-300">
              Tell me about your website or store and I&apos;ll get back to you with next steps.
            </p>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(serviceTitleForQuote)}`}
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute(`/contact?service=${encodeURIComponent(serviceTitleForQuote)}`);
            }}
            className="rounded-full bg-amber-400 px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-amber-300"
          >
            Get a Quote →
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {relatedLinks.map((rl) => (
            <Link
              key={rl.href}
              href={rl.href}
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute(rl.href);
              }}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-slate-200 hover:border-cyan-300 hover:text-white"
            >
              {rl.label} →
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
