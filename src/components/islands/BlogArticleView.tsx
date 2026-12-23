"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Copy, Share2 } from "lucide-react";
import { BLOG_POSTS, BlogPost } from "@/data/blogs";
import { useVoyage } from "@/context/VoyageContext";
import { Footer } from "@/components/Footer";

interface BlogArticleViewProps {
  post: BlogPost;
  prev: BlogPost | null;
  next: BlogPost | null;
}

export function BlogArticleView({ post, prev, next }: BlogArticleViewProps) {
  const { navigateToRoute, navigateToDestination, pushToast } = useVoyage();
  const [readProgress, setReadProgress] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeHeading, setActiveHeading] = useState<string>(post.sections[0]?.id ?? "");

  const related = BLOG_POSTS.filter(
    (p) =>
      p.slug !== post.slug &&
      (p.category === post.category || p.tags.some((t) => post.tags.includes(t)))
  ).slice(0, 2);

  useEffect(() => {
    const onScroll = () => {
      const article = document.getElementById("ohara-article-body");
      if (!article) return;
      const rect = article.getBoundingClientRect();
      const total = Math.max(1, article.offsetHeight - window.innerHeight * 0.5);
      const passed = Math.min(total, Math.max(0, -rect.top + window.innerHeight * 0.2));
      setReadProgress(Math.round((passed / total) * 100));

      for (const sec of post.sections) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 160) {
          setActiveHeading(sec.id);
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [post.sections]);

  const copyCode = async (key: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedKey(key);
      pushToast({
        title: "Code Copied",
        description: "Snippet copied to clipboard.",
        tone: "success",
      });
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      pushToast({
        title: "Copy Unavailable",
        description: "Please select and copy the code snippet manually.",
        tone: "info",
      });
    }
  };

  const shareArticle = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: post.title, text: post.subtitle, url: shareUrl });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      pushToast({
        title: "Article Link Copied",
        description: "Share link copied to clipboard.",
        tone: "success",
      });
    } catch {
      // Ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#15120d] text-amber-50">
      {/* Reading Progress Indicator */}
      <div
        role="progressbar"
        aria-valuenow={readProgress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Article reading progress"
        className="fixed inset-x-0 top-[57px] z-[68] h-1 bg-white/10"
      >
        <div
          className="h-full bg-gradient-to-r from-amber-400 via-yellow-300 to-sky-400 transition-[width] duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <article className="mx-auto max-w-6xl px-6 pb-20 pt-28">
        {/* Top Breadcrumbs + Share */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              navigateToDestination("library-of-ohara", "/blog");
            }}
            className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-200 hover:border-amber-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Library of Ohara</span>
          </Link>

          <button
            type="button"
            onClick={shareArticle}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-slate-200 hover:border-amber-300 hover:text-white"
          >
            <Share2 className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <span>Share Article</span>
          </button>
        </div>

        {/* Article Header */}
        <header className="mt-8 rounded-3xl border border-amber-300/25 bg-[#1b150e]/90 p-7 shadow-2xl sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-xs text-amber-300">
            <span className="rounded-full bg-amber-400/15 px-3 py-1">{post.category}</span>
            <span>·</span>
            <span>{post.publishedAt}</span>
            <span>·</span>
            <span>{post.readingTime}</span>
            {post.isDraftSample && (
              <span className="rounded border border-amber-300/35 px-2.5 py-0.5 text-[10px] text-amber-200">
                Draft / Sample Manuscript
              </span>
            )}
          </div>

          <h1 className="mt-4 font-display text-4xl leading-[1.08] text-white sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-amber-100/85 sm:text-lg">
            {post.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-amber-300/15 pt-5">
            <div>
              <div className="text-sm font-semibold text-white">{post.author.name}</div>
              <div className="text-xs text-amber-200/75">
                {post.author.role} · {post.author.location}
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono-tech text-[11px] text-amber-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* Cover Illustration */}
        <div className="relative mt-8 aspect-[21/9] w-full overflow-hidden rounded-3xl border border-amber-300/25">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#15120d]/70 via-transparent to-transparent" />
        </div>

        {/* Body + Sticky Table of Contents */}
        <div id="ohara-article-body" className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-amber-300/20 bg-[#1b150e]/90 p-6">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-amber-300">
                Table of Contents
              </div>
              <nav aria-label="Article table of contents" className="mt-4 space-y-2">
                {post.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className={`block rounded-xl px-3 py-2 text-xs leading-snug transition ${
                      activeHeading === sec.id
                        ? "bg-amber-400/20 font-semibold text-amber-200"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {sec.heading}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="space-y-10 lg:col-span-8">
            {post.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-3xl text-white sm:text-4xl">{sec.heading}</h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-amber-50/90">
                    {p}
                  </p>
                ))}

                {sec.callout && (
                  <div className="rounded-2xl border border-amber-400/40 bg-amber-500/10 p-5">
                    <div className="font-mono-tech text-xs uppercase tracking-wider text-amber-300">
                      {sec.callout.title}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-amber-100">
                      {sec.callout.text}
                    </p>
                  </div>
                )}

                {sec.codeBlock && (
                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0b0e14] shadow-xl">
                    <div className="flex items-center justify-between border-b border-white/10 bg-slate-950 px-4 py-2.5">
                      <span className="font-mono-tech text-xs text-amber-300">
                        {sec.codeBlock.filename}{" "}
                        <span className="text-slate-500">({sec.codeBlock.language})</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => copyCode(sec.id, sec.codeBlock!.code)}
                        aria-label={`Copy ${sec.codeBlock.filename} code`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono-tech text-[11px] text-slate-200 hover:border-amber-300 hover:text-white"
                      >
                        {copiedKey === sec.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-300" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono-tech text-xs leading-relaxed text-sky-100 sm:text-sm">
                      <code>{sec.codeBlock.code}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>

        {/* Previous / Next Article Navigation */}
        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-amber-300/20 pt-8 sm:grid-cols-2">
          {prev ? (
            <Link
              href={`/blog/${prev.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute(`/blog/${prev.slug}`);
              }}
              className="group rounded-2xl border border-white/15 bg-[#1b150e] p-5 hover:border-amber-300/60"
            >
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-amber-300">
                ← Previous Manuscript
              </div>
              <div className="mt-1 font-display text-2xl text-white group-hover:text-amber-200">
                {prev.title}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link
              href={`/blog/${next.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigateToRoute(`/blog/${next.slug}`);
              }}
              className="group rounded-2xl border border-white/15 bg-[#1b150e] p-5 text-right hover:border-amber-300/60"
            >
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-amber-300">
                Next Manuscript →
              </div>
              <div className="mt-1 font-display text-2xl text-white group-hover:text-amber-200">
                {next.title}
              </div>
            </Link>
          )}
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="font-display text-3xl text-white">Related Archive Scrolls</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToRoute(`/blog/${r.slug}`);
                  }}
                  className="group rounded-2xl border border-amber-300/20 bg-[#1b150e]/85 p-5 hover:border-amber-300/60"
                >
                  <div className="font-mono-tech text-[10px] text-amber-300">
                    {r.category} · {r.readingTime}
                  </div>
                  <div className="mt-1 font-display text-2xl text-white group-hover:text-amber-200">
                    {r.title}
                  </div>
                  <p className="mt-2 text-xs text-slate-300">{r.excerpt}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-amber-300">
                    Read Manuscript <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <Footer />
    </div>
  );
}
