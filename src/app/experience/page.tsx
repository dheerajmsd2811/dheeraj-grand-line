import type { Metadata } from "next";
import { SabaodyExperience } from "@/components/islands/SabaodyExperience";

export const metadata: Metadata = {
  title: "Experience — Web Development Career | Dheeraj Kumar",
  description:
    "Over 5 years of web development experience across Bova Technologies (KlipIt), Shopamarketing, Buzzzcraft, and Brandshark.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return <SabaodyExperience initialFocus="experience" />;
}
