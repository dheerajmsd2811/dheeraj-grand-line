"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Rss, Search, Tag } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS, getAllBlogTags } from "@/data/blogs";
import { useVoyage } from "@/context/VoyageContext";
import { Footer } from "@/components/Footer";

const PAGE_SIZE = 4;

export function LibraryOfOharaBlog() {
  const { navigateToRoute, navigateToDestination, playSfx } = useVoyage();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const allTags = useMemo(() => getAllBlogTags(), []);
  const featuredPost = useMemo(
    () => BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0],
    []
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      if (selectedCategory !== "All" && post.category !== selectedCategory) return false;
      if (selectedTag !== "All" && !post.tags.includes(selectedTag)) return false;
      if (!q) return true;
      const haystack = [
        post.title,
        post.subtitle,
        post.excerpt,
        post.category,
        post.tags.join(" "),
        post.sections.map((s) => `${s.heading} ${s.paragraphs.join(" ")}`).join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, selectedTag, searchQuery]);

  const paginatedPosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  return (
    <div className="min-h-screen bg-[#15120d] text-amber-50">
      {/* Library of Ohara Hero */}
      <section className="relative overflow-hidden border-b border-amber-400/25 pb-16 pt-24">
        <Image
          src="/images/islands/ohara.jpg"
          alt="The Library of Ohara Archive"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="bg-parchment-lines absolute inset-0 bg-gradient-to-b from-[#110e09]/92 via-[#1c160e]/82 to-[#15120d]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full border border-amber-400/45 bg-amber-400/15 px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-amber-300">
              07 · Library of Ohara · Technical Journal
            </span>
            <a
              href="/rss.xml"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/10 px-3.5 py-1 font-mono-tech text-[11px] text-amber-200 hover:bg-amber-400/20"
            >
              <Rss className="h-3.5 w-3.5" aria-hidden="true" />
              <span>RSS Feed</span>
            </a>
          </div>

          <h1 className="mt-6 font-crest text-4xl font-bold tracking-[0.08em] text-white sm:text-6xl">
            THE LIBRARY OF OHARA
          </h1>
          <p className="mt-4 max-w-3xl font-display text-2xl leading-relaxed text-amber-100/90 sm:text-3xl">
            Knowledge is the greatest treasure. Explore my discoveries, experiments, ideas, and
            lessons from the world of web development.
          </p>

          {/* Transparent Editorial Notice */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-amber-300/25 bg-slate-950/70 px-4 py-2 text-xs text-amber-200/85">
            <BookOpen className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <span>
              Sample technical manuscripts grounded in Dheeraj&apos;s verified web stack — marked as
              draft/demo entries ready for personal publication.
            </span>
          </div>

          {/* Featured Manuscript */}
          <article className="mt-10 overflow-hidden rounded-3xl border border-amber-300/35 bg-[#1b150e]/90 shadow-2xl backdrop-blur-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-[240px] lg:col-span-5">
                <Image
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1b150e] via-transparent to-transparent lg:bg-gradient-to-r" />
                <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-slate-950">
                  Featured Manuscript
                </span>
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-xs text-amber-300">
                    <span>{featuredPost.category}</span>
                    <span>·</span>
                    <span>{featuredPost.publishedAt}</span>
                    <span>·</span>
                    <span>{featuredPost.readingTime}</span>
                    {featuredPost.isDraftSample && (
                      <span className="rounded border border-amber-300/30 bg-amber-400/10 px-2 py-0.5 text-[10px] text-amber-200">
                        Draft / Sample
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">
                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToRoute(`/blog/${featuredPost.slug}`);
                      }}
                      className="hover:text-amber-300"
                    >
                      {featuredPost.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-amber-100/85">
                    {featuredPost.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-amber-300/15 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {featuredPost.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-amber-300/20 bg-amber-400/10 px-2.5 py-1 font-mono-tech text-[10px] text-amber-200"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToRoute(`/blog/${featuredPost.slug}`);
                    }}
                    data-cursor="explore"
                    className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2 text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-amber-300"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Archive Search, Categories & Tag Filters */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="space-y-5 rounded-3xl border border-amber-300/20 bg-[#1a150e]/90 p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-300/70"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search manuscripts, code topics, or tags..."
                aria-label="Search Library of Ohara articles"
                className="w-full rounded-full border border-amber-300/25 bg-slate-950/85 py-2.5 pl-10 pr-4 text-sm text-white placeholder-amber-100/40 focus:border-amber-300 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 font-mono-tech text-xs text-amber-200/80">
              <span>
                Showing {paginatedPosts.length} of {filteredPosts.length} manuscripts
              </span>
              {(selectedCategory !== "All" || selectedTag !== "All" || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSelectedTag("All");
                    setSearchQuery("");
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="rounded-full border border-amber-300/30 px-2.5 py-1 text-[11px] text-amber-300 hover:bg-amber-400/15"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* 9 Category Navigation Pills */}
          <div role="tablist" aria-label="Blog categories" className="flex flex-wrap gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "All"}
              onClick={() => {
                setSelectedCategory("All");
                setVisibleCount(PAGE_SIZE);
                playSfx("select");
              }}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCategory === "All"
                  ? "border-amber-300 bg-amber-400 text-slate-950"
                  : "border-white/15 bg-white/5 text-amber-100 hover:border-amber-300/45"
              }`}
            >
              All Topics
            </button>
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setVisibleCount(PAGE_SIZE);
                    playSfx("select");
                  }}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-amber-300 bg-amber-400 text-slate-950"
                      : "border-white/15 bg-white/5 text-amber-100 hover:border-amber-300/45"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Featured Tags Filter */}
          <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
            <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-widest text-amber-300">
              <Tag className="h-3 w-3" aria-hidden="true" />
              <span>Tags:</span>
            </span>
            <button
              type="button"
              onClick={() => setSelectedTag("All")}
              className={`rounded-md px-2 py-0.5 font-mono-tech text-[11px] ${
                selectedTag === "All"
                  ? "bg-amber-400/25 text-amber-200"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(selectedTag === tag ? "All" : tag)}
                className={`rounded-md px-2 py-0.5 font-mono-tech text-[11px] transition ${
                  selectedTag === tag
                    ? "bg-amber-400 text-slate-950 font-bold"
                    : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        {paginatedPosts.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-amber-300/20 bg-slate-950/75 p-12 text-center">
            <p className="font-display text-3xl text-white">
              No manuscripts matched your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedTag("All");
                setSearchQuery("");
              }}
              className="mt-4 rounded-full bg-amber-400 px-5 py-2 text-xs font-bold text-slate-950"
            >
              Browse Entire Library
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
            {paginatedPosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-amber-300/20 bg-[#1b150e]/90 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-amber-300/60"
              >
                <div>
                  <Link
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToRoute(`/blog/${post.slug}`);
                    }}
                    className="relative block aspect-[16/9] overflow-hidden"
                  >
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1b150e] via-transparent to-transparent" />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-full bg-slate-950/85 px-3 py-1 font-mono-tech text-[10px] text-amber-300">
                        {post.category}
                      </span>
                      {post.isDraftSample && (
                        <span className="rounded-full border border-amber-300/35 bg-slate-950/85 px-2.5 py-1 font-mono-tech text-[10px] text-amber-200">
                          Draft Sample
                        </span>
                      )}
                    </div>
                  </Link>

                  <div className="p-6">
                    <div className="font-mono-tech text-xs text-amber-200/75">
                      {post.publishedAt} · {post.readingTime}
                    </div>
                    <h2 className="mt-2 font-display text-3xl text-white group-hover:text-amber-200">
                      <Link
                        href={`/blog/${post.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToRoute(`/blog/${post.slug}`);
                        }}
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-amber-100/80">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {post.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono-tech text-[10px] text-slate-300"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-amber-300/15 px-6 py-4">
                  <span className="text-xs text-slate-400">By {post.author.name}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToRoute(`/blog/${post.slug}`);
                    }}
                    data-cursor="explore"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 hover:text-white"
                  >
                    <span>Read Article</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination / Load More */}
        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="rounded-full border border-amber-300/45 bg-amber-400/15 px-7 py-3 text-xs font-bold uppercase tracking-wider text-amber-200 hover:bg-amber-400 hover:text-slate-950"
            >
              Load More Manuscripts ({filteredPosts.length - visibleCount} remaining)
            </button>
          </div>
        )}

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-amber-300/25 bg-slate-950/80 p-7">
          <div>
            <h2 className="font-display text-3xl text-white">Continue the Grand Line Voyage</h2>
            <p className="mt-1 text-sm text-amber-100/80">
              Explore common project questions at Zou or reach out directly at Loguetown.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/faq"
              onClick={(e) => {
                e.preventDefault();
                navigateToDestination("zou", "/faq");
              }}
              className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
            >
              Next: Zou (FAQ) →
            </Link>
            <Link
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateToDestination("loguetown", "/contact");
              }}
              className="rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-300"
            >
              Loguetown (Contact) ↗
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
