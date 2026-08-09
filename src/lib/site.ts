import type { Metadata } from "next";
import type { Locale } from "@/data/projects";

export const SITE_URL = "https://nadevrix.dpdns.org";
export const supportedLocales: Locale[] = ["es", "en"];

export type PageKey =
  | "overview"
  | "projects"
  | "arcade"
  | "registry"
  | "contact";

const pageMetadata: Record<
  PageKey,
  Record<Locale, { title: string; description: string; path: string }>
> = {
  overview: {
    es: {
      title: "Rodrigo Ricaldez Martínez — Desarrollador Full-stack Web3",
      description:
        "Portafolio de Rodrigo Ricaldez Martínez: productos full-stack, contratos inteligentes, backend, datos e infraestructura Web3.",
      path: "",
    },
    en: {
      title: "Rodrigo Ricaldez Martínez — Full-stack Web3 Developer",
      description:
        "Portfolio of Rodrigo Ricaldez Martínez: full-stack products, smart contracts, backend systems, data, and Web3 infrastructure.",
      path: "",
    },
  },
  projects: {
    es: {
      title: "Proyectos — Rodrigo Ricaldez Martínez",
      description:
        "Casos de estudio individuales y en equipo, con rol, arquitectura, estado y evidencia pública.",
      path: "/projects",
    },
    en: {
      title: "Projects — Rodrigo Ricaldez Martínez",
      description:
        "Independent and team case studies with role, architecture, current status, and public evidence.",
      path: "/projects",
    },
  },
  arcade: {
    es: {
      title: "Compute Arcade — Laboratorio Rust y Arbitrum Stylus",
      description:
        "Laboratorio abierto de juegos deterministas con Rust, WebAssembly y verificación selectiva en Arbitrum Stylus.",
      path: "/arcade",
    },
    en: {
      title: "Compute Arcade — Rust and Arbitrum Stylus Lab",
      description:
        "An open laboratory for deterministic games using Rust, WebAssembly, and selective verification with Arbitrum Stylus.",
      path: "/arcade",
    },
  },
  registry: {
    es: {
      title: "Arquitectura — Portafolio Full-stack Web3",
      description:
        "Arquitectura progresiva del portafolio: Next.js, PostgreSQL y evidencia on-chain sin imponer una wallet al visitante.",
      path: "/registry",
    },
    en: {
      title: "Architecture — Full-stack Web3 Portfolio",
      description:
        "Progressive portfolio architecture: Next.js, PostgreSQL, and on-chain evidence without requiring visitors to use a wallet.",
      path: "/registry",
    },
  },
  contact: {
    es: {
      title: "Contacto — Rodrigo Ricaldez Martínez",
      description:
        "Canales públicos para contactar a Rodrigo Ricaldez Martínez y revisar su trabajo Full-stack Web3.",
      path: "/contact",
    },
    en: {
      title: "Contact — Rodrigo Ricaldez Martínez",
      description:
        "Public channels to reach Rodrigo Ricaldez Martínez and review his Full-stack Web3 work.",
      path: "/contact",
    },
  },
};

export function localizedPath(locale: Locale, path = "") {
  return `/${locale}${path}`;
}

export function localizedAlternates(path = "") {
  return {
    es: localizedPath("es", path),
    en: localizedPath("en", path),
    "x-default": localizedPath("es", path),
  };
}

export function buildLocalizedMetadata(
  locale: Locale,
  data: { title: string; description: string; path?: string },
): Metadata {
  const path = data.path ?? "";
  const canonical = localizedPath(locale, path);

  return {
    title: { absolute: data.title },
    description: data.description,
    alternates: {
      canonical,
      languages: localizedAlternates(path),
    },
    openGraph: {
      type: "website",
      url: canonical,
      title: data.title,
      description: data.description,
      siteName: "Nadevrix — Rodrigo Ricaldez Martínez",
      locale: locale === "es" ? "es_BO" : "en_US",
      alternateLocale: locale === "es" ? ["en_US"] : ["es_BO"],
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Rodrigo Ricaldez Martínez — Full-stack Web3",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.description,
      images: ["/opengraph-image"],
    },
  };
}

export function getPageMetadata(locale: Locale, page: PageKey) {
  return buildLocalizedMetadata(locale, pageMetadata[page][locale]);
}
