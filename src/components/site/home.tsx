import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import type { Locale } from "@/data/projects";
import { getProduct, products, results, services } from "@/data/showcase";
import { Altimeter } from "./altimeter";
import { Photo } from "./photo";
import { ResultRow } from "./results";
import { RunwayPass } from "./runway";
import { channels, SiteShell } from "./shell";

const copy = {
  es: {
    role: "Developer Full Stack Web3",
    line: "Hago el producto completo, de la interfaz al contrato, en Solana y Stellar.",
    services: "Servicios",
    contact: "Contacto",
    start:
      "Estás en la cumbre del Huayna Potosí, a 6.088 m. Esta página baja por Bolivia hasta Santa Cruz de la Sierra, donde vivo: 416 m.",
    altimeter: "Altímetro: tramos de la página",
    places: {
      cumbre: "Huayna Potosí",
      salar: "Salar de Uyuni",
      huellas: "Valles de Sucre",
      pasarela: "Yungas",
      llano: "Santa Cruz de la Sierra",
    },
    servicesTitle: "Lo que hago",
    servicesIntro:
      "Cinco cosas que ya hice en productos que existen. Cada una lleva a la prueba.",
    allServices: "Ver los servicios en detalle",
    seeProof: "Míralo en",
    resultsTitle: "Dejé huella",
    resultsIntro:
      "Tres selecciones públicas de 2026. Cada una con la página donde figura mi nombre y la del resultado oficial.",
    resultsMore: "Ver la prueba completa",
    resultsCaption: "Huellas de dinosaurio en la pared de Cal Orck'o, Sucre.",
    runwayTitle: "La pasarela",
    runwayIntro:
      "Cinco productos terminados pasan uno por uno. Dale play, y si te gusta, pruébalo.",
    runwayCaption: "Pasarela en la ruta del Takesi, Yungas de La Paz.",
    allProjects: "Ver todos los proyectos",
    arrivalCaption:
      "Puente del Curichi La Madre, una reserva dentro de la ciudad.",
    aboutTitle: "Aquí vivo",
    about:
      "Soy Rodrigo Ricaldez Martinez, Developer Full Stack Web3 en Santa Cruz de la Sierra, Bolivia. Busco proyectos y equipos donde haya mucho por construir.",
    stack:
      "Trabajo con TypeScript, React, Next.js, React Native, Rust, Solana (Anchor), Stellar (Soroban), Node.js y PostgreSQL.",
    languages:
      "Idiomas: español (nativo). Inglés: lo leo y lo escribo para trabajar; mi conversación es básica.",
    contactTitle: "Escríbeme",
    direct: "O directo por",
    sloth: "El perezoso lee, pero no contesta. Contesta Rodrigo.",
    portrait: "Rodrigo Ricaldez Martinez",
  },
  en: {
    role: "Full Stack Web3 Developer",
    line: "I build the whole product, from the interface to the contract, on Solana and Stellar.",
    services: "Services",
    contact: "Contact",
    start:
      "You are on the summit of Huayna Potosí, at 6,088 m. This page goes down through Bolivia to Santa Cruz de la Sierra, where I live: 416 m.",
    altimeter: "Altimeter: sections of this page",
    places: {
      cumbre: "Huayna Potosí",
      salar: "Uyuni salt flat",
      huellas: "Sucre valleys",
      pasarela: "Yungas",
      llano: "Santa Cruz de la Sierra",
    },
    servicesTitle: "What I do",
    servicesIntro:
      "Five things I have already done in products that exist. Each one links to the proof.",
    allServices: "See the services in detail",
    seeProof: "See it in",
    resultsTitle: "I left tracks",
    resultsIntro:
      "Three public selections from 2026. Each one with the page that lists my name and the official result.",
    resultsMore: "See the full proof",
    resultsCaption: "Dinosaur tracks on the wall of Cal Orck'o, Sucre.",
    runwayTitle: "The catwalk",
    runwayIntro:
      "Five finished products walk by, one at a time. Press play, and if you like it, try it.",
    runwayCaption: "Catwalk on the Takesi trail, Yungas of La Paz.",
    allProjects: "See every project",
    arrivalCaption: "Curichi La Madre bridge, a reserve inside the city.",
    aboutTitle: "I live here",
    about:
      "I am Rodrigo Ricaldez Martinez, a Full Stack Web3 Developer in Santa Cruz de la Sierra, Bolivia. I am looking for projects and teams with a lot left to build.",
    stack:
      "I work with TypeScript, React, Next.js, React Native, Rust, Solana (Anchor), Stellar (Soroban), Node.js and PostgreSQL.",
    languages:
      "Languages: Spanish (native). English: I read and write it for work; my spoken English is basic.",
    contactTitle: "Write to me",
    direct: "Or straight on",
    sloth: "The sloth reads, but never replies. Rodrigo does.",
    portrait: "Rodrigo Ricaldez Martinez",
  },
} as const;

