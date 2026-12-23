import type { Metadata } from "next";
import { EniesLobbyArchive } from "@/components/islands/EniesLobbyArchive";

export const metadata: Metadata = {
  title: "Portfolio — 100+ Websites & Shopify Stores | Dheeraj Kumar",
  description:
    "Selected work from 100+ live websites: Shopify stores, agency and corporate sites, healthcare and real estate projects across India, Australia and the UAE.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioAliasPage() {
  return <EniesLobbyArchive />;
}
