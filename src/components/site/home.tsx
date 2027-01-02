import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import type { Locale } from "@/data/projects";
import {
  FEATURED,
  getProduct,
  products,
  results,
  services,
} from "@/data/showcase";
import { BiomeMotion } from "./biome-motion";
import { PersonData } from "./json-ld";
import { PreviewCard } from "./preview-card";
import { ProductActions, ProductPoster, ProductVideo } from "./runway";
import { Animal } from "./shelf";
import { channels, SiteShell } from "./shell";

/**
 * Portada: seis biomas, uno por trabajo. Cada uno tiene un material real y
 * todo lo que se toca está hecho de ese material (ver biomas.css y DISENO.md).
 * Los textos salen de /cv/portafolio/TEXTOS-SITIO.md.
 */
const copy = {
  es: {
    role: "Developer Full Stack Web3",
    line: "Armo el producto completo: la app, el backend y el contrato. En Solana y Stellar.",
    motto: "Si no existe, se crea.",
    seeWork: "Ver mi trabajo",
    write: "Escribirme",
    place: "Santa Cruz de la Sierra, Bolivia",
    portrait: "Rodrigo Ricaldez Martinez",
    figures: "Tres resultados comprobables",
    cover: {
      "scf-45": ["1 de 8", "premiados", "Stellar Community Fund #45, con Pollar"],
      "the-bridge": ["1 de 13", "seleccionadas", "The Bridge Accelerator, con Pollar"],
      dev3pack: ["#38", "de más de 380 proyectos", "Dev3pack Global Hackathon, con Hivework"],
    },
    resultsTitle: "Resultados que puedes comprobar",
    resultsIntro:
      "Participé en tres selecciones públicas en 2026. Cada una tiene dos links: donde figura mi nombre en el equipo y el resultado oficial.",
    fullProof: "Ver la prueba completa",
    workTitle: "Lo que he construido",
    workIntro:
      "Nueve productos que ya funcionan, cada uno con su video y su código. Siete se abren desde el navegador.",
    builtWith: "Hecho con",
    more: "Conocer más",
    allProjects: "Ver todos los proyectos",
    servicesTitle: "En qué te puedo ayudar",
    servicesIntro:
      "Cosas que ya hice en productos que existen. Cada una lleva a un ejemplo.",
    seeIn: "Míralo en",
    allServices: "Ver los servicios en detalle",
    aboutTitle: "Sobre mí",
    about:
      "Soy Rodrigo, de Santa Cruz de la Sierra, Bolivia. Hago productos Web3 de punta a punta y me gustan las hackatones: ahí aprendí a terminar las cosas rápido y a mostrarlas funcionando. Busco proyectos y equipos donde haya mucho por construir.",
    facts: [
      [
        "Estudio",
        "Dos carreras a la vez en la Escuela Militar de Ingeniería: Ingeniería en Sistemas y Técnico Superior en Sistemas Electrónicos.",
      ],
      [
        "Trabajo con",
        "TypeScript, React, Next.js, React Native, Rust, Solana (Anchor), Stellar (Soroban), Node.js y PostgreSQL.",
      ],
      [
        "Idiomas",
        "Español (nativo). Inglés: lo leo y lo escribo para trabajar; mi conversación es básica.",
      ],
    ],
    chess: "Fuera del código",
    chessText: "Ajedrez. Título Arena Candidate Master de",
    cv: "Descargar mi CV (PDF)",
    contactTitle: "Escríbeme",
    contactIntro: "Cuéntame qué quieres construir. Respondo por correo.",
    direct: "También por",
    bear: "El oso baja a chismear cada vez que alguien escribe.",
  },
  en: {
    role: "Full Stack Web3 Developer",
    line: "I build the whole product: the app, the backend and the contract. On Solana and Stellar.",
    motto: "If it doesn't exist, I build it.",
    seeWork: "See my work",
    write: "Write to me",
    place: "Santa Cruz de la Sierra, Bolivia",
    portrait: "Rodrigo Ricaldez Martinez",
    figures: "Three results you can check",
    cover: {
      "scf-45": ["1 of 8", "awarded", "Stellar Community Fund #45, with Pollar"],
      "the-bridge": ["1 of 13", "selected", "The Bridge Accelerator, with Pollar"],
      dev3pack: ["#38", "of more than 380 projects", "Dev3pack Global Hackathon, with Hivework"],
    },
    resultsTitle: "Results you can check",
    resultsIntro:
      "I took part in three public selections in 2026. Each has two links: where my name appears on the team, and the official result.",
    fullProof: "See the full proof",
    workTitle: "What I have built",
    workIntro:
      "Nine products that already work, each with its video and its code. Seven of them open in the browser.",
    builtWith: "Built with",
    more: "Learn more",
    allProjects: "See all projects",
    servicesTitle: "How I can help",
    servicesIntro:
      "Things I have already done in products that exist. Each one links to an example.",
    seeIn: "See it in",
    allServices: "See the services in detail",
    aboutTitle: "About me",
    about:
      "I'm Rodrigo, from Santa Cruz de la Sierra, Bolivia. I build Web3 products end to end and I like hackathons: that's where I learned to finish things fast and show them working. I'm looking for projects and teams with a lot left to build.",
    facts: [
      [
        "Studying",
        "Two programs at the same time at the Military School of Engineering (EMI): Systems Engineering, and a Higher Technical Degree in Electronic Systems.",
      ],
      [
        "I work with",
        "TypeScript, React, Next.js, React Native, Rust, Solana (Anchor), Stellar (Soroban), Node.js and PostgreSQL.",
      ],
      [
        "Languages",
        "Spanish (native). English: I read and write it for work; my spoken English is basic.",
      ],
    ],
    chess: "Outside of code",
    chessText: "Chess. Arena Candidate Master title,",
    cv: "Download my CV (PDF)",
    contactTitle: "Write to me",
    contactIntro: "Tell me what you want to build. I reply by email.",
    direct: "Also on",
    bear: "The bear swims down to snoop every time someone writes.",
  },
} as const;

