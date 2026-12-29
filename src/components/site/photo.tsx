import { photos, type PhotoName } from "@/data/photos";
import type { Locale } from "@/data/projects";

type PhotoProps = {
  name: PhotoName;
  sizes: string;
  /** Sin idioma la foto es decorativa y no se anuncia. */
  locale?: Locale;
  className?: string;
  /** Solo para lo que se ve sin bajar. */
  eager?: boolean;
};

/**
 * Las fotos ya vienen convertidas a WebP en varios tamaños, con un peso máximo
 * controlado. Por eso se sirven tal cual y no pasan por el optimizador.
 */
export function Photo({ name, sizes, locale, className, eager }: PhotoProps) {
  const photo = photos[name];
  const largest = photo.widths[photo.widths.length - 1];

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={`/fotos/${name}-${largest}.webp`}
      srcSet={photo.widths
        .map((width) => `/fotos/${name}-${width}.webp ${width}w`)
        .join(", ")}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={locale ? photo.alt[locale] : ""}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
    />
  );
}
