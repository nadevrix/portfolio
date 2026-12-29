import { notFound } from "next/navigation";
import type { Locale } from "@/data/projects";
import { supportedLocales } from "./site";

/** Idioma de la ruta, ya validado. Uno que no existe responde 404. */
export async function readLocale(
  params: Promise<{ locale: string }>,
): Promise<Locale> {
  const { locale } = await params;
  const known = supportedLocales.find((item) => item === locale);
  return known ?? notFound();
}
