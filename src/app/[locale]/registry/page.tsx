import type { Metadata } from "next";
import { SiteShell } from "@/components/site/shell";
import { getPortfolioContent } from "@/db/content";
import { readLocale } from "@/lib/locale";
import { getPageMetadata } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

const copy = {
  es: {
    title: "Cómo está hecho",
    intro:
      "Este sitio se lee sin wallet y sin blockchain. La base de datos guarda el archivo de proyectos, los mensajes del formulario y los puntajes de los juegos.",
    code: "Código en GitHub",
    online: "En línea",
    connected: "Conectada",
    fallback: "Con la copia de respaldo",
    planned: "Todavía no desplegada",
    layers: [
      ["La página", "Next.js en Cloudflare, en español y en inglés."],
      ["Los datos", "Cloudflare D1 con Drizzle: proyectos, mensajes y puntajes."],
      [
        "La prueba en la red",
        "Arbitrum Stylus en red de prueba, solo para los puntajes de HashRush que alguien elija publicar.",
      ],
    ],
  },
  en: {
    title: "How it is built",
    intro:
      "You can read this site with no wallet and no blockchain. The database keeps the project archive, the form messages and the game scores.",
    code: "Code on GitHub",
    online: "Online",
    connected: "Connected",
    fallback: "Running on the backup copy",
    planned: "Not deployed yet",
    layers: [
      ["The page", "Next.js on Cloudflare, in Spanish and English."],
      ["The data", "Cloudflare D1 with Drizzle: projects, messages and scores."],
      [
        "The on-chain proof",
        "Arbitrum Stylus on a test network, only for the HashRush scores someone chooses to publish.",
      ],
    ],
  },
} as const;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  return getPageMetadata(await readLocale(params), "registry");
}

export default async function RegistryPage({ params }: PageProps) {
  const locale = await readLocale(params);
  const t = copy[locale];
  const { source } = await getPortfolioContent();
  const states = [
    t.online,
    source === "database" ? t.connected : t.fallback,
    t.planned,
  ];

  return (
    <SiteShell locale={locale} path="/registry" metres={416}>
      <div className="contenido lisa">
        <h1>{t.title}</h1>
        <p className="entrada">{t.intro}</p>
        <ul className="capas">
          {t.layers.map(([name, text], index) => (
            <li key={name}>
              <strong>{name}</strong>
              <span>{text}</span>
              <span className="nota">{states[index]}</span>
            </li>
          ))}
        </ul>
        <p>
          <a
            className="enlace"
            href="https://github.com/nadevrix/portfolio"
            target="_blank"
            rel="noreferrer"
          >
            {t.code}
          </a>
        </p>
      </div>
    </SiteShell>
  );
}
