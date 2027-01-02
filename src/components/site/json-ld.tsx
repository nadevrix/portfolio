import type { Locale } from "@/data/projects";
import type { Product } from "@/data/showcase";
import { localizedPath, SITE_URL } from "@/lib/site";
import { channels } from "./shell";

/**
 * Datos para buscadores: quién es Rodrigo y qué es cada producto. Dicen lo
 * mismo que se lee en la página, nada más.
 */
const PERSON_ID = `${SITE_URL}/#rodrigo`;

const role = {
  es: "Developer Full Stack Web3",
  en: "Full Stack Web3 Developer",
} as const;

function person(locale: Locale) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Rodrigo Ricaldez Martinez",
    alternateName: ["nadevrix", "Rodrigo Ricaldez"],
    url: `${SITE_URL}${localizedPath(locale)}`,
    image: `${SITE_URL}/bio/rodrigo-foto.webp`,
    jobTitle: role[locale],
    homeLocation: { "@type": "Place", name: "Santa Cruz de la Sierra, Bolivia" },
    sameAs: channels.map(({ href }) => href),
  };
}

function Script({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}

export function PersonData({ locale }: { locale: Locale }) {
  return (
    <Script
      data={{
        "@type": "ProfilePage",
        url: `${SITE_URL}${localizedPath(locale)}`,
        inLanguage: locale,
        mainEntity: person(locale),
      }}
    />
  );
}

export function ProductData({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  return (
    <Script
      data={{
        "@type": "SoftwareApplication",
        name: product.name,
        description: product.line[locale],
        url: `${SITE_URL}${localizedPath(locale, `/projects/${product.id}`)}`,
        image: `${SITE_URL}/productos/${product.poster.name}.webp`,
        inLanguage: locale,
        author: person(locale),
        sameAs: [
          ...(product.tryIt ? [product.tryIt.href] : []),
          product.repo,
          `https://youtu.be/${product.video.id}`,
        ],
      }}
    />
  );
}
