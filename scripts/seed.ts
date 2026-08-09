import { neon } from "@neondatabase/serverless";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";
import { projects } from "../src/data/projects.ts";
import {
  portfolioProjects,
  projectArchitecture,
  projectContributions,
  projectLinks,
  projectTechnologies,
  technologies,
} from "../src/db/schema.ts";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to seed the portfolio database");
}

const db = drizzle({ client: neon(connectionString) });

function technologyId(label: string) {
  return label
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

for (const [projectIndex, project] of projects.entries()) {
  const now = new Date();
  const projectValues = {
    id: project.id,
    name: project.name,
    ownership: project.ownership,
    category: project.category,
    kindEs: project.kind.es,
    kindEn: project.kind.en,
    descriptionEs: project.description.es,
    descriptionEn: project.description.en,
    roleEs: project.role.es,
    roleEn: project.role.en,
    stageEs: project.stage.es,
    stageEn: project.stage.en,
    contextEs: project.caseStudy.context.es,
    contextEn: project.caseStudy.context.en,
    statusNoteEs: project.caseStudy.statusNote.es,
    statusNoteEn: project.caseStudy.statusNote.en,
    proofEs: project.proof?.es ?? null,
    proofEn: project.proof?.en ?? null,
    network: project.network ?? null,
    previewSrc: project.preview?.src ?? null,
    previewAltEs: project.preview?.alt.es ?? null,
    previewAltEn: project.preview?.alt.en ?? null,
    sortOrder: projectIndex,
    featured: projectIndex < 5,
    published: false,
    updatedAt: now,
  };

  await db
    .insert(portfolioProjects)
    .values(projectValues)
    .onConflictDoUpdate({
      target: portfolioProjects.id,
      set: projectValues,
    });

  await db.delete(projectLinks).where(eq(projectLinks.projectId, project.id));
  await db
    .delete(projectContributions)
    .where(eq(projectContributions.projectId, project.id));
  await db
    .delete(projectArchitecture)
    .where(eq(projectArchitecture.projectId, project.id));
  await db
    .delete(projectTechnologies)
    .where(eq(projectTechnologies.projectId, project.id));

  if (project.links.length > 0) {
    await db.insert(projectLinks).values(
      project.links.map((link, sortOrder) => ({
        projectId: project.id,
        labelEs: link.label.es,
        labelEn: link.label.en,
        href: link.href,
        sortOrder,
      })),
    );
  }

  if (project.caseStudy.contributions.length > 0) {
    await db.insert(projectContributions).values(
      project.caseStudy.contributions.map((contribution, sortOrder) => ({
        projectId: project.id,
        textEs: contribution.es,
        textEn: contribution.en,
        sortOrder,
      })),
    );
  }

  if (project.caseStudy.architecture.length > 0) {
    await db.insert(projectArchitecture).values(
      project.caseStudy.architecture.map((architecture, sortOrder) => ({
        projectId: project.id,
        textEs: architecture.es,
        textEn: architecture.en,
        sortOrder,
      })),
    );
  }

  for (const [sortOrder, label] of project.stack.entries()) {
    const id = technologyId(label);

    await db
      .insert(technologies)
      .values({ id, label, updatedAt: now })
      .onConflictDoUpdate({
        target: technologies.id,
        set: { label, updatedAt: now },
      });

    await db.insert(projectTechnologies).values({
      projectId: project.id,
      technologyId: id,
      sortOrder,
    });
  }

  await db
    .update(portfolioProjects)
    .set({ published: true, updatedAt: new Date() })
    .where(eq(portfolioProjects.id, project.id));
}

const publishedProjects = await db
  .select({ id: portfolioProjects.id })
  .from(portfolioProjects)
  .where(eq(portfolioProjects.published, true));

const missingProjects = projects.filter(
  (project) => !publishedProjects.some((row) => row.id === project.id),
);

if (missingProjects.length > 0) {
  throw new Error(
    `Seed incomplete. Missing projects: ${missingProjects
      .map((project) => project.id)
      .join(", ")}`,
  );
}

console.log(`Portfolio seed complete: ${publishedProjects.length} projects.`);
