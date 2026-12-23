import type { Metadata } from "next";
import { REGIONAL_PAGES } from "@/data/expertise";
import { ServiceDetailView } from "@/components/islands/ServiceDetailView";

const page = REGIONAL_PAGES.bangalore;

export const metadata: Metadata = {
  title: page.seoTitle,
  description: page.seoDescription,
  alternates: { canonical: `/${page.slug}` },
};

export default function FreelanceBangalorePage() {
  return (
    <ServiceDetailView
      eyebrow={page.eyebrow}
      locationBadge={page.locationBadge}
      h1={page.h1}
      lead={page.lead}
      serviceTitleForQuote="Web Development"
      overviewHeading={page.overviewHeading}
      overviewParagraphs={page.overviewParagraphs}
      includedItems={page.includedItems}
      process={page.process}
      faqs={page.faqs}
      featuredProjectSlugs={page.featuredProjectSlugs}
      relatedLinks={[
        { label: "Web Development", href: "/services/web-development" },
        { label: "Shopify Development", href: "/services/shopify-development" },
        { label: "CMS Development", href: "/services/cms-development" },
        { label: "All services", href: "/expertise" },
      ]}
    />
  );
}
