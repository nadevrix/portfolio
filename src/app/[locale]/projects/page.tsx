import { PortfolioApp } from "@/components/portfolio-app";
import type { Locale } from "@/data/projects";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return <PortfolioApp locale={locale as Locale} view="projects" />;
}
