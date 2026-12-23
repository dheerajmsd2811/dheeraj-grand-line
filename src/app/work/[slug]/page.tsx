import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, getAdjacentProjects, getProjectBySlug } from "@/data/projects";
import { ProjectMissionDetail } from "@/components/islands/ProjectMissionDetail";

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} — ${project.category} Case Overview`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return <ProjectMissionDetail project={project} prev={prev} next={next} />;
}
