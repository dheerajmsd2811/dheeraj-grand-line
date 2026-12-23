"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { HOME_FAQS } from "@/data/journey";
import { REGIONAL_PAGES, SERVICES } from "@/data/expertise";
import { useVoyage } from "@/context/VoyageContext";
import { Footer } from "@/components/Footer";

interface GroupedFAQ {
  category: string;
  items: Array<{ id: string; question: string; answer: string }>;
}

export function WholeCakeFAQ() {
  const { navigateToDestination } = useVoyage();
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(HOME_FAQS[0].id);

  const groups: GroupedFAQ[] = useMemo(() => {
    const base: GroupedFAQ[] = [
      {
        category: "General & Availability",
        items: HOME_FAQS,
      },
      ...SERVICES.map((svc) => ({
        category: svc.title,
        items: svc.faqs.map((f, i) => ({
          id: `${svc.slug}-${i}`,
          question: f.question,
          answer: f.answer,
        })),
      })),
      {
        category: "Hiring in Bangalore & India",
        items: REGIONAL_PAGES.bangalore.faqs.map((f, i) => ({
          id: `blr-${i}`,
          question: f.question,
          answer: f.answer,
        })),
      },
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (item) =>
            item.question.toLowerCase().includes(q) ||
            item.answer.toLowerCase().includes(q) ||
            g.category.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [query]);

  return (
    <div className="min-h-screen bg-[#121b18] text-emerald-50">
      <section className="relative overflow-hidden border-b border-emerald-300/20 pb-16 pt-24">
        <Image
          src="/images/islands/zou.jpg"
          alt="Zou Misty Plateau Citadel"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0c1411]/90 via-[#15241e]/80 to-[#121b18]"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <span className="rounded-full border border-emerald-300/45 bg-emerald-400/15 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-widest text-emerald-200">
            08 · Zou · Frequently Asked Questions
          </span>

          <h1 className="mt-6 font-display text-5xl leading-[1.04] text-white sm:text-6xl">
            QUESTIONS BEFORE THE NEXT ADVENTURE?
          </h1>
          <p className="mt-3 max-w-2xl text-base text-pink-100/85">
            Answers on freelance collaboration, platforms (Shopify, WordPress, custom HTML/CSS/JS),
            timelines, and ongoing maintenance.
          </p>

          <div className="relative mt-8 max-w-md">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-pink-200/70"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter questions (e.g. Shopify, Bangalore, WordPress)..."
              aria-label="Filter frequently asked questions"
              className="w-full rounded-full border border-pink-200/25 bg-slate-950/80 py-3 pl-11 pr-5 text-sm text-white placeholder-pink-200/50 focus:border-pink-300 focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-10 px-6 py-14">
        {groups.length === 0 ? (
          <div className="rounded-3xl border border-pink-300/20 bg-slate-950/70 p-10 text-center">
            <p className="font-display text-2xl text-white">No matching questions found.</p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 rounded-full bg-pink-400 px-5 py-2 text-xs font-bold text-slate-950"
            >
              Show All Questions
            </button>
          </div>
        ) : (
          groups.map((group) => (
            <div key={group.category} className="space-y-3">
              <h2 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-amber-300">
                {group.category}
              </h2>
              <div className="space-y-2.5">
                {group.items.map((item) => {
                  const isOpen = openId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="overflow-hidden rounded-2xl border border-pink-200/20 bg-slate-950/75 backdrop-blur-xl"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-white hover:text-pink-200 sm:text-base"
                      >
                        <span>{item.question}</span>
                        <span className="font-mono-tech text-lg text-pink-300">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="border-t border-white/10 px-6 pb-5 pt-3 text-sm leading-relaxed text-slate-300">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-pink-300/30 bg-slate-950/80 p-7">
          <div>
            <h2 className="font-display text-3xl text-white">Still have a question?</h2>
            <p className="mt-1 text-sm text-pink-100/80">
              Sail directly to Laugh Tale to send an inquiry or call directly.
            </p>
          </div>
          <Link
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("loguetown", "/contact");
            }}
            className="rounded-full bg-amber-400 px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-amber-300"
          >
            Sail to Loguetown (Contact) →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
