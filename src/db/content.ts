import { asc, eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import {
  projects as staticProjects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { getDatabaseAsync } from "./client";
import { getDatabaseErrorReason } from "./errors";
import {
  portfolioProjects,
  projectArchitecture,
  projectContributions,
  projectLinks,
  projectTechnologies,
  technologies,
} from "./schema";

async function loadDatabaseProjects(): Promise<Project[]> {
  const db = await getDatabaseAsync();
  const [projectRows, linkRows, contributionRows, architectureRows, stackRows] =
    await Promise.all([
      db
        .select()
        .from(portfolioProjects)
        .where(eq(portfolioProjects.published, true))
        .orderBy(asc(portfolioProjects.sortOrder)),
      db.select().from(projectLinks).orderBy(asc(projectLinks.sortOrder)),
      db
        .select()
        .from(projectContributions)
        .orderBy(asc(projectContributions.sortOrder)),
      db
        .select()
        .from(projectArchitecture)
        .orderBy(asc(projectArchitecture.sortOrder)),
      db
        .select({
          projectId: projectTechnologies.projectId,
          label: technologies.label,
          sortOrder: projectTechnologies.sortOrder,
        })
        .from(projectTechnologies)
        .innerJoin(
          technologies,
          eq(projectTechnologies.technologyId, technologies.id),
        )
        .orderBy(asc(projectTechnologies.sortOrder)),
    ]);

  return projectRows.map((project): Project => {
    const preview =
      project.previewSrc && project.previewAltEs && project.previewAltEn
        ? {
            src: project.previewSrc,
            alt: { es: project.previewAltEs, en: project.previewAltEn },
          }
        : undefined;
    const proof =
      project.proofEs && project.proofEn
        ? { es: project.proofEs, en: project.proofEn }
        : undefined;

    return {
      id: project.id,
      name: project.name,
      ownership: project.ownership,
      category: project.category as ProjectCategory,
      kind: { es: project.kindEs, en: project.kindEn },
      description: {
        es: project.descriptionEs,
        en: project.descriptionEn,
      },
      role: { es: project.roleEs, en: project.roleEn },
      stage: { es: project.stageEs, en: project.stageEn },
      stack: stackRows
        .filter((item) => item.projectId === project.id)
        .map((item) => item.label),
      links: linkRows
        .filter((item) => item.projectId === project.id)
        .map((item) => ({
          label: { es: item.labelEs, en: item.labelEn },
          href: item.href,
        })),
      proof,
      network: project.network ?? undefined,
      preview,
      caseStudy: {
        context: { es: project.contextEs, en: project.contextEn },
        contributions: contributionRows
          .filter((item) => item.projectId === project.id)
          .map((item) => ({ es: item.textEs, en: item.textEn })),
        architecture: architectureRows
          .filter((item) => item.projectId === project.id)
          .map((item) => ({ es: item.textEs, en: item.textEn })),
        statusNote: {
          es: project.statusNoteEs,
          en: project.statusNoteEn,
        },
      },
    };
  });
}

const getCachedDatabaseProjects = unstable_cache(
  loadDatabaseProjects,
  ["portfolio-projects"],
  // The projects only change when they are seeded, and a deploy follows that.
  // A short window made every visited page rewrite its cache entry all day,
  // which eats the 1,000 daily KV writes of the free plan.
  { revalidate: 86_400, tags: ["portfolio-projects"] },
);

export async function getPortfolioProjects(): Promise<Project[]> {
  return (await getPortfolioContent()).projects;
}

export type PortfolioContent = {
  projects: Project[];
  source: "database" | "static";
};

export async function getPortfolioContent(): Promise<PortfolioContent> {
  try {
    // Asked even when there is no database: going through the cache is what makes
    // a prerendered page expire. Skipping it would freeze the fallback in place.
    const databaseProjects = await getCachedDatabaseProjects();
    const hasCompleteBaseline = staticProjects.every((staticProject) =>
      databaseProjects.some(
        (databaseProject) => databaseProject.id === staticProject.id,
      ),
    );

    return hasCompleteBaseline
      ? { projects: databaseProjects, source: "database" }
      : { projects: staticProjects, source: "static" };
  } catch (error) {
    console.error(
      `[portfolio-db] Static fallback enabled: ${getDatabaseErrorReason(error)}`,
    );
    return { projects: staticProjects, source: "static" };
  }
}
