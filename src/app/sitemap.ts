import type { MetadataRoute } from "next";
import { projects, type Locale } from "@/data/projects";
import { products, results } from "@/data/showcase";
import {
  localizedAlternates,
  localizedPath,
  SITE_URL,
  supportedLocales,
} from "@/lib/site";

const staticPaths = [
  "",
  "/services",
  "/projects",
  "/contact",
  "/arcade",
  "/registry",
  "/credits",
];

function entry(locale: Locale, path: string): MetadataRoute.Sitemap[number] {
  return {
    url: `${SITE_URL}${localizedPath(locale, path)}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/projects" || path === "/services" ? 0.9 : 0.7,
    alternates: {
      languages: Object.fromEntries(
        Object.entries(localizedAlternates(path)).map(([language, href]) => [
          language,
          `${SITE_URL}${href}`,
        ]),
      ),
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseEntries = supportedLocales.flatMap((locale) =>
    staticPaths.map((path) => entry(locale, path)),
  );
  const projectEntries = supportedLocales.flatMap((locale) =>
    [...products, ...projects].map(({ id }) => entry(locale, `/projects/${id}`)),
  );
  const proofEntries = supportedLocales.flatMap((locale) =>
    results.map(({ id }) => entry(locale, `/proof/${id}`)),
  );

  return [...baseEntries, ...projectEntries, ...proofEntries];
}
