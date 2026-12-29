import Link from "next/link";
import { Fragment } from "react";
import type { Locale } from "@/data/projects";
import type { Result } from "@/data/showcase";

/** La cifra se marca paso a paso, palabra por palabra, como un rastro. */
export function Figure({ text }: { text: string }) {
  return (
    <p className="huella-cifra" aria-hidden="true">
      {text.split(" ").map((step, index) => (
        <Fragment key={step}>
          {index > 0 ? " " : null}
          <span style={{ "--paso": index } as React.CSSProperties}>{step}</span>
        </Fragment>
      ))}
    </p>
  );
}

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
    <article className="huella" data-gesto="huella">
      <Figure text={result.figure[locale]} />
      <h3>{result.sentence[locale]}</h3>
      <ProofLinks result={result} locale={locale} />
      <Link className="enlace" href={`/${locale}/proof/${result.id}`}>
        {more}
        <span className="solo-lector">: {result.name}</span>
      </Link>
    </article>
  );
}
