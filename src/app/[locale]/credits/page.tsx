import type { Metadata } from "next";
import { SiteShell } from "@/components/site/shell";
import { clipCredits, credits, productCredits } from "@/data/photos";
import { readLocale } from "@/lib/locale";
import { getPageMetadata } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

const copy = {
  es: {
    title: "Créditos",
    intro:
      "Las fotos de este sitio son reales, con licencia libre, y ninguna está generada con IA. Quienes las tomaron no respaldan este sitio. Las versiones modificadas de fotos CC BY-SA se comparten con la misma licencia.",
    by: "Foto de",
    use: "Se usa en",
    changes: "Cambios",
    list: "La lista completa de Michi Hack",
    clips: "Videos de la pasarela",
    clipsList: "La lista completa de Hack Box Jungle",
    fonts: "Letras: Anybody e Instrument Sans, SIL Open Font License 1.1.",
    file: "Los mismos créditos en un archivo de texto",
  },
  en: {
    title: "Credits",
    intro:
      "The photos on this site are real, freely licensed, and none is AI-generated. The people who took them do not endorse this site. Modified versions of CC BY-SA photos are shared under the same license.",
    by: "Photo by",
    use: "Used in",
    changes: "Changes",
    list: "Michi Hack's full list",
    clips: "Videos on the catwalk",
    clipsList: "Hack Box Jungle's full list",
    fonts: "Type: Anybody and Instrument Sans, SIL Open Font License 1.1.",
    file: "The same credits as a text file (in Spanish)",
  },
} as const;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  return getPageMetadata(await readLocale(params), "credits");
}

export default async function CreditsPage({ params }: PageProps) {
  const locale = await readLocale(params);
  const t = copy[locale];

  return (
    <SiteShell locale={locale} path="/credits">
      <div className="contenido lisa">
        <h1>{t.title}</h1>
        <p className="entrada">{t.intro}</p>
        <ul className="creditos">
          {credits.map((credit) => (
            <li key={credit.source}>
              <strong>{credit.subject[locale]}</strong>
              <div>
                <p>
                  {t.by} {credit.author},{" "}
                  <a href={credit.licenseUrl} target="_blank" rel="noreferrer">
                    {credit.license}
                  </a>
                  .{" "}
                  <a href={credit.source} target="_blank" rel="noreferrer">
                    {credit.title}
                  </a>
                </p>
                <p className="nota">
                  {t.use}: {credit.use[locale]}. {t.changes}:{" "}
                  {credit.changes[locale]}
                </p>
              </div>
            </li>
          ))}
          <li>
            <strong>Michi Hack</strong>
            <div>
              <p>{productCredits.text[locale]}</p>
              <p>
                <a href={productCredits.href} target="_blank" rel="noreferrer">
                  {t.list}
                </a>
              </p>
            </div>
          </li>
          <li>
            <strong>{t.clips}</strong>
            <div>
              <p>{clipCredits.text[locale]}</p>
              <p>
                <a href={clipCredits.href} target="_blank" rel="noreferrer">
                  {t.clipsList}
                </a>
              </p>
            </div>
          </li>
        </ul>
        <p className="nota">{t.fonts}</p>
        <p>
          <a className="enlace" href="/creditos/CREDITOS.txt">
            {t.file}
          </a>
        </p>
      </div>
    </SiteShell>
  );
}