function Summit({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section
      className="cumbre"
      id="cumbre"
      data-metres-from="6088"
      data-metres-to="3656"
    >
      <Photo
        className="cumbre-foto"
        name="cumbre"
        sizes="(max-width: 760px) 200vw, 100vw"
        eager
      />
      <h1>
        <span>Rodrigo</span> <span>Ricaldez</span> <span>Martinez</span>
      </h1>
      <Photo
        className="cumbre-foto cumbre-frente"
        name="cumbre-frente"
        sizes="(max-width: 760px) 200vw, 100vw"
        eager
      />
      <div className="cumbre-texto">
        <p className="cumbre-rol">{t.role}</p>
        <p>{t.line}</p>
        <div className="acciones">
          <Link className="boton" href={`/${locale}/services`}>
            {t.services}
          </Link>
          <Link className="boton boton-segundo" href={`/${locale}/contact`}>
            {t.contact}
          </Link>
        </div>
      </div>
      <p className="cumbre-lugar">{t.start}</p>
    </section>
  );
}

/**
 * Mar de nubes de los Yungas, en dos capas. Se cruza dos veces: al dejar la
 * cumbre y al entrar a la selva. No ocupa lugar: flota sobre la unión de dos
 * tramos.
 */
function Clouds() {
  return (
    <div className="nubes" aria-hidden="true">
      <Photo className="nubes-lejos" name="nubes" sizes="150vw" />
      <Photo className="nubes-cerca" name="nubes" sizes="190vw" />
    </div>
  );
}

