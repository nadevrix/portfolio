import type { Metadata } from "next";
import type { Locale } from "@/data/projects";

export const SITE_URL = "https://nadevrix.vercel.app";
export const supportedLocales: Locale[] = ["es", "en"];

export type PageKey =
  | "overview"
  | "services"
  | "credits"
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
      title: "Rodrigo Ricaldez Martinez — Developer Full Stack Web3",
      description:
        "Rodrigo Ricaldez Martinez, Santa Cruz de la Sierra, Bolivia. Hago el producto completo, de la interfaz al contrato: servicios, productos con video y resultados comprobables.",
      path: "",
    },
    en: {
      title: "Rodrigo Ricaldez Martinez — Full Stack Web3 Developer",
      description:
        "Rodrigo Ricaldez Martinez, Santa Cruz de la Sierra, Bolivia. I build the whole product, from the interface to the contract: services, products with video, and results you can check.",
      path: "",
    },
  },
  services: {
    es: {
      title: "Servicios — Rodrigo Ricaldez Martinez",
      description:
        "Productos web completos, contratos y apps Web3 en Solana y Stellar, apps con React Native, páginas de lanzamiento y videos de demostración.",
      path: "/services",
    },
    en: {
      title: "Services — Rodrigo Ricaldez Martinez",
      description:
        "Complete web products, Web3 contracts and apps on Solana and Stellar, React Native apps, launch pages, and demo videos.",
      path: "/services",
    },
  },
  credits: {
    es: {
      title: "Créditos de las fotos — Rodrigo Ricaldez Martinez",
      description:
        "Autor, licencia y origen de cada foto usada en este sitio.",
      path: "/credits",
    },
    en: {
      title: "Photo credits — Rodrigo Ricaldez Martinez",
      description: "Author, license, and source of every photo on this site.",
      path: "/credits",
    },
  },
  projects: {
    es: {
      title: "Productos — Rodrigo Ricaldez Martinez",
      description:
        "Productos terminados, cada uno con su video y su enlace para probarlo, y el archivo de proyectos propios y en equipo.",
      path: "/projects",
    },
    en: {
      title: "Products — Rodrigo Ricaldez Martinez",
      description:
        "Finished products, each with its video and a link to try it, plus the archive of independent and team projects.",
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
      title: "Contacto — Rodrigo Ricaldez Martinez",
      description:
        "Canales públicos para contactar a Rodrigo Ricaldez Martinez y revisar su trabajo Full-stack Web3.",
      path: "/contact",
    },
    en: {
      title: "Contact — Rodrigo Ricaldez Martinez",
      description:
        "Public channels to reach Rodrigo Ricaldez Martinez and review his Full-stack Web3 work.",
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
  data: {
    title: string;
    description: string;
    path?: string;
    image?: { url: string; alt: string };
  },
): Metadata {
  const path = data.path ?? "";
  const canonical = localizedPath(locale, path);
  const image = data.image ?? {
    url: `/og/portada-${locale}.jpg`,
    alt:
      locale === "es"
        ? "Rodrigo Ricaldez Martinez — Developer Full Stack Web3"
        : "Rodrigo Ricaldez Martinez — Full Stack Web3 Developer",
  };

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
      siteName: "Nadevrix — Rodrigo Ricaldez Martinez",
      locale: locale === "es" ? "es_BO" : "en_US",
      alternateLocale: locale === "es" ? ["en_US"] : ["es_BO"],
      images: [{ ...image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.description,
      images: [image.url],
    },
  };
}

export function getPageMetadata(locale: Locale, page: PageKey) {
  return buildLocalizedMetadata(locale, pageMetadata[page][locale]);
}
