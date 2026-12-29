import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { Locale } from "@/data/projects";
import { Menu, type MenuItem } from "./menu";
import { Movement } from "./movement";

export type ActiveSection = "services" | "projects" | "contact" | null;

const copy = {
  es: {
    skip: "Ir al contenido",
    nav: "Principal",
    open: "Menú",
    close: "Cerrar",
    language: "Idioma",
    other: "English",
    home: "Rodrigo Ricaldez Martinez, inicio",
    services: "Servicios",
    projects: "Trabajo",
    results: "Resultados",
    about: "Sobre mí",
    contact: "Contacto",
    role: "Developer Full Stack Web3",
    place: "Santa Cruz de la Sierra, Bolivia",
    more: "Más del sitio",
    channels: "Dónde encontrarme",
    arcade: "Juegos",
    registry: "Cómo está hecho este sitio",
    credits: "Créditos de las fotos",
  },
  en: {
    skip: "Skip to content",
    nav: "Main",
    open: "Menu",
    close: "Close",
    language: "Language",
    other: "Español",
    home: "Rodrigo Ricaldez Martinez, home",
    services: "Services",
    projects: "Work",
    results: "Results",
    about: "About",
    contact: "Contact",
    role: "Full Stack Web3 Developer",
    place: "Santa Cruz de la Sierra, Bolivia",
    more: "More on this site",
    channels: "Where to find me",
    arcade: "Games",
    registry: "How this site is built",
    credits: "Photo credits",
  },
} as const;

export const channels = [
  { label: "Telegram", href: "https://t.me/nadevrix" },
  { label: "LinkedIn", href: "https://linkedin.com/in/nadevrix" },
  { label: "GitHub", href: "https://github.com/nadevrix" },
  { label: "X", href: "https://x.com/nadevrix" },
] as const;

/**
 * Cabecera y pie de toda la cara pública. `path` es la ruta sin idioma: con
 * ella se arma el enlace a la misma página en el otro idioma.
 */
export function SiteShell({
  locale,
  path,
  active = null,
  children,
}: {
  locale: Locale;
  path: string;
  active?: ActiveSection;
  children: React.ReactNode;
}) {
  const t = copy[locale];
  const other = locale === "es" ? "en" : "es";
  // Cada página pertenece a un bioma: de ahí salen sus materiales (biomas.css).
  const biome = path.startsWith("/services")
    ? "desierto"
    : path.startsWith("/projects")
      ? "selva"
      : path.startsWith("/proof")
        ? "roca"
        : path.startsWith("/contact")
          ? "mar"
          : "hielo";
  const items: MenuItem[] = [
    { href: `/${locale}#resultados`, label: t.results, current: false },
    {
      href: `/${locale}#trabajo`,
      label: t.projects,
      current: active === "projects",
    },
    {
      href: `/${locale}#servicios`,
      label: t.services,
      current: active === "services",
    },
    { href: `/${locale}#sobre-mi`, label: t.about, current: false },
    {
      href: `/${locale}#contacto`,
      label: t.contact,
      current: active === "contact",
    },
  ];

  return (
    <ViewTransition enter="viaje" exit="viaje" default="none">
      <div className="sitio" data-bioma={biome}>
        <Movement />
        <a className="saltar" href="#contenido">
          {t.skip}
        </a>

        <header className="cabecera">
          <Link className="cabecera-marca" href={`/${locale}`} aria-label={t.home}>
            <Image src="/logo-nadevrix.svg" alt="" width={48} height={48} unoptimized />
            <span>nadevrix</span>
          </Link>

          <nav className="cabecera-enlaces" aria-label={t.nav}>
            {items.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                aria-current={item.current ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            className="cabecera-idioma"
            href={`/${other}${path}`}
            hrefLang={other}
            lang={other}
          >
            {t.other}
          </Link>

          <Menu
            items={items}
            openLabel={t.open}
            closeLabel={t.close}
            navLabel={t.nav}
          />
        </header>

        <main id="contenido">{children}</main>

        <footer className="pie">
          <div className="pie-marca">
            <Image src="/logo-nadevrix.svg" alt="" width={96} height={96} unoptimized />
            <p>
              <strong>Rodrigo Ricaldez Martinez</strong>
              <span>{t.role}</span>
              <span>{t.place}</span>
            </p>
          </div>

          <nav aria-label={t.channels}>
            <h2>{t.channels}</h2>
            {channels.map((channel) => (
              <a
                href={channel.href}
                key={channel.href}
                target="_blank"
                rel="noreferrer"
              >
                {channel.label}
              </a>
            ))}
          </nav>

          <nav aria-label={t.more}>
            <h2>{t.more}</h2>
            <Link href={`/${locale}/arcade`}>{t.arcade}</Link>
            <Link href={`/${locale}/registry`}>{t.registry}</Link>
            <Link href={`/${locale}/credits`}>{t.credits}</Link>
          </nav>
        </footer>
      </div>
    </ViewTransition>
  );
}
