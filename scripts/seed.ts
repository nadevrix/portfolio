/**
 * Loads the reviewed projects of src/data/projects.ts into D1. It only touches
 * the project tables: contact messages and arcade scores are never read here.
 *
 *   npm run db:seed:local     the copy used by the build and the preview
 *   npm run db:seed:remote    the real database
 */
import { eq, type Query } from "drizzle-orm";
import { drizzle, type AnyD1Database } from "drizzle-orm/d1";
import { projects } from "../src/data/projects.ts";
import {
  portfolioProjects,
  projectArchitecture,
  projectContributions,
  projectLinks,
  projectTechnologies,
  technologies,
} from "../src/db/schema.ts";
import {
  executeStatements,
  queryRows,
  readTarget,
  toLiteral,
} from "./d1.mjs";

const target = readTarget();

// A script has no D1 binding. Drizzle only writes the SQL here, and Wrangler
// runs it in one go, so a failed seed leaves the previous content in place.
const db = drizzle({} as AnyD1Database);
const statements: string[] = [];

function add(query: { toSQL(): Query }) {
  const { sql, params } = query.toSQL();
  const parts = sql.split("?");
  if (parts.length !== params.length + 1) {
    throw new Error("Unexpected placeholder in a generated query");
  }
  statements.push(
    parts.reduce((text, part, index) => text + toLiteral(params[index - 1]) + part),
  );
}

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

  add(
    db
      .insert(portfolioProjects)
      .values(projectValues)
      .onConflictDoUpdate({
        target: portfolioProjects.id,
        set: projectValues,
      }),
  );

  add(db.delete(projectLinks).where(eq(projectLinks.projectId, project.id)));
  add(
    db
      .delete(projectContributions)
      .where(eq(projectContributions.projectId, project.id)),
  );
  add(
    db
      .delete(projectArchitecture)
      .where(eq(projectArchitecture.projectId, project.id)),
  );
  add(
    db
      .delete(projectTechnologies)
      .where(eq(projectTechnologies.projectId, project.id)),
  );

  if (project.links.length > 0) {
    add(
      db.insert(projectLinks).values(
        project.links.map((link, sortOrder) => ({
          projectId: project.id,
          labelEs: link.label.es,
          labelEn: link.label.en,
          href: link.href,
          sortOrder,
        })),
      ),
    );
  }

  if (project.caseStudy.contributions.length > 0) {
    add(
      db.insert(projectContributions).values(
        project.caseStudy.contributions.map((contribution, sortOrder) => ({
          projectId: project.id,
          textEs: contribution.es,
          textEn: contribution.en,
          sortOrder,
        })),
      ),
    );
  }

  if (project.caseStudy.architecture.length > 0) {
    add(
      db.insert(projectArchitecture).values(
        project.caseStudy.architecture.map((architecture, sortOrder) => ({
          projectId: project.id,
          textEs: architecture.es,
          textEn: architecture.en,
          sortOrder,
        })),
      ),
    );
  }

  for (const [sortOrder, label] of project.stack.entries()) {
    const id = technologyId(label);

    add(
      db
        .insert(technologies)
        .values({ id, label, updatedAt: now })
        .onConflictDoUpdate({
          target: technologies.id,
          set: { label, updatedAt: now },
        }),
    );

    add(
      db.insert(projectTechnologies).values({
        projectId: project.id,
        technologyId: id,
        sortOrder,
      }),
    );
  }

  add(
    db
      .update(portfolioProjects)
      .set({ published: true, updatedAt: new Date() })
      .where(eq(portfolioProjects.id, project.id)),
  );
}

executeStatements(target, statements);

const publishedIds = queryRows(
  target,
  "SELECT id FROM projects WHERE published = 1",
).map((row) => row.id);
const missingProjects = projects.filter(({ id }) => !publishedIds.includes(id));

if (missingProjects.length > 0) {
  throw new Error(
    `Seed incomplete. Missing projects: ${missingProjects
      .map((project) => project.id)
      .join(", ")}`,
  );
}

console.log(
  `Portfolio seed complete (${target}): ${publishedIds.length} projects.`,
);
