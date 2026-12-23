import type { Metadata } from "next";
import { WholeCakeFAQ } from "@/components/islands/WholeCakeFAQ";

export const metadata: Metadata = {
  title: "FAQ — Hiring a Web Developer | Dheeraj Kumar",
  description:
    "Frequently asked questions about freelance web development, Shopify stores, WordPress builds, timelines, and website maintenance.",
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  return <WholeCakeFAQ />;
}
