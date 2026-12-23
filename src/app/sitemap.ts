import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { SERVICES } from "@/data/expertise";
import { BLOG_POSTS } from "@/data/blogs";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://dheeraj-the-developer.vercel.app").replace(
  /\/+$/,
  ""
);

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/expertise",
    "/services",
    "/work",
    "/portfolio",
    "/experience",
    "/testimonials",
    "/education",
    "/blog",
    "/faq",
    "/contact",
    "/freelance-web-developer-bangalore",
    "/freelance-web-developer-india",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route || "/"}`,
    lastModified: new Date("2026-12-15"),
    changeFrequency: route === "" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  for (const svc of SERVICES) {
    entries.push({
      url: `${SITE_URL}/services/${svc.slug}`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  for (const proj of PROJECTS) {
    entries.push({
      url: `${SITE_URL}/work/${proj.slug}`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  for (const post of BLOG_POSTS) {
    entries.push({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  return entries;
}
