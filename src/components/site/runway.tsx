import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { Locale } from "@/data/projects";
import { formatDuration, type Product } from "@/data/showcase";
import { Animal } from "./shelf";
import { VideoStage } from "./video-stage";

const copy = {
  es: {
    play: "Ver el video",
    pause: "Pausar",
    resume: "Seguir",
    madeWith: "Hecho con",
    code: "Código en GitHub",
    more: "Conocer más",
  },
  en: {
    play: "Watch the video",
    pause: "Pause",
    resume: "Resume",
    madeWith: "Built with",
    code: "Code on GitHub",
    more: "Learn more",
  },
} as const;

/** El cartel de un producto, con el mismo nombre de transición que su video. */
export function ProductPoster({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  return (
    <ViewTransition
      name={`pantalla-${product.id}`}
      share="pantalla"
      default="none"
    >
      <Image
        src={`/productos/${product.poster.name}.webp`}
        alt={product.poster.alt[locale]}
        width={1280}
        height={720}
        sizes="(max-width: 960px) 100vw, 640px"
        loading="lazy"
      />
    </ViewTransition>
  );
}

export function ProductVideo({
  product,
  locale,
  eager = false,
}: {
  product: Product;
  locale: Locale;
  eager?: boolean;
}) {
  const t = copy[locale];

  return (
    // La misma pantalla en la pasarela y en la página del producto.
    <ViewTransition
      name={`pantalla-${product.id}`}
      share="pantalla"
      default="none"
    >
      <VideoStage
        id={product.video.id}
        title={product.video.title}
        duration={formatDuration(product.video.seconds)}
        playLabel={t.play}
        pauseLabel={t.pause}
        resumeLabel={t.resume}
        clip={`/productos/${product.poster.name}.mp4`}
        poster={
          <Image
            src={`/productos/${product.poster.name}.webp`}
            alt={product.poster.alt[locale]}
            width={1280}
            height={720}
            sizes="(max-width: 1240px) 100vw, 1160px"
            loading={eager ? "eager" : "lazy"}
          />
        }
      />
    </ViewTransition>
  );
}

export function ProductActions({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
}) {
  return (
    <div className="acciones">
      {product.tryIt ? (
        <a
          className="boton"
          href={product.tryIt.href}
          target="_blank"
          rel="noreferrer"
        >
          {product.tryIt.label[locale]}
        </a>
      ) : null}
      <a
        className={product.tryIt ? "boton boton-segundo" : "boton"}
        href={product.repo}
        target="_blank"
        rel="noreferrer"
      >
        {copy[locale].code}
      </a>
    </div>
  );
}

/** Un producto cruzando la pasarela: nombre enorme, video y qué hacer. */
export function RunwayPass({
  product,
  locale,
  heading: Name = "h3",
}: {
  product: Product;
  locale: Locale;
  heading?: "h2" | "h3";
}) {
  const t = copy[locale];

  return (
    <article className="pase" id={product.id}>
      <Name
        className="pase-nombre"
        style={{ "--letras": product.name.length } as React.CSSProperties}
      >
        {product.name}
      </Name>
      <div className="b-tablero">
        <ProductVideo product={product} locale={locale} />
      </div>
      <div className="b-hoja-papel pase-datos" data-gesto="reparte">
        <Animal product={product} className="b-calco" />
        <p className="pase-linea">{product.line[locale]}</p>
        <div>
          <p className="pase-hecho">
            <span>{t.madeWith}</span> {product.stack.join(", ")}
          </p>
          <p className="pase-nota">{product.note[locale]}</p>
        </div>
        <div>
          <ProductActions product={product} locale={locale} />
          <Link
            className="enlace"
            href={`/${locale}/projects/${product.id}`}
          >
            {t.more}
            <span className="solo-lector">: {product.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
