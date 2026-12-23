import type { Metadata } from "next";
import { LibraryOfOharaBlog } from "@/components/islands/LibraryOfOharaBlog";

export const metadata: Metadata = {
  title: "The Library of Ohara — Web Development Blog | Dheeraj Kumar",
  description:
    "Explore technical manuscripts, tutorials, and web engineering guides covering WordPress, Shopify, Frontend Development, UI/UX, Performance, and SEO.",
  alternates: { canonical: "/blog" },
};

export default function BlogLandingPage() {
  return <LibraryOfOharaBlog />;
}
