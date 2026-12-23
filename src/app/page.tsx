import type { Metadata } from "next";
import { GrandLineVoyage } from "@/components/GrandLineVoyage";

export const metadata: Metadata = {
  title: "Web Developer in Bangalore | Shopify & UI/UX | Dheeraj Kumar",
  description:
    "Freelance web developer in Bangalore for custom websites, Shopify stores, WordPress and UI/UX design. 5+ years of experience and 100+ live websites.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <GrandLineVoyage />;
}
