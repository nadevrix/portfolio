import type { Metadata } from "next";
import { PortfolioApp } from "@/components/portfolio-app";
import type { Locale } from "@/data/projects";
import { getPageMetadata } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale as Locale, "projects");
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return <PortfolioApp locale={locale as Locale} view="projects" />;
}