function SaltFlat({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section
      className="salar"
      id="salar"
      data-metres-from="3656"
      data-metres-to="2790"
    >
      <Photo className="salar-horizonte" name="salar" sizes="100vw" />
      <div className="contenido">
        <header className="salar-titulo">
          <h2>
            <span>{t.servicesTitle}</span>
          </h2>
          <p data-gesto="baja">{t.servicesIntro}</p>
        </header>

        <ul className="oficios">
          {services.map((service) => {
            const product = getProduct(service.proof.productId);
            if (!product) return null;

            return (
              <li key={service.id} data-gesto="fila">
                <div className="oficio-texto">
                  <h3>
                    <Link href={`/${locale}/services#${service.id}`}>
                      {service.name[locale]}
                    </Link>
                  </h3>
                  <p>{service.line[locale]}</p>
                </div>
                <a className="oficio-prueba" href={`#${product.id}`}>
                  <Image
                    src={`/productos/${product.poster.name}.webp`}
                    alt=""
                    width={320}
                    height={180}
                    sizes="200px"
                  />
                  <span>
                    {t.seeProof} <strong>{product.name}</strong>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <Link className="boton" href={`/${locale}/services`}>
          {t.allServices}
        </Link>
      </div>
    </section>
  );
}

function Tracks({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section
      className="huellas"
      id="huellas"
      data-metres-from="2790"
      data-metres-to="1500"
    >
      <Photo className="huellas-pared" name="huellas" sizes="100vw" />
      <div className="contenido">
        <header>
          <h2 data-gesto="pisa">{t.resultsTitle}</h2>
          <p data-gesto="baja">{t.resultsIntro}</p>
        </header>
        {results.map((result) => (
          <ResultRow
            result={result}
            locale={locale}
            more={t.resultsMore}
            key={result.id}
          />
        ))}
        <p className="lugar">{t.resultsCaption}</p>
      </div>
    </section>
  );
}

function Runway({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section
      className="pasarela"
      id="pasarela"
      data-metres-from="1500"
      data-metres-to="440"
    >
      <div className="pasarela-fondo" aria-hidden="true">
        <Photo name="selva" sizes="100vw" />
      </div>

      <header className="pasarela-entrada">
        <div>
          <h2>{t.runwayTitle}</h2>
          <p data-gesto="baja">{t.runwayIntro}</p>
        </div>
        <figure>
          <div className="ventana">
            <Photo
              name="takesi"
              locale={locale}
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
          <figcaption className="lugar">{t.runwayCaption}</figcaption>
        </figure>
      </header>

      <div className="pasarela-pases">
        {products.map((product) => (
          <RunwayPass product={product} locale={locale} key={product.id} />
        ))}
      </div>

      <p className="pasarela-salida">
        <Link className="boton boton-segundo" href={`/${locale}/projects`}>
          {t.allProjects}
        </Link>
      </p>
    </section>
  );
}

/** Formulario con el perezoso asomado detrás. Es la única sorpresa del sitio. */
export function ContactPlate({
  locale,
  enabled,
}: {
  locale: Locale;
  enabled: boolean;
}) {
  const t = copy[locale];

  return (
    <div className="carta" data-gesto="carta">
      <Photo className="carta-perezoso" name="perezoso" sizes="260px" />
      <div className="carta-hoja">
        <ContactForm locale={locale} enabled={enabled} />
        <p className="carta-directo">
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
      <p className="carta-chiste">{t.sloth}</p>
    </div>
  );
}

export function About({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <div className="quien" data-gesto="reparte">
      <Image
        src="/rodrigo.webp"
        alt={t.portrait}
        width={200}
        height={200}
        sizes="200px"
      />
      <p className="quien-texto">{t.about}</p>
      <p>{t.stack}</p>
      <p>{t.languages}</p>
    </div>
  );
}

function Lowlands({
  locale,
  contactEnabled,
}: {
  locale: Locale;
  contactEnabled: boolean;
}) {
  const t = copy[locale];

  return (
    <section
      className="llano"
      id="llano"
      data-metres-from="440"
      data-metres-to="416"
    >
      <figure className="llano-puente">
        <Photo name="puente" locale={locale} sizes="100vw" />
        <figcaption className="lugar">{t.arrivalCaption}</figcaption>
      </figure>
      <div className="contenido llano-cuerpo">
        <div>
          <h2 data-gesto="abre">{t.aboutTitle}</h2>
          <About locale={locale} />
        </div>
        <div>
          <h2 data-gesto="abre">{t.contactTitle}</h2>
          <ContactPlate locale={locale} enabled={contactEnabled} />
        </div>
      </div>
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
  const t = copy[locale];
  const stops = [
    { id: "cumbre", metres: 6088, place: t.places.cumbre },
    { id: "salar", metres: 3656, place: t.places.salar },
    { id: "huellas", metres: 2790, place: t.places.huellas },
    { id: "pasarela", metres: 1500, place: t.places.pasarela },
    { id: "llano", metres: 416, place: t.places.llano },
  ];

  return (
    <SiteShell locale={locale} path="">
      <Altimeter locale={locale} stops={stops} label={t.altimeter} />
      <Summit locale={locale} />
      <Clouds />
      <SaltFlat locale={locale} />
      <Tracks locale={locale} />
      <Clouds />
      <Runway locale={locale} />
      <Lowlands locale={locale} contactEnabled={contactEnabled} />
    </SiteShell>
  );
}
