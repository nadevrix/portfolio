import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/site/photo";
import { RunwayPass } from "@/components/site/runway";
import { SiteShell } from "@/components/site/shell";
import { localize, type Locale, type Project } from "@/data/projects";
import { products } from "@/data/showcase";
import { getPortfolioProjects } from "@/db/content";
import { readLocale } from "@/lib/locale";
import { getPageMetadata } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

const copy = {
  es: {
    title: "Productos",
    intro:
      "Primero los terminados, con su video. Abajo está el resto: experimentos, especificaciones y trabajo en equipo.",
    own: "Más proyectos míos",
    ownIntro: "Prototipos, juegos y especificaciones que hice solo.",
    team: "En equipo",
    teamIntro: "Proyectos en los que participé con otras personas.",
  },
  en: {
    title: "Products",
    intro:
      "First the finished ones, with their video. The rest is below: experiments, specifications and team work.",
    own: "More projects of mine",
    ownIntro: "Prototypes, games and specifications I made on my own.",
    team: "In a team",
    teamIntro: "Projects I took part in with other people.",
  },
} as const;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  return getPageMetadata(await readLocale(params), "projects");
}

function ProjectList({
  projects,
  locale,
}: {
  projects: Project[];
  locale: Locale;
}) {
  return (
    <ul>
      {projects.map((project) => (
        <li key={project.id}>
          <Link href={`/${locale}/projects/${project.id}`}>
            <strong>{project.name}</strong>
            <span>{localize(project.description, locale)}</span>
            <span>
              {localize(project.kind, locale)}
              {project.network ? `, ${project.network}` : ""}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectsPage({ params }: PageProps) {
  const locale = await readLocale(params);
  const t = copy[locale];
  const projects = await getPortfolioProjects();
  const own = projects.filter((item) => item.ownership === "independent");
  const team = projects.filter((item) => item.ownership === "team");

  return (
    <SiteShell
      locale={locale}
      path="/projects"
      active="projects"
      metres={1500}
    >
      <header className="franja franja-pasarela">
        <Photo name="selva" sizes="100vw" eager />
        <div className="contenido">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
      </header>

      <div className="contenido pases-pagina">
        {products.map((product) => (
          <RunwayPass
            product={product}
            locale={locale}
            heading="h2"
            key={product.id}
          />
        ))}
      </div>

      <div className="contenido archivo">
        <h2>{t.own}</h2>
        <p>{t.ownIntro}</p>
        <ProjectList projects={own} locale={locale} />
        <h2>{t.team}</h2>
        <p>{t.teamIntro}</p>
        <ProjectList projects={team} locale={locale} />
      </div>
    </SiteShell>
  );
}
