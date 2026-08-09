import type { MetadataRoute } from "next";
import { projects, type Locale } from "@/data/projects";
import {
  localizedAlternates,
  localizedPath,
  SITE_URL,
  supportedLocales,
} from "@/lib/site";

const staticPaths = ["", "/projects", "/arcade", "/registry", "/contact"];

function entry(locale: Locale, path: string): MetadataRoute.Sitemap[number] {
  return {
    url: `${SITE_URL}${localizedPath(locale, path)}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/projects" ? 0.9 : 0.7,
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
    projects.map((project) => entry(locale, `/projects/${project.id}`)),
  );

  return [...baseEntries, ...projectEntries];
}
