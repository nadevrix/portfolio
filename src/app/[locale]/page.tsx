import { PortfolioApp } from "@/components/portfolio-app";
import type { Locale } from "@/data/projects";

type LocalePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function LocalePage({ params }: LocalePageProps) {
  const { locale } = await params;

  return <PortfolioApp locale={locale as Locale} view="overview" />;
}
