import type { Metadata } from "next";
import { Water7Expertise } from "@/components/islands/Water7Expertise";

export const metadata: Metadata = {
  title: "Web Design & Development Services in Bangalore | Dheeraj Kumar",
  description:
    "Custom web development, Shopify stores, UI/UX design, responsive design, CMS development and website management from Bengaluru-based Dheeraj Kumar.",
  alternates: { canonical: "/expertise" },
};

export default function ExpertisePage() {
  return <Water7Expertise />;
}
