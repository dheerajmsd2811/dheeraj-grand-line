import type { Metadata } from "next";
import { LaughTaleContact } from "@/components/islands/LaughTaleContact";

export const metadata: Metadata = {
  title: "Hire a Web Developer in Bangalore | Contact Dheeraj Kumar",
  description:
    "Start your website or Shopify project. Contact Dheeraj Kumar, a freelance web developer and UI/UX designer in Bengaluru, India, by email, phone or form.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  return <LaughTaleContact initialService={service ?? ""} />;
}
