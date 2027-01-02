import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPage, ProjectPage } from "@/components/site/project-pages";
import { localize, projects as staticProjects } from "@/data/projects";
import { getProduct, products } from "@/data/showcase";
import { getPortfolioProjects } from "@/db/content";
import { readLocale } from "@/lib/locale";
import { buildLocalizedMetadata, supportedLocales } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ locale: string; projectId: string }>;
};

export function generateStaticParams() {
  return supportedLocales.flatMap((locale) =>
    [...products, ...staticProjects].map(({ id }) => ({
      locale,
      projectId: id,
    })),
  );
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { projectId } = await params;
  const language = await readLocale(params);
  const product = getProduct(projectId);

  if (product) {
    return buildLocalizedMetadata(language, {
      title: `${product.name}, Rodrigo Ricaldez Martinez`,
      description: product.line[language],
      path: `/projects/${product.id}`,
      image: {
        url: `/og/${product.id}.jpg`,
        alt: `${product.name}, Rodrigo Ricaldez Martinez`,
      },
    });
  }

  const project = (await getPortfolioProjects()).find(
    (candidate) => candidate.id === projectId,
  );

  if (!project) return {};

  return buildLocalizedMetadata(language, {
    title: `${project.name}, ${localize(project.kind, language)}`,
    description: localize(project.description, language),
    path: `/projects/${project.id}`,
  });
}

export default async function ProjectRoute({ params }: ProjectPageProps) {
  const { projectId } = await params;
  const locale = await readLocale(params);
  const product = getProduct(projectId);

  if (product) {
    return <ProductPage product={product} locale={locale} />;
  }

  const project = (await getPortfolioProjects()).find(
    (candidate) => candidate.id === projectId,
  );

  if (!project) notFound();

  return <ProjectPage project={project} locale={locale} />;
}
