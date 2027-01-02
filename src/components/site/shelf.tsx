import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/data/projects";
import { products, type Product } from "@/data/showcase";

/** El animal de un producto, recortado como calcomanía. */
export function Animal({
  product,
  className,
}: {
  product: Product;
  className: string;
}) {
  const { src, w, h } = product.animal;
  return (
    <Image
      className={className}
      src={src}
      alt=""
      width={w}
      height={h}
      loading="lazy"
      aria-hidden="true"
      data-parado={h > w || undefined}
    />
  );
}

/**
 * La repisa: todos los animales parados sobre una tabla, cada uno con el nombre
 * de su producto. Sirve de índice en `/projects` y para seguir de una página de
 * producto a otra.
 */
export function Shelf({
  locale,
  label,
  current,
  anchors = false,
}: {
  locale: Locale;
  label: string;
  /** Producto de la página actual: no se enlaza a sí mismo. */
  current?: string;
  /** En la lista completa los enlaces bajan dentro de la misma página. */
  anchors?: boolean;
}) {
  return (
    <nav className="b-repisa" aria-label={label}>
      <ul>
        {products
          .filter((product) => product.id !== current)
          .map((product) => {
            const content = (
              <>
                <Animal product={product} className="b-repisa-animal" />
                <span>{product.name}</span>
              </>
            );
            return (
              <li key={product.id}>
                {anchors ? (
                  <a href={`#${product.id}`}>{content}</a>
                ) : (
                  <Link href={`/${locale}/projects/${product.id}`}>{content}</Link>
                )}
              </li>
            );
          })}
      </ul>
    </nav>
  );
}
