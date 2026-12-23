import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "@/data/expertise";
import { ServiceDetailView } from "@/components/islands/ServiceDetailView";

export async function generateStaticParams() {
  return SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedLinks = [
    ...service.relatedSlugs
      .map((rs) => getServiceBySlug(rs))
      .filter((s): s is NonNullable<typeof s> => Boolean(s))
      .map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
    { label: "All services", href: "/expertise" },
  ];

  return (
    <ServiceDetailView
      eyebrow={`Services — ${service.title}`}
      locationBadge="Bengaluru · India · Australia · UAE"
      h1={service.h1}
      lead={service.lead}
      serviceTitleForQuote={service.title}
      overviewHeading={service.overviewHeading}
      overviewParagraphs={service.overviewParagraphs}
      includedItems={service.includedItems}
      process={service.process}
      faqs={service.faqs}
      featuredProjectSlugs={service.featuredProjectSlugs}
      relatedLinks={relatedLinks}
    />
  );
}
