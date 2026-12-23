import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getAdjacentBlogPosts, getBlogPostBySlug } from "@/data/blogs";
import { BlogArticleView } from "@/components/islands/BlogArticleView";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://dheeraj-the-developer.vercel.app").replace(
  /\/+$/,
  ""
);

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: `${post.title} | Library of Ohara`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      tags: post.tags,
      images: [{ url: post.coverImage, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function BlogSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const { prev, next } = getAdjacentBlogPosts(slug);

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    inLanguage: "en-IN",
    url: `${SITE_URL}/blog/${post.slug}`,
    image: `${SITE_URL}${post.coverImage}`,
    author: {
      "@type": "Person",
      name: post.author.name,
    },
    keywords: post.tags.join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <BlogArticleView post={post} prev={prev} next={next} />
    </>
  );
}
