"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Copy, ExternalLink, Mail, MapPin, Phone, RotateCcw } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { THOUSAND_SUNNY_ART } from "@/data/destinations";
import { useVoyage } from "@/context/VoyageContext";
import { ContactForm } from "@/components/ContactForm";
import { TreasureRelic } from "@/components/TreasureRelic";
import { Footer } from "@/components/Footer";

export function LaughTaleContact({ initialService = "" }: { initialService?: string }) {
  const { navigateToDestination, pushToast } = useVoyage();
  const [mapLoaded, setMapLoaded] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      pushToast({
        title: "Email Copied",
        description: `${PROFILE.email} copied to clipboard.`,
        tone: "success",
      });
    } catch {
      pushToast({
        title: "Copy Unavailable",
        description: `Reach out directly at ${PROFILE.email}`,
        tone: "info",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#130f1a] text-amber-50">
      {/* Golden Sunset Hero */}
      <section className="relative overflow-hidden border-b border-amber-400/25 pb-20 pt-24">
        <Image
          src="/images/islands/loguetown.jpg"
          alt="Loguetown Sunrise Harbor"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#120c14]/88 via-[#1e1319]/78 to-[#130f1a]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-amber-400/50 bg-amber-500/15 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
                09 · Loguetown · Final Sunrise Harbor &amp; Contact
              </span>
              <span className="font-mono-tech text-xs text-amber-200/80">
                {PROFILE.shortLocation}
              </span>
            </div>
            <TreasureRelic id="laugh-tale-crown" label="One Piece Horizon Seal" />
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.04] text-white sm:text-6xl">
            THE NEXT ADVENTURE STARTS HERE.
            <span className="mt-2 block text-3xl text-amber-300 sm:text-4xl">
              Hire a Web Developer in Bangalore.
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-amber-100/85">
            Have a project in mind? Let&apos;s build something extraordinary. Reach out directly via
            email, phone, or social links — or submit the inquiry form alongside.
          </p>

          {/* Split Contact Grid */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Direct Channels & Interactive Bengaluru Map */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-3xl border border-amber-300/25 bg-slate-950/80 p-6 backdrop-blur-xl">
                <h2 className="font-crest text-sm font-bold uppercase tracking-[0.18em] text-amber-300">
                  Direct Channels
                </h2>

                <div className="mt-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex min-w-0 items-center gap-3 text-white hover:text-amber-300"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="rounded-lg border border-white/15 px-2 py-1 text-[11px] text-slate-300 hover:border-amber-300 hover:text-white"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <a
                    href={PROFILE.phoneHref}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white hover:border-amber-300/50 hover:text-amber-300"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                    <span>{PROFILE.phone} ↗</span>
                  </a>

                  {PROFILE.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white hover:border-amber-300/50 hover:text-amber-300"
                    >
                      <span>
                        {s.label} · <span className="text-slate-300">{s.handle}</span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Bengaluru Location Map Widget */}
              <div className="rounded-3xl border border-amber-300/25 bg-slate-950/80 p-6 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] text-amber-300">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>
                      Location · {PROFILE.coordinates} · {PROFILE.shortLocation}
                    </span>
                  </div>
                </div>

                {mapLoaded ? (
                  <div className="mt-4 overflow-hidden rounded-2xl border border-white/15">
                    <iframe
                      title="Bengaluru location map"
                      src={PROFILE.mapEmbedUrl}
                      loading="lazy"
                      className="h-56 w-full border-0"
                    />
                  </div>
                ) : (
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setMapLoaded(true)}
                      className="rounded-full border border-amber-300/45 bg-amber-400/15 px-4 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-400/25"
                    >
                      Load interactive map
                    </button>
                    <a
                      href={PROFILE.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-slate-300 underline hover:text-white"
                    >
                      Open in Google Maps ↗
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Get In Touch Form */}
            <div className="rounded-3xl border border-amber-300/30 bg-slate-950/85 p-7 shadow-2xl backdrop-blur-xl sm:p-9 lg:col-span-7">
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h2 className="font-display text-3xl text-white">Get In Touch</h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Direct inquiry form — validates input and preserves draft on errors.
                  </p>
                </div>
                {initialService && (
                  <span className="rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-1 font-mono-tech text-[10px] text-amber-200">
                    Pre-selected: {initialService}
                  </span>
                )}
              </div>

              <ContactForm initialService={initialService} />
            </div>
          </div>

          {/* Horizon Finale Banner */}
          <div className="mt-14 overflow-hidden rounded-3xl border border-amber-300/30 bg-slate-950/85 p-6 sm:p-8">
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl md:col-span-5">
                <Image
                  src={THOUSAND_SUNNY_ART}
                  alt="Thousand Sunny Sailing Toward the Horizon"
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-3 md:col-span-7">
                <div className="font-crest text-2xl font-bold tracking-[0.16em] text-amber-300 sm:text-3xl">
                  THE GRAND LINE NEVER ENDS.
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  Thank you for sailing through Dheeraj Kumar&apos;s portfolio voyage. Ready to chart
                  a new voyage from Dawn Island again?
                </p>
                <div className="pt-1">
                  <Link
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToDestination("dawn-island", "/");
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-amber-300"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Return to Dawn Island</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
