import type { Metadata } from "next";
import { GoingMerryAbout } from "@/components/islands/GoingMerryAbout";

export const metadata: Metadata = {
  title: "About Dheeraj Kumar | Web Developer in Bangalore",
  description:
    "Dheeraj Kumar is a Bengaluru web developer and UI/UX designer (BSc UX Design & Development) with 5+ years of experience and 100+ live websites.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <GoingMerryAbout />;
}
