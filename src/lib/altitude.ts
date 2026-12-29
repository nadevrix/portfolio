import type { Locale } from "@/data/projects";

/** Cumbre del Huayna Potosí y Santa Cruz de la Sierra, en metros. */
export const SUMMIT = 6088;
export const LOWLANDS = 416;

/** Cuánto se bajó: 0 en la cumbre, 1 en el llano. */
export function descent(metres: number) {
  return (SUMMIT - metres) / (SUMMIT - LOWLANDS);
}

/** Ancho de la letra a esa altura: angosta arriba, ancha abajo. */
export function letterWidth(metres: number) {
  return `${Math.round(50 + 100 * descent(metres))}%`;
}

function metresFormat(tag: string) {
  return new Intl.NumberFormat(tag, {
    maximumFractionDigits: 0,
    useGrouping: "always",
  });
}

// Uno por idioma: el altímetro los usa en cada cuadro mientras cuenta.
const formats: Record<Locale, Intl.NumberFormat> = {
  es: metresFormat("es-BO"),
  en: metresFormat("en-US"),
};

export function formatMetres(metres: number, locale: Locale) {
  return formats[locale].format(metres);
}

/** A qué altura está cada página. La portada empieza en la cumbre. */
const pageMetres: Record<string, number> = {
  "": SUMMIT,
  services: 3656,
  proof: 2790,
  projects: 1500,
  arcade: 1500,
};

/** Altura de una ruta, con o sin idioma. Lo que no está en la lista, en el llano. */
export function metresOf(path: string) {
  const section = path.replace(/^\/(es|en)(?=\/|$)/, "").split("/")[1] ?? "";
  return pageMetres[section] ?? LOWLANDS;
}