function Sticker({
  src,
  w,
  h,
  className,
}: {
  src: string;
  w: number;
  h: number;
  className: string;
}) {
  return (
    <Image
      className={className}
      src={src}
      alt=""
      width={w}
      height={h}
      loading="lazy"
      aria-hidden="true"
    />
  );
}

function Cover({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section className="b-portada" data-bioma="hielo">
      <div className="b-portada-foto" aria-hidden="true" />
      <div className="b-portada-cuerpo">
        <div className="b-portada-texto">
          <p className="b-rol">{t.role}</p>
          <h1 className="b-nombre" data-mat="hielo">
            <span>Rodrigo</span>
            <span>Ricaldez</span>
            <span>Martinez</span>
          </h1>
          <p className="b-linea">{t.line}</p>
          <div className="b-acciones">
            <a className="b-btn" data-mat="hielo" href="#trabajo">
              {t.seeWork}
            </a>
            <a className="b-btn" data-mat="pizarra" href="#contacto">
              {t.write}
            </a>
          </div>
        </div>

        <div className="b-retrato">
          <Image
            className="b-retrato-foto"
            src="/bio/rodrigo-foto.webp"
            alt={t.portrait}
            width={460}
            height={460}
            priority
            sizes="(max-width: 760px) 56vw, 420px"
          />
          <p className="b-lema">{t.motto}</p>
          <p className="b-lugar">{t.place}</p>
          <Image
            className="b-oso"
            src="/bio/oso.webp"
            alt=""
            width={640}
            height={322}
            aria-hidden="true"
            priority
          />
        </div>
      </div>

      <ul className="b-cifras" aria-label={t.figures}>
        {results.map((result) => {
          const [figure, what, where] = t.cover[result.id];
          return (
            <li key={result.id}>
              <Link className="b-placa" href={`/${locale}/proof/${result.id}`}>
                <strong>{figure}</strong>
                <span>
                  <b>{what}</b> {where}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Results({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section className="b-seccion b-resultados" id="resultados" data-bioma="roca">
      <header className="b-cabeza">
        <h2 className="b-titulo" data-mat="caliza">
          {t.resultsTitle}
        </h2>
        <p>{t.resultsIntro}</p>
      </header>

      <div className="b-losas">
        {results.map((result) => (
          <article className="b-losa" key={result.id} data-llega>
            <p className="b-losa-cifra">{t.cover[result.id][0]}</p>
            <p className="b-losa-que">{result.figureLabel[locale]}</p>
            <h3>{result.name}</h3>
            <p className="b-losa-frase">{result.sentence[locale]}</p>
            <div className="b-losa-links">
              {result.links.slice(0, 2).map((link) => (
                <a
                  className="b-btn b-btn-chico"
                  data-mat="pizarra"
                  href={link.href}
                  key={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label[locale]}
                </a>
              ))}
            </div>
            <Link className="b-enlace" href={`/${locale}/proof/${result.id}`}>
              {t.fullProof}
              <span className="solo-lector">: {result.name}</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

function Work({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section className="b-seccion b-trabajo" id="trabajo" data-bioma="selva">
      <Sticker className="b-hoja b-hoja-a" src="/bio/hoja-a.webp" w={700} h={736} />
      <Sticker className="b-hoja b-hoja-b" src="/bio/hoja-b.webp" w={700} h={562} />

      <header className="b-cabeza">
        <h2 className="b-titulo" data-mat="papel">
          {t.workTitle}
        </h2>
        <p>{t.workIntro}</p>
      </header>

      <div className="b-productos">
        {products.slice(0, FEATURED).map((product) => (
          <article className="b-producto" id={product.id} key={product.id} data-llega>
            <div className="b-tablero">
              <ProductVideo product={product} locale={locale} />
            </div>
            <div className="b-hoja-papel">
              <Animal product={product} className="b-calco" />
              <h3>{product.name}</h3>
              <p>{product.line[locale]}</p>
              <ul className="b-tablitas" aria-label={t.builtWith}>
                {product.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ProductActions product={product} locale={locale} />
              <Link
                className="b-enlace b-enlace-tinta"
                href={`/${locale}/projects/${product.id}`}
              >
                {t.more}
                <span className="solo-lector">: {product.name}</span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="b-mural">
        {products.slice(FEATURED).map((product) => (
          <PreviewCard
            className="b-cuadro"
            clip={`/productos/${product.poster.name}.mp4`}
            id={product.id}
            key={product.id}
            poster={<ProductPoster product={product} locale={locale} />}
            animal={<Animal product={product} className="b-calco" />}
          >
            <div className="b-hoja-papel">
              <h3>
                <Link href={`/${locale}/projects/${product.id}`}>
                  {product.name}
                </Link>
              </h3>
              <p>{product.line[locale]}</p>
            </div>
          </PreviewCard>
        ))}
      </div>

      <p className="b-cierre">
        <Link className="b-btn" data-mat="tablones" href={`/${locale}/projects`}>
          {t.allProjects}
        </Link>
      </p>
    </section>
  );
}

function Services({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section className="b-seccion b-servicios" id="servicios" data-bioma="desierto">
      <header className="b-cabeza">
        <h2 className="b-titulo" data-mat="arena">
          {t.servicesTitle}
        </h2>
        <p>{t.servicesIntro}</p>
      </header>

      <ol className="b-tablillas">
        {services.map((service, index) => {
          const proof = getProduct(service.proof.productId);
          return (
            <li className="b-tablilla" key={service.id} data-llega>
              <span className="b-tablilla-n" aria-hidden="true">
                {index + 1}
              </span>
              <h3>{service.name[locale]}</h3>
              <p>{service.line[locale]}</p>
              {proof ? (
                <Link
                  className="b-btn b-btn-chico"
                  data-mat="arena"
                  href={`/${locale}/projects/${proof.id}`}
                >
                  {t.seeIn} {proof.name}
                </Link>
              ) : null}
            </li>
          );
        })}
      </ol>

      <p className="b-cierre">
        <Link className="b-btn" data-mat="pizarra" href={`/${locale}/services`}>
          {t.allServices}
        </Link>
      </p>
    </section>
  );
}

/** Quién es, en el llano. También cierra la página de contacto. */
export function About({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section className="b-seccion b-sobre" id="sobre-mi" data-bioma="llano">
      <div className="b-letrero" data-llega>
        <h2 className="b-titulo" data-mat="tabla">
          {t.aboutTitle}
        </h2>
        <p>{t.about}</p>
        <a
          className="b-btn"
          data-mat="tabla"
          href={`/cv/Rodrigo_Ricaldez_CV_${locale}.pdf`}
          download
        >
          {t.cv}
        </a>
      </div>

      <dl className="b-tablas">
        {t.facts.map(([term, text]) => (
          <div key={term} data-llega>
            <dt>{term}</dt>
            <dd>{text}</dd>
          </div>
        ))}
        <div data-llega>
          <dt>{t.chess}</dt>
          <dd>
            {t.chessText}{" "}
            <a
              href="https://ratings.fide.com/profile/3342735"
              target="_blank"
              rel="noreferrer"
            >
              FIDE Online Arena
            </a>
            .
          </dd>
        </div>
      </dl>
    </section>
  );
}

/** Formulario bajo el agua. El oso es la única sorpresa del sitio. */
export function ContactPlate({
  locale,
  enabled,
}: {
  locale: Locale;
  enabled: boolean;
}) {
  const t = copy[locale];

  return (
    <div className="b-carta">
      <Sticker className="b-buzo" src="/bio/oso.webp" w={640} h={322} />
      <div className="b-carta-hoja">
        <ContactForm locale={locale} enabled={enabled} />
        <p className="b-carta-directo">
          {t.direct}{" "}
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
        </p>
      </div>
      <p className="b-carta-chiste">{t.bear}</p>
    </div>
  );
}

function Contact({ locale, enabled }: { locale: Locale; enabled: boolean }) {
  const t = copy[locale];

  return (
    <section className="b-seccion b-contacto" id="contacto" data-bioma="mar">
      <Sticker className="b-punta" src="/bio/punta.webp" w={1600} h={747} />
      <Sticker className="b-tiburon" src="/bio/tiburon.webp" w={900} h={208} />
      <Sticker className="b-pez b-pez-1" src="/bio/pez.webp" w={420} h={145} />
      <Sticker className="b-pez b-pez-2" src="/bio/pez.webp" w={420} h={145} />

      <header className="b-cabeza">
        <h2 className="b-titulo" data-mat="hielo">
          {t.contactTitle}
        </h2>
        <p>{t.contactIntro}</p>
      </header>
      <ContactPlate locale={locale} enabled={enabled} />
    </section>
  );
}

export function Home({
  locale,
  contactEnabled,
}: {
  locale: Locale;
  contactEnabled: boolean;
}) {
  return (
    <SiteShell locale={locale} path="">
      <PersonData locale={locale} />
      <BiomeMotion />
      <Cover locale={locale} />
      <Results locale={locale} />
      <Work locale={locale} />
      <Services locale={locale} />
      <About locale={locale} />
      <Contact locale={locale} enabled={contactEnabled} />
    </SiteShell>
  );
}
