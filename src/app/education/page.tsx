import type { Metadata } from "next";
import { OharaEducation } from "@/components/islands/OharaEducation";

export const metadata: Metadata = {
  title: "Education — BSc UX Design & Development | Dheeraj Kumar",
  description:
    "Academic background in Bachelor of Science (BSc UX Design & Development) and verified web engineering disciplines.",
  alternates: { canonical: "/education" },
};

export default function EducationPage() {
  return <OharaEducation />;
}
