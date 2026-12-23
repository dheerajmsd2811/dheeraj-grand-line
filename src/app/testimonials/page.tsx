import type { Metadata } from "next";
import { SabaodyExperience } from "@/components/islands/SabaodyExperience";

export const metadata: Metadata = {
  title: "Testimonials — What Clients & Colleagues Say | Dheeraj Kumar",
  description:
    "Verified endorsements from leaders and designers at Buzzzcraft, Shopamarketing, and ABC Tech Solutions.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return <SabaodyExperience initialFocus="testimonials" />;
}
