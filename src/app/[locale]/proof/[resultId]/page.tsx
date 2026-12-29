import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/site/photo";
import { ProofLinks } from "@/components/site/results";
import { SiteShell } from "@/components/site/shell";
import { getResult, results } from "@/data/showcase";
import { readLocale } from "@/lib/locale";
import { buildLocalizedMetadata, supportedLocales } from "@/lib/site";

type ProofPageProps = {
  params: Promise<{ locale: string; resultId: string }>;
};

const copy = {
  es: {
    lead: "Rodrigo Ricaldez Martinez, Developer Full Stack Web3.",
    others: "Los otros resultados:",
  },
  en: {
    lead: "Rodrigo Ricaldez Martinez, Full Stack Web3 Developer.",
    others: "The other results:",
  },
} as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return supportedLocales.flatMap((locale) =>
    results.map((result) => ({ locale, resultId: result.id })),
  );
}

export async function generateMetadata({
  params,
}: ProofPageProps): Promise<Metadata> {
  const { resultId } = await params;
  const language = await readLocale(params);
  const result = getResult(resultId);

  if (!result) return {};

  return buildLocalizedMetadata(language, {
    title: `${result.name}: ${result.figure[language]} ${result.figureLabel[language]}`,
    description: `Rodrigo Ricaldez Martinez. ${result.sentence[language]}`,
    path: `/proof/${result.id}`,
    image: {
      url: `/og/${result.id}-${language}.jpg`,
      alt: result.sentence[language],
    },
  });
}

/**
 * Una dirección propia y estable por resultado. LinkedIn guarda la dirección
 * canónica que declara la página enlazada; estas se declaran a sí mismas.
 */
export default async function ProofPage({ params }: ProofPageProps) {
  const { resultId } = await params;
  const locale = await readLocale(params);
  const result = getResult(resultId);

  if (!result) notFound();

  const t = copy[locale];
  const { capture } = result;

  return (
    <SiteShell
      locale={locale}
      path={`/proof/${result.id}`}
      metres={2790}
    >
      <article className="prueba">
        <header className="prueba-cabeza">
          <Photo name="huellas" sizes="100vw" eager />
          <div className="contenido">
            <p className="huella-cifra" aria-hidden="true">
              {result.figure[locale]}
            </p>
            <h1>{result.sentence[locale]}</h1>
            <p className="nota">
              {t.lead} {result.scope[locale]}
            </p>
          </div>
        </header>

        <div className="contenido">
          <ProofLinks result={result} locale={locale} large />

          {capture ? (
            <figure className="captura">
              <div style={{ maxWidth: Math.round(capture.width / 1.7) }}>
                <Image
                  src={capture.src}
                  alt={capture.alt[locale]}
                  width={capture.width}
                  height={capture.height}
                  sizes="(max-width: 760px) 100vw, 740px"
                />
                {capture.mark ? (
                  <span
                    className="marca"
                    aria-hidden="true"
                    style={{
                      top: `${capture.mark.top}%`,
                      height: `${capture.mark.height}%`,
                    }}
                  />
                ) : null}
              </div>
              <figcaption className="lugar">{capture.caption[locale]}</figcaption>
            </figure>
          ) : null}

          <p className="otras">
            <span>{t.others}</span>
            {results
              .filter((item) => item.id !== result.id)
              .map((item) => (
                <Link
                  className="enlace"
                  href={`/${locale}/proof/${item.id}`}
                  key={item.id}
                >
                  {item.name}
                </Link>
              ))}
          </p>
        </div>
      </article>
    </SiteShell>
  );
}
