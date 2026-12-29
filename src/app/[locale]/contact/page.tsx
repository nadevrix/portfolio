import type { Metadata } from "next";
import { About, ContactPlate } from "@/components/site/home";
import { Photo } from "@/components/site/photo";
import { SiteShell } from "@/components/site/shell";
import { isContactConfigured } from "@/db/inquiries";
import { readLocale } from "@/lib/locale";
import { getPageMetadata } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

const copy = {
  es: {
    title: "Escríbeme",
    intro:
      "Cuéntame qué quieres construir. Si prefieres hablar ya, estoy en Telegram.",
  },
  en: {
    title: "Write to me",
    intro:
      "Tell me what you want to build. If you would rather talk now, I am on Telegram.",
  },
} as const;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  return getPageMetadata(await readLocale(params), "contact");
}

export default async function ContactPage({ params }: PageProps) {
  const locale = await readLocale(params);
  const t = copy[locale];

  return (
    <SiteShell
      locale={locale}
      path="/contact"
      active="contact"
      metres={416}
    >
      <header className="franja franja-llano">
        <Photo name="puente" sizes="100vw" eager />
        <div className="contenido">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
      </header>
      <div className="contenido contacto">
        <About locale={locale} />
        <ContactPlate locale={locale} enabled={await isContactConfigured()} />
      </div>
    </SiteShell>
  );
}
