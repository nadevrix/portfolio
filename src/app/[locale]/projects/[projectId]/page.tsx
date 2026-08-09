import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioApp } from "@/components/portfolio-app";
import { localize, projects as staticProjects, type Locale } from "@/data/projects";
import { getPortfolioProjects } from "@/db/content";
import { buildLocalizedMetadata, supportedLocales } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ locale: string; projectId: string }>;
};

export function generateStaticParams() {
  return supportedLocales.flatMap((locale) =>
    staticProjects.map((project) => ({ locale, projectId: project.id })),
  );
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { locale, projectId } = await params;
  const projectList = await getPortfolioProjects();
  const project = projectList.find((candidate) => candidate.id === projectId);

  if (!project) return {};

  const language = locale as Locale;
  return buildLocalizedMetadata(language, {
    title: `${project.name} — ${localize(project.kind, language)}`,
    description: localize(project.description, language),
    path: `/projects/${project.id}`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale, projectId } = await params;
  const projectList = await getPortfolioProjects();
  const project = projectList.find((candidate) => candidate.id === projectId);

  if (!project) notFound();

  return (
    <PortfolioApp
      locale={locale as Locale}
      view="project"
      projectId={projectId}
      projectList={projectList}
    />
  );
}
