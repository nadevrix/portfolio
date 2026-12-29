import type { Metadata } from "next";
import Image from "next/image";
import { SiteShell } from "@/components/site/shell";
import { arcadeModes, localize } from "@/data/projects";
import { readLocale } from "@/lib/locale";
import { getPageMetadata } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

const copy = {
  es: {
    title: "Compute Arcade",
    intro:
      "Cinco juegos públicos con el mismo motor en Rust y WebAssembly. Cada simulación y cada puntaje aceptado se validan fuera de JavaScript.",
    status:
      "Los juegos y la tabla de puntajes verificados están en línea. El contrato en Arbitrum Stylus pasó la validación previa; falta su dirección pública en la red de prueba.",
    play: "Jugar",
    computes: "Qué calcula",
    code: "Código en GitHub",
  },
  en: {
    title: "Compute Arcade",
    intro:
      "Five public games with the same Rust and WebAssembly engine. Every simulation and every accepted score is validated outside JavaScript.",
    status:
      "The games and the verified leaderboard are online. The Arbitrum Stylus contract passed the pre-deployment check; its public testnet address is still missing.",
    play: "Play",
    computes: "What it computes",
    code: "Code on GitHub",
  },
} as const;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  return getPageMetadata(await readLocale(params), "arcade");
}

export default async function ArcadePage({ params }: PageProps) {
  const locale = await readLocale(params);
  const t = copy[locale];

  return (
    <SiteShell
      locale={locale}
      path="/arcade"
      metres={1500}
    >
      <div className="contenido lisa">
        <h1>{t.title}</h1>
        <p className="entrada">{t.intro}</p>
        <ul className="juegos">
          {arcadeModes.map((mode, index) => (
            <li key={mode.name}>
              {mode.preview ? (
                <Image
                  src={mode.preview}
                  alt=""
                  width={640}
                  height={400}
                  sizes="(max-width: 760px) 100vw, 33vw"
                  loading={index < 3 ? "eager" : "lazy"}
                />
              ) : null}
              <h2>{mode.name}</h2>
              <p>{localize(mode.mechanic, locale)}</p>
              <p className="nota">
                {t.computes}: {localize(mode.compute, locale)}
              </p>
              {mode.href ? (
                <a
                  className="enlace"
                  href={mode.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.play}
                  <span className="solo-lector"> {mode.name}</span>
                </a>
              ) : null}
            </li>
          ))}
        </ul>
        <div className="cierre">
          <p className="nota">{t.status}</p>
          <a
            className="boton"
            href="https://github.com/nadevrix/compute-arcade"
            target="_blank"
            rel="noreferrer"
          >
            {t.code}
          </a>
        </div>
      </div>
    </SiteShell>
  );
}
