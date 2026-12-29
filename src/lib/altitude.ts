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

export function formatMetres(metres: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "es" ? "es-BO" : "en-US", {
    maximumFractionDigits: 0,
    useGrouping: "always",
  }).format(metres);
}
