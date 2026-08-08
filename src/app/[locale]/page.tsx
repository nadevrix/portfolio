import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioApp } from "@/components/portfolio-app";
import type { Locale } from "@/data/projects";

type LocalePageProps = {
  params: Promise<{ locale: string }>;
};

const locales: Locale[] = ["es", "en"];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;

  if (locale === "es") {
    return {
      title: "Rodrigo Ricaldez Martínez — Desarrollador Full-stack Web3",
      description:
        "Portafolio-app de Rodrigo Ricaldez Martínez: contratos inteligentes, backend, datos, interfaces e infraestructura.",
      alternates: { languages: { es: "/es", en: "/en" } },
    };
  }

  return {
    title: "Rodrigo Ricaldez Martínez — Full-stack Web3 Developer",
    description:
      "Portfolio app of Rodrigo Ricaldez Martínez: smart contracts, backend systems, data, interfaces, and infrastructure.",
    alternates: { languages: { es: "/es", en: "/en" } },
  };
}

export default async function LocalePage({ params }: LocalePageProps) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  return <PortfolioApp locale={locale as Locale} />;
}
