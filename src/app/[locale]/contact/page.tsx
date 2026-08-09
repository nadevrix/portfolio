import type { Metadata } from "next";
import { PortfolioApp } from "@/components/portfolio-app";
import type { Locale } from "@/data/projects";
import { isContactConfigured } from "@/db/inquiries";
import { getPageMetadata } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return getPageMetadata(locale as Locale, "contact");
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <PortfolioApp
      locale={locale as Locale}
      view="contact"
      contactEnabled={isContactConfigured()}
    />
  );
}
