import Image from "next/image";
import Link from "next/link";
import { localize, type Locale, type Project } from "@/data/projects";
import type { Product } from "@/data/showcase";
import { ProductData } from "./json-ld";
import { ProductActions, ProductVideo } from "./runway";
import { Animal, Shelf } from "./shelf";
import { SiteShell } from "./shell";

const copy = {
  es: {
    back: "Todos los productos",
    madeWith: "Hecho con",
    before: "Antes de probarlo",
    context: "Qué es",
    did: "Qué hice",
    parts: "Cómo está armado",
    status: "En qué estado está",
    role: "Rol",
    network: "Red",
    links: "Enlaces",
    others: "Otros productos",
  },
  en: {
    back: "All products",
    madeWith: "Built with",
    before: "Before you try it",
    context: "What it is",
    did: "What I did",
    parts: "How it is put together",
    status: "Where it stands",
    role: "Role",
    network: "Network",
    links: "Links",
    others: "Other products",
  },
} as const;

/** Página de un producto de la pasarela. */
export function ProductPage({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  const t = copy[locale];

  return (
    <SiteShell
      locale={locale}
      path={`/projects/${product.id}`}
      active="projects"
    >
      <ProductData product={product} locale={locale} />
      <article className="contenido ficha">
        <Link className="volver" href={`/${locale}/projects`}>
          {t.back}
        </Link>
        {/* El animal está parado sobre el tablero, al lado del nombre. */}
        <div className="ficha-nombre">
          <h1
            className="pase-nombre"
            style={{ "--letras": product.name.length } as React.CSSProperties}
          >
            {product.name}
          </h1>
          <Animal product={product} className="ficha-animal" />
        </div>
        <div className="b-tablero">
          <ProductVideo product={product} locale={locale} eager />
        </div>

        <div className="ficha-cuerpo">
          <div className="b-hoja-papel">
            <p className="entrada">{product.line[locale]}</p>
            {product.story[locale].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="ficha-lado">
            <ProductActions product={product} locale={locale} />
            <h2>{t.before}</h2>
            <p>{product.note[locale]}</p>
            <h2>{t.madeWith}</h2>
            <ul className="b-tablitas">
              {product.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="ficha-otros">{t.others}</h2>
        <Shelf locale={locale} label={t.others} current={product.id} />
      </article>
    </SiteShell>
  );
}

/** Página de un proyecto del archivo, con los datos que vienen de la base. */
export function ProjectPage({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const t = copy[locale];

  return (
    <SiteShell
      locale={locale}
      path={`/projects/${project.id}`}
      active="projects"
    >
      <article className="contenido ficha">
        <Link className="volver" href={`/${locale}/projects`}>
          {t.back}
        </Link>
        <h1 className="ficha-titulo">{project.name}</h1>

        {project.preview ? (
          <Image
            className="ficha-foto"
            src={project.preview.src}
            alt={localize(project.preview.alt, locale)}
            width={1440}
            height={900}
            sizes="(max-width: 1240px) 100vw, 1160px"
            loading="eager"
          />
        ) : null}

        <div className="ficha-cuerpo">
          <div className="b-hoja-papel">
            <p className="entrada">{localize(project.description, locale)}</p>
            <h2>{t.context}</h2>
            <p>{localize(project.caseStudy.context, locale)}</p>
            <h2>{t.did}</h2>
            <ul>
              {project.caseStudy.contributions.map((item) => (
                <li key={item.es}>{localize(item, locale)}</li>
              ))}
            </ul>
            <h2>{t.parts}</h2>
            <ol>
              {project.caseStudy.architecture.map((item) => (
                <li key={item.es}>{localize(item, locale)}</li>
              ))}
            </ol>
          </div>

          <div className="ficha-lado">
            <h2>{t.links}</h2>
            <ul className="pruebas">
              {project.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {localize(link.label, locale)}
                  </a>
                </li>
              ))}
            </ul>
            <h2>{t.status}</h2>
            <p>{localize(project.caseStudy.statusNote, locale)}</p>
            {project.proof ? <p>{localize(project.proof, locale)}</p> : null}
            <dl>
              <dt>{t.role}</dt>
              <dd>{localize(project.role, locale)}</dd>
              {project.network ? (
                <>
                  <dt>{t.network}</dt>
                  <dd>{project.network}</dd>
                </>
              ) : null}
              <dt>{t.madeWith}</dt>
              <dd>{project.stack.join(", ")}</dd>
            </dl>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
