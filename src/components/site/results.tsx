import Link from "next/link";
import type { Locale } from "@/data/projects";
import type { Result } from "@/data/showcase";

/** Enlaces de prueba de un resultado. Se usa en la portada y en su página. */
export function ProofLinks({
  result,
  locale,
  large = false,
}: {
  result: Result;
  locale: Locale;
  large?: boolean;
}) {
  return (
    <ul className={large ? "pruebas pruebas-grandes" : "pruebas"}>
      {result.links.map((link) => (
        <li key={link.href}>
          <a href={link.href} target="_blank" rel="noreferrer">
            {link.label[locale]}
          </a>
          {large ? <p>{link.hint[locale]}</p> : null}
        </li>
      ))}
    </ul>
  );
}

export function ResultRow({
  result,
  locale,
  more,
}: {
  result: Result;
  locale: Locale;
  more: string;
}) {
  return (
    <article className="huella">
      <p className="huella-cifra" aria-hidden="true">
        {result.figure[locale]}
      </p>
      <h3>{result.sentence[locale]}</h3>
      <ProofLinks result={result} locale={locale} />
      <Link className="enlace" href={`/${locale}/proof/${result.id}`}>
        {more}
        <span className="solo-lector">: {result.name}</span>
      </Link>
    </article>
  );
}
