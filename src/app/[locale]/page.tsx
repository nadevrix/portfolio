import { PortfolioApp } from "@/components/portfolio-app";
import type { Locale } from "@/data/projects";
import { getPortfolioContent } from "@/db/content";

type LocalePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function LocalePage({ params }: LocalePageProps) {
  const { locale } = await params;
  const content = await getPortfolioContent();

  return (
    <PortfolioApp
      locale={locale as Locale}
      view="overview"
      projectList={content.projects}
      contentSource={content.source}
    />
  );
}
