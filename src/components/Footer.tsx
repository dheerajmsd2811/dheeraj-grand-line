"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useVoyage } from "@/context/VoyageContext";

export function Footer() {
  const { navigateToDestination, navigateToRoute } = useVoyage();

  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#050e1a]/95 px-6 pb-24 pt-14 text-slate-300 lg:pb-14">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="font-crest text-base font-bold tracking-[0.16em] text-white">
            DHEERAJ KUMAR
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            Web Developer, Shopify Developer &amp; UI/UX Designer in Bengaluru (Bangalore), India.
            Serving clients across India, Australia, and the UAE.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-amber-400/60 hover:text-white"
              >
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm">
          <div className="col-span-2 mb-1 font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
            Navigation
          </div>
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("dawn-island", "/");
            }}
            className="text-slate-300 hover:text-white"
          >
            Home
          </Link>
          <Link
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("dawn-island", "/about");
            }}
            className="text-slate-300 hover:text-white"
          >
            About
          </Link>
          <Link
            href="/work"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("alabasta", "/work");
            }}
            className="text-slate-300 hover:text-white"
          >
            Work
          </Link>
          <Link
            href="/expertise"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("water-7", "/expertise");
            }}
            className="text-slate-300 hover:text-white"
          >
            Expertise
          </Link>
          <Link
            href="/experience"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("marine-hq", "/experience");
            }}
            className="text-slate-300 hover:text-white"
          >
            Experience
          </Link>
          <Link
            href="/testimonials"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("sabaody", "/testimonials");
            }}
            className="text-slate-300 hover:text-white"
          >
            Testimonials
          </Link>
          <Link
            href="/education"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("ohara", "/education");
            }}
            className="text-slate-300 hover:text-white"
          >
            Education
          </Link>
          <Link
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("library-of-ohara", "/blog");
            }}
            className="text-slate-300 hover:text-white"
          >
            Blog (Library of Ohara)
          </Link>
          <Link
            href="/faq"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("zou", "/faq");
            }}
            className="text-slate-300 hover:text-white"
          >
            FAQ
          </Link>
          <Link
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("loguetown", "/contact");
            }}
            className="text-slate-300 hover:text-white"
          >
            Contact
          </Link>
          <Link
            href="/freelance-web-developer-bangalore"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute("/freelance-web-developer-bangalore");
            }}
            className="col-span-2 text-slate-400 hover:text-white"
          >
            Web Developer Bangalore
          </Link>
          <Link
            href="/freelance-web-developer-india"
            onClick={(e) => {
              e.preventDefault();
              navigateToRoute("/freelance-web-developer-india");
            }}
            className="col-span-2 text-slate-400 hover:text-white"
          >
            Web Developer India
          </Link>
        </nav>

        <div className="space-y-3 text-sm">
          <div className="font-mono-tech text-[11px] uppercase tracking-widest text-amber-300">
            Contact
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex items-center gap-2 text-slate-200 hover:text-amber-300"
          >
            <Mail className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <span>{PROFILE.email}</span>
          </a>
          <a
            href={PROFILE.phoneHref}
            className="flex items-center gap-2 text-slate-200 hover:text-amber-300"
          >
            <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <span>{PROFILE.phone}</span>
          </a>
          <a
            href={PROFILE.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-200 hover:text-amber-300"
          >
            <MapPin className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400">
        <p>© 2026 Dheeraj Kumar · Bengaluru, India · The Grand Line Portfolio</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-slate-200 transition hover:border-amber-400 hover:text-white"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
