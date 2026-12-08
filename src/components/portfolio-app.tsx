"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ContactForm } from "@/components/contact-form";
import {
  arcadeModes,
  localize,
  projectCategories,
  projects as staticProjects,
  type Locale,
  type Ownership,
  type Project,
} from "@/data/projects";

type Filter = "all" | Ownership | "games";
export type PortfolioView =
  | "overview"
  | "projects"
  | "project"
  | "arcade"
  | "registry"
  | "contact";

const copy = {
  es: {
    overview: "Resumen",
    projects: "Proyectos",
    arcade: "Arcade",
    registry: "Registro",
    contact: "Contacto",
    console: "Portafolio",
    portfolioLive: "Portafolio activo",
    professionalProfile: "Perfil profesional",
    selectedWork: "Trabajo seleccionado",
    gameLaboratory: "Laboratorio de juegos",
    portfolioArchitecture: "Arquitectura del portafolio",
    contactChannels: "Canales de contacto",
    results: "proyectos",
    available: "Disponible para construir",
    heroEyebrow: "Rodrigo Ricaldez · Developer Full Stack Web3 · Bolivia",
    title: "Construyo sistemas completos. Del primer píxel a la última prueba.",
    intro:
      "Soy Nadevrix: diseño y construyo productos, protocolos y experiencias digitales de punta a punta — interfaz, backend, datos, IA, contratos e infraestructura.",
    explore: "Explorar proyectos",
    architecture: "Ver arquitectura",
    publicProjects: "proyectos públicos",
    authoredSystems: "sistemas propios",
    teamBuilds: "proyectos en equipo",
    networks: "redes exploradas",
    systemState: "Estado del sistema",
    portfolioFrontend: "Interfaz del portafolio",
    online: "En línea",
    contentDatabase: "Base de datos de contenido",
    databaseConnected: "PostgreSQL conectado",
    planned: "Planificada",
    onchainRegistry: "Registro de evidencia on-chain",
    testnetFirst: "Testnet primero",
    explorerTitle: "Explorador de proyectos",
    explorerIntro:
      "Filtra por propiedad y abre la evidencia pública sin abandonar el contexto.",
    all: "Todos",
    independent: "Individuales",
    team: "En equipo",
    games: "Juegos",
    individual: "Individual",
    collaborative: "Equipo",
    role: "Rol",
    evidence: "Evidencia",
    deployedCapture: "Captura del despliegue",
    arcadeEyebrow: "Juegos · Arbitrum Stylus",
    arcadeTitle: "Compute Arcade",
    arcadeIntro:
      "Cinco juegos públicos comparten motores deterministas en Rust/Wasm; cada simulación y puntuación aceptada se valida fuera de JavaScript.",
    research: "Cinco demos públicas",
    noFakeDeploy:
      "Los cinco juegos y el leaderboard verificado ya están en producción. El contrato Stylus superó la validación previa y espera su dirección pública de testnet.",
    openRepository: "Repositorio open source",
    viewSource: "Jugar",
    computation: "Cálculo verificable",
    registryEyebrow: "Arquitectura del portafolio",
    registryTitle: "La aplicación demuestra el stack que describe.",
    registryIntro:
      "La interfaz funciona sin wallet ni blockchain. PostgreSQL conserva perfiles y resultados; Arbitrum Stylus ancla únicamente pruebas que el usuario decida publicar.",
    publicLayer: "Capa pública",
    publicLayerText: "Next.js en Vercel · rápida, indexable y accesible.",
    dataLayer: "Capa de datos",
    dataLayerText: "PostgreSQL + Drizzle · proyectos, roles y evidencias.",
    proofLayer: "Capa de prueba",
    proofLayerText: "Arbitrum Stylus · pruebas HashRush seleccionadas en testnet.",
    noWallet: "No se requiere wallet para explorar",
    notDeployed: "Registro todavía no desplegado",
    contactTitle: "¿Construimos algo verificable?",
    contactText:
      "Envíame un brief concreto o escríbeme por el canal que prefieras.",
    location: "Santa Cruz de la Sierra · Bolivia",
    currentFocus: "Enfoque actual",
    focusValue: "Infraestructura verificable para IA",
    open: "Abrir",
    viewCaseStudy: "Ver caso de estudio",
    backToProjects: "Volver a proyectos",
    projectOverview: "Contexto del proyecto",
    contribution: "Mi contribución",
    systemArchitecture: "Arquitectura del sistema",
    currentStatus: "Estado actual",
    projectEvidence: "Evidencia pública",
    ownership: "Autoría",
    network: "Red",
    technology: "Tecnologías",
    navLabel: "Navegación principal",
    language: "Idioma",
    bodyOfWork: "Una trayectoria, no una plantilla",
    bodyTitle: "Mucho más que una lista de repositorios.",
    bodyIntro:
      "Cada imagen abre un sistema real: productos propios, contribuciones en equipo, juegos experimentales y protocolos públicos con su contexto y evidencia.",
    authored: "Autoría y rol visibles",
    evidenceFirst: "Evidencia pública",
    builtAcross: "Producto · IA · Web3 · Juegos",
    conceptualVisual: "Visual conceptual",
    deployedVisual: "Captura real",
    seeAllWork: "Ver archivo completo",
    personalStatement: "Diseño, código y criterio técnico bajo una sola firma.",
    statementText:
      "Me muevo entre producto e infraestructura porque los sistemas difíciles rara vez respetan las fronteras de un cargo.",
    startConversation: "Iniciar una conversación",
  },
  en: {
    overview: "Overview",
    projects: "Projects",
    arcade: "Arcade",
    registry: "Registry",
    contact: "Contact",
    console: "Portfolio",
    portfolioLive: "Portfolio live",
    professionalProfile: "Professional profile",
    selectedWork: "Selected work",
    gameLaboratory: "Game laboratory",
    portfolioArchitecture: "Portfolio architecture",
    contactChannels: "Contact channels",
    results: "projects",
    available: "Available to build",
    heroEyebrow: "Rodrigo Ricaldez · Full Stack Web3 Developer · Bolivia",
    title: "I build complete systems. From first pixel to final test.",
    intro:
      "I’m Nadevrix: I design and build products, protocols, and digital experiences end to end — interface, backend, data, AI, contracts, and infrastructure.",
    explore: "Explore projects",
    architecture: "View architecture",
    publicProjects: "public projects",
    authoredSystems: "authored systems",
    teamBuilds: "team projects",
    networks: "networks explored",
    systemState: "System status",
    portfolioFrontend: "Portfolio interface",
    online: "Online",
    contentDatabase: "Content database",
    databaseConnected: "PostgreSQL connected",
    planned: "Planned",
    onchainRegistry: "On-chain evidence registry",
    testnetFirst: "Testnet first",
    explorerTitle: "Project explorer",
    explorerIntro:
      "Filter by ownership and open public evidence without losing context.",
    all: "All",
    independent: "Independent",
    team: "Team work",
    games: "Games",
    individual: "Independent",
    collaborative: "Team",
    role: "Role",
    evidence: "Evidence",
    deployedCapture: "Deployment capture",
    arcadeEyebrow: "Games · Arbitrum Stylus",
    arcadeTitle: "Compute Arcade",
    arcadeIntro:
      "Five public games share deterministic Rust/Wasm engines; every accepted simulation and score is validated outside JavaScript.",
    research: "Five public demos",
    noFakeDeploy:
      "All five games and the verified leaderboard are live. The Stylus contract passed predeployment validation and is awaiting its public testnet address.",
    openRepository: "Open-source repository",
    viewSource: "Play",
    computation: "Verifiable compute",
    registryEyebrow: "Portfolio architecture",
    registryTitle: "The application proves the stack it describes.",
    registryIntro:
      "The interface works without a wallet or blockchain. PostgreSQL stores profiles and results; Arbitrum Stylus anchors only proofs a player chooses to publish.",
    publicLayer: "Public layer",
    publicLayerText: "Next.js on Vercel · fast, indexable, and accessible.",
    dataLayer: "Data layer",
    dataLayerText: "PostgreSQL + Drizzle · projects, roles, and evidence.",
    proofLayer: "Proof layer",
    proofLayerText: "Arbitrum Stylus · selected HashRush proofs on testnet.",
    noWallet: "No wallet required to explore",
    notDeployed: "Registry not deployed yet",
    contactTitle: "Shall we build something verifiable?",
    contactText: "Send a concise brief or reach me through your preferred channel.",
    location: "Santa Cruz de la Sierra · Bolivia",
    currentFocus: "Current focus",
    focusValue: "Verifiable AI infrastructure",
    open: "Open",
    viewCaseStudy: "View case study",
    backToProjects: "Back to projects",
    projectOverview: "Project context",
    contribution: "My contribution",
    systemArchitecture: "System architecture",
    currentStatus: "Current status",
    projectEvidence: "Public evidence",
    ownership: "Ownership",
    network: "Network",
    technology: "Technologies",
    navLabel: "Primary navigation",
    language: "Language",
    bodyOfWork: "A body of work, not a template",
    bodyTitle: "Much more than a repository list.",
    bodyIntro:
      "Every image opens a real system: authored products, team contributions, experimental games, and public protocols with their context and evidence.",
    authored: "Authorship and role visible",
    evidenceFirst: "Public evidence",
    builtAcross: "Product · AI · Web3 · Games",
    conceptualVisual: "Concept visual",
    deployedVisual: "Live capture",
    seeAllWork: "View complete archive",
    personalStatement: "Design, code, and technical judgment under one signature.",
    statementText:
      "I move between product and infrastructure because difficult systems rarely respect the boundaries of a job title.",
    startConversation: "Start a conversation",
  },
} as const;

const socialLinks = [
  ["GitHub", "https://github.com/nadevrix"],
  ["LinkedIn", "https://www.linkedin.com/in/nadevrix/"],
  ["X", "https://x.com/nadevrix"],
  ["Telegram", "https://t.me/nadevrix"],
  ["DoraHacks", "https://dorahacks.io/hacker/nadevrix"],
] as const;

const conceptVisuals: Record<
  string,
  { src: string; alt: Record<Locale, string> }
> = {
  orquevrix: {
    src: "/orquevrix-concept.webp",
    alt: {
      es: "Visual conceptual del sistema de orquestación verificable Orquevrix",
      en: "Conceptual visual of the Orquevrix verifiable orchestration system",
    },
  },
  "vaim-1": {
    src: "/vaim-concept.webp",
    alt: {
      es: "Visual conceptual de medición y recibos verificables para VAIM-1",
      en: "Conceptual visual of verifiable metering and receipts for VAIM-1",
    },
  },
};

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <path
        d="M4 12 12 4m0 0H5.75M12 4v6.25"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <rect x="2" y="2" width="4" height="4" rx=".5" />
      <rect x="10" y="2" width="4" height="4" rx=".5" />
      <rect x="2" y="10" width="4" height="4" rx=".5" />
      <rect x="10" y="10" width="4" height="4" rx=".5" />
    </svg>
  );
}

function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const t = copy[locale];
  const category = projectCategories.find((item) => item.id === project.category);
  const conceptVisual = conceptVisuals[project.id];
  const previewSource = conceptVisual?.src ?? project.preview?.src;
  const previewAlt = conceptVisual
    ? conceptVisual.alt[locale]
    : project.preview
      ? localize(project.preview.alt, locale)
      : project.name;

  return (
    <article className="project-card">
      <div className="project-card-top">
        <div className="project-id">
          <span>{project.id}</span>
          <strong>{project.name}</strong>
        </div>
        <span className="status-badge">{localize(project.stage, locale)}</span>
      </div>

      {previewSource ? (
        <Link
          className="project-preview"
          href={`/${locale}/projects/${project.id}`}
          aria-label={`${t.open}: ${project.name}`}
        >
          <Image
            src={previewSource}
            alt={previewAlt}
            width={1440}
            height={900}
            loading="eager"
            sizes="(max-width: 900px) 100vw, 50vw"
          />
          <span>{conceptVisual ? t.conceptualVisual : t.deployedCapture}</span>
        </Link>
      ) : null}

      <div className="project-meta-row">
        <span>{category ? localize(category.label, locale) : project.category}</span>
        <span>{project.network ?? "Web"}</span>
        <span>
          {project.ownership === "independent" ? t.individual : t.collaborative}
        </span>
      </div>

      <p className="project-kind">{localize(project.kind, locale)}</p>
      <p className="project-description">{localize(project.description, locale)}</p>

      <dl className="project-role">
        <dt>{t.role}</dt>
        <dd>{localize(project.role, locale)}</dd>
      </dl>

      {project.proof ? (
        <div className="proof-line">
          <span aria-hidden="true" />
          {localize(project.proof, locale)}
        </div>
      ) : null}

      <div className="tag-row">
        {project.stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <div className="project-links" aria-label={`${t.evidence}: ${project.name}`}>
        <Link href={`/${locale}/projects/${project.id}`}>
          {t.viewCaseStudy}
          <ArrowIcon />
        </Link>
        {project.links.map((link) => {
          const external = link.href.startsWith("http");
          const href = link.href.startsWith("#")
            ? `/${locale}/${link.href.slice(1)}`
            : link.href;

          return (
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              key={link.href}
            >
              {localize(link.label, locale)}
              <ArrowIcon />
            </a>
          );
        })}
      </div>
    </article>
  );
}

function ProjectDetail({ project, locale }: { project: Project; locale: Locale }) {
  const t = copy[locale];
  const category = projectCategories.find((item) => item.id === project.category);
  const conceptVisual = conceptVisuals[project.id];
  const previewSource = conceptVisual?.src ?? project.preview?.src;
  const previewAlt = conceptVisual
    ? conceptVisual.alt[locale]
    : project.preview
      ? localize(project.preview.alt, locale)
      : project.name;

  return (
    <section className="app-section project-detail-section">
      <Link className="detail-back" href={`/${locale}/projects`}>
        <span aria-hidden="true">←</span> {t.backToProjects}
      </Link>

      <header className="detail-hero">
        <div className="detail-heading">
          <div className="detail-eyebrow">
            <span>{category ? localize(category.label, locale) : project.category}</span>
            <i>{localize(project.stage, locale)}</i>
          </div>
          <h1>{project.name}</h1>
          <p>{localize(project.description, locale)}</p>
        </div>

        <dl className="detail-summary-grid">
          <div>
            <dt>{t.role}</dt>
            <dd>{localize(project.role, locale)}</dd>
          </div>
          <div>
            <dt>{t.ownership}</dt>
            <dd>
              {project.ownership === "independent"
                ? t.individual
                : t.collaborative}
            </dd>
          </div>
          <div>
            <dt>{t.network}</dt>
            <dd>{project.network ?? "Web"}</dd>
          </div>
        </dl>
      </header>

      {previewSource ? (
        <div className="detail-preview">
          <Image
            src={previewSource}
            alt={previewAlt}
            width={1440}
            height={900}
            priority
            sizes="(max-width: 900px) 100vw, 75vw"
          />
          <span>{conceptVisual ? t.conceptualVisual : t.deployedCapture}</span>
        </div>
      ) : null}

      <div className="detail-layout">
        <article className="detail-panel detail-context">
          <span className="detail-index">01</span>
          <h2>{t.projectOverview}</h2>
          <p>{localize(project.caseStudy.context, locale)}</p>
        </article>

        <article className="detail-panel">
          <span className="detail-index">02</span>
          <h2>{t.contribution}</h2>
          <ul className="detail-list">
            {project.caseStudy.contributions.map((contribution) => (
              <li key={contribution.es}>{localize(contribution, locale)}</li>
            ))}
          </ul>
        </article>

        <article className="detail-panel">
          <span className="detail-index">03</span>
          <h2>{t.systemArchitecture}</h2>
          <ol className="architecture-list">
            {project.caseStudy.architecture.map((item, index) => (
              <li key={item.es}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {localize(item, locale)}
              </li>
            ))}
          </ol>
        </article>

        <aside className="detail-panel detail-evidence">
          <span className="detail-index">04</span>
          <h2>{t.currentStatus}</h2>
          <p>{localize(project.caseStudy.statusNote, locale)}</p>
          {project.proof ? (
            <div className="proof-line">
              <span aria-hidden="true" />
              {localize(project.proof, locale)}
            </div>
          ) : null}

          <h3>{t.technology}</h3>
          <div className="tag-row">
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <h3>{t.projectEvidence}</h3>
          <div className="detail-actions">
            {project.links.map((link) => {
              const external = link.href.startsWith("http");
              const href = link.href.startsWith("#")
                ? `/${locale}/${link.href.slice(1)}`
                : link.href;

              return (
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  key={link.href}
                >
                  {localize(link.label, locale)} <ArrowIcon />
                </a>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
}

export function PortfolioApp({
  locale,
  view,
  projectId,
  projectList = staticProjects,
  contentSource = "static",
  contactEnabled = false,
}: {
  locale: Locale;
  view: PortfolioView;
  projectId?: string;
  projectList?: Project[];
  contentSource?: "database" | "static";
  contactEnabled?: boolean;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const t = copy[locale];
  const alternateLocale = locale === "es" ? "en" : "es";
  const selectedProject = projectList.find((project) => project.id === projectId);
  const activeView = view === "project" ? "projects" : view;
  const databaseActive = contentSource === "database";
  const projectMetrics = {
    publicProjects: projectList.length,
    authoredSystems: projectList.filter(
      (project) =>
        project.ownership === "independent" && project.category !== "games",
    ).length,
    teamBuilds: projectList.filter((project) => project.ownership === "team")
      .length,
    networks: new Set(
      projectList.flatMap((project) =>
        project.network?.split("·").map((network) => network.trim()) ?? [],
      ),
    ).size,
  };
  const featuredProjectIds = [
    "stellar-flash",
    "orquevrix",
    "compute-arcade",
    "pollar",
    "hivework",
  ];
  const featuredProjects = featuredProjectIds
    .map((id) => projectList.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project));

  const filteredProjects = useMemo(() => {
    if (filter === "all") return projectList;
    if (filter === "games") {
      return projectList.filter((project) => project.category === "games");
    }
    return projectList.filter((project) => project.ownership === filter);
  }, [filter, projectList]);

  const navigation = [
    ["overview", t.overview, `/${locale}`],
    ["arcade", t.arcade, `/${locale}/arcade`],
    ["projects", t.projects, `/${locale}/projects`],
    ["registry", t.registry, `/${locale}/registry`],
    ["contact", t.contact, `/${locale}/contact`],
  ] as const;

  const alternateHref =
    view === "project" && projectId
      ? `/${alternateLocale}/projects/${projectId}`
      : view === "overview"
      ? `/${alternateLocale}`
      : `/${alternateLocale}/${view}`;

  const filters: Array<[Filter, string]> = [
    ["all", t.all],
    ["independent", t.independent],
    ["team", t.team],
    ["games", t.games],
  ];

  return (
    <div className="portfolio-app">
      <aside className="app-sidebar">
        <Link className="brand" href={`/${locale}`} aria-label="Nadevrix">
          <Image
            className="brand-logo"
            src="/nadevrix-logo.png"
            width={48}
            height={48}
            alt=""
            priority
          />
          <span className="brand-copy">
            <strong>NADEVRIX</strong>
            <small>Rodrigo Ricaldez</small>
          </span>
        </Link>

        <div className="sidebar-identity">
          <span>DEVELOPER FULL STACK WEB3</span>
          <strong>FULL-STACK · AI · WEB3</strong>
        </div>

        <nav aria-label={t.navLabel}>
          {navigation.map(([id, label, href], index) => (
            <Link
              className={activeView === id ? "active" : undefined}
              aria-current={activeView === id ? "page" : undefined}
              href={href}
              key={href}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-foot">
          <span className="network-dot" />
          <p>{t.available}</p>
          <small>UTC−04:00 · BO</small>
        </div>
      </aside>

      <main className="app-main">
        <header className="app-topbar">
          <div className="breadcrumb">
            <GridIcon />
            <span>nadevrix</span>
            <i>/</i>
            <strong>
              {view === "project"
                ? selectedProject?.name
                : navigation.find(([id]) => id === view)?.[1] ?? t.console}
            </strong>
          </div>

          <div className="topbar-actions">
            <span className="runtime-status">
              <i /> {t.portfolioLive}
            </span>
            <div className="language-switch" aria-label={t.language}>
              <span aria-current="page">{locale.toUpperCase()}</span>
              <Link href={alternateHref}>
                {alternateLocale.toUpperCase()}
              </Link>
            </div>
          </div>
        </header>

        <div className="mobile-navigation" aria-label={t.navLabel}>
          {navigation.map(([id, label, href]) => (
            <Link
              className={activeView === id ? "active" : undefined}
              aria-current={activeView === id ? "page" : undefined}
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </div>

        {view === "overview" ? (
          <section id="overview" className="app-section overview-section">
            <div className="personal-hero">
              <Image
                className="personal-hero-background"
                src="/portfolio-universe.webp"
                alt=""
                fill
                priority
                sizes="100vw"
              />
              <div className="personal-hero-shade" aria-hidden="true" />

              <div className="personal-hero-copy">
                <p className="personal-eyebrow"><span />{t.heroEyebrow}</p>
                <h1>{t.title}</h1>
                <p>{t.intro}</p>
                <div className="personal-actions">
                  <Link className="personal-primary" href={`/${locale}/projects`}>
                    {t.explore} <ArrowIcon />
                  </Link>
                  <Link className="personal-secondary" href={`/${locale}/contact`}>
                    {t.startConversation}
                  </Link>
                </div>
                <ul className="personal-credentials" aria-label={t.professionalProfile}>
                  <li>{t.authored}</li>
                  <li>{t.evidenceFirst}</li>
                  <li>{t.builtAcross}</li>
                </ul>
              </div>

              <aside className="portrait-card">
                <div className="portrait-frame">
                  <Image
                    src="/rodrigo-ricaldez.jpg"
                    alt="Rodrigo Ricaldez Martinez"
                    width={480}
                    height={480}
                    priority
                    className="portrait-image"
                  />
                </div>
                <div className="portrait-card-copy">
                  <span><i />{t.available}</span>
                  <strong>Rodrigo Ricaldez</strong>
                  <small>NADEVRIX / DEVELOPER FULL STACK WEB3</small>
                </div>
              </aside>

              <span className="personal-hero-index">N / 01</span>
            </div>

            <div className="portfolio-metrics" aria-label={t.systemState}>
              {[
                [String(projectMetrics.publicProjects).padStart(2, "0"), t.publicProjects],
                [String(projectMetrics.authoredSystems).padStart(2, "0"), t.authoredSystems],
                [String(projectMetrics.teamBuilds).padStart(2, "0"), t.teamBuilds],
                [String(projectMetrics.networks).padStart(2, "0"), t.networks],
              ].map(([value, label]) => (
                <div key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <section className="home-work-showcase" id="work">
              <header className="home-section-heading">
                <div>
                  <p className="personal-eyebrow"><span />{t.bodyOfWork}</p>
                  <h2>{t.bodyTitle}</h2>
                </div>
                <p>{t.bodyIntro}</p>
              </header>

              <div className="featured-project-grid">
                {featuredProjects.map((project, index) => {
                  const concept = conceptVisuals[project.id];
                  const imageSource = concept?.src ?? project.preview?.src;
                  const imageAlt = concept
                    ? concept.alt[locale]
                    : project.preview
                      ? localize(project.preview.alt, locale)
                      : project.name;

                  return (
                    <article
                      className={`featured-project featured-project-${index + 1}`}
                      key={project.id}
                    >
                      <Link href={`/${locale}/projects/${project.id}`}>
                        <figure>
                          {imageSource ? (
                            <Image
                              src={imageSource}
                              alt={imageAlt}
                              fill
                              sizes="(max-width: 760px) 100vw, (max-width: 1200px) 60vw, 45vw"
                            />
                          ) : null}
                          <span className="featured-media-type">
                            {concept ? t.conceptualVisual : t.deployedVisual}
                          </span>
                        </figure>
                        <div className="featured-project-copy">
                          <div>
                            <span>{project.id.replaceAll("-", " / ")}</span>
                            <i>{localize(project.stage, locale)}</i>
                          </div>
                          <h3>{project.name}</h3>
                          <p>{localize(project.description, locale)}</p>
                          <footer>
                            <span>{localize(project.role, locale)}</span>
                            <ArrowIcon />
                          </footer>
                        </div>
                      </Link>
                    </article>
                  );
                })}
              </div>

              <Link className="archive-link" href={`/${locale}/projects`}>
                <span>{t.seeAllWork}</span>
                <strong>{String(projectList.length).padStart(2, "0")}</strong>
                <ArrowIcon />
              </Link>
            </section>

            <section className="personal-manifesto">
              <div className="manifesto-copy">
                <p className="personal-eyebrow"><span />N / SIGNATURE</p>
                <h2>{t.personalStatement}</h2>
                <p>{t.statementText}</p>
              </div>
              <div className="manifesto-stack" aria-label={t.technology}>
                {["TypeScript", "Rust", "Next.js", "PostgreSQL", "Soroban", "Solana", "WebAssembly", "AI / RAG"].map((item, index) => (
                  <span key={item}><i>{String(index + 1).padStart(2, "0")}</i>{item}</span>
                ))}
              </div>
            </section>

            <section className="arcade-filmstrip" aria-label={t.gameLaboratory}>
              <header>
                <span>{t.gameLaboratory}</span>
                <Link href={`/${locale}/arcade`}>{t.viewSource} <ArrowIcon /></Link>
              </header>
              <div>
                {arcadeModes.map((mode) => (
                  <Link href={`/${locale}/arcade`} key={mode.name}>
                    <figure>
                      {mode.preview ? <Image src={mode.preview} alt="" fill sizes="260px" /> : null}
                    </figure>
                    <span>{mode.name}</span>
                  </Link>
                ))}
              </div>
            </section>

            <section className="home-contact-cta">
              <p>{t.location}</p>
              <h2>{t.contactTitle}</h2>
              <Link href={`/${locale}/contact`}>{t.startConversation} <ArrowIcon /></Link>
            </section>
          </section>
        ) : null}

        {view === "projects" ? (
        <section id="projects" className="app-section projects-section">
          <div className="section-title-row">
            <div>
              <div className="console-label">
                <span>{t.selectedWork}</span>
                <small>03 / 05</small>
              </div>
              <h2>{t.explorerTitle}</h2>
              <p>{t.explorerIntro}</p>
            </div>
            <div className="filter-bar" role="group" aria-label={t.explorerTitle}>
              {filters.map(([value, label]) => (
                <button
                  type="button"
                  className={filter === value ? "active" : undefined}
                  aria-pressed={filter === value}
                  onClick={() => setFilter(value)}
                  key={value}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="result-bar">
            <span>{filters.find(([value]) => value === filter)?.[1]}</span>
            <strong>
              {String(filteredProjects.length).padStart(2, "0")} {t.results}
            </strong>
          </div>
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <ProjectCard project={project} locale={locale} key={project.id} />
            ))}
          </div>
        </section>
        ) : null}

        {view === "project" && selectedProject ? (
          <ProjectDetail project={selectedProject} locale={locale} />
        ) : null}

        {view === "arcade" ? (
        <section id="arcade" className="app-section arcade-section">
          <div className="section-title-row">
            <div>
              <div className="console-label">
                <span>{t.gameLaboratory}</span>
                <small>02 / 05</small>
              </div>
              <p className="eyebrow">{t.arcadeEyebrow}</p>
              <h2>{t.arcadeTitle}</h2>
              <p>{t.arcadeIntro}</p>
            </div>
            <div className="research-status">
              <span className="status-light planned" />
              <div>
                <strong>{t.research}</strong>
                <p>{t.noFakeDeploy}</p>
                <a
                  className="arcade-repo-link"
                  href="https://github.com/nadevrix/compute-arcade"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.openRepository} <ArrowIcon />
                </a>
              </div>
            </div>
          </div>

          <div className="arcade-grid">
            {arcadeModes.map((mode, index) => (
              <article className="arcade-card" key={mode.name}>
                <header>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <i className={mode.available ? "available" : undefined}>
                    {localize(mode.stage, locale)}
                  </i>
                </header>
                <div className="game-visual" aria-hidden="true">
                  {mode.preview ? (
                    <Image src={mode.preview} alt="" fill sizes="240px" />
                  ) : (
                    <span>{mode.name.slice(0, 2).toUpperCase()}</span>
                  )}
                </div>
                <h3>{mode.name}</h3>
                <p>{localize(mode.mechanic, locale)}</p>
                <dl>
                  <dt>{t.computation}</dt>
                  <dd>{localize(mode.compute, locale)}</dd>
                </dl>
                {mode.href ? (
                  <a href={mode.href} target="_blank" rel="noreferrer">
                    {t.viewSource} <ArrowIcon />
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </section>
        ) : null}

        {view === "registry" ? (
        <section id="registry" className="app-section registry-section">
          <div className="registry-copy">
            <div className="console-label">
              <span>{t.portfolioArchitecture}</span>
              <small>04 / 05</small>
            </div>
            <p className="eyebrow">{t.registryEyebrow}</p>
            <h2>{t.registryTitle}</h2>
            <p>{t.registryIntro}</p>
            <div className="registry-flags">
              <span>{t.noWallet}</span>
              {databaseActive ? <span>{t.databaseConnected}</span> : null}
              <span>{t.notDeployed}</span>
            </div>
          </div>

          <div className="architecture-stack">
            {[
              ["01", t.publicLayer, t.publicLayerText, t.online],
              ["02", t.dataLayer, t.dataLayerText, t.planned],
              ["03", t.proofLayer, t.proofLayerText, t.planned],
            ].map(([number, title, description, state], index) => (
              <div className="architecture-node" key={number}>
                <span>{number}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{description}</p>
                </div>
                <i>{state}</i>
                {index < 2 ? <b aria-hidden="true">↓</b> : null}
              </div>
            ))}
          </div>
        </section>
        ) : null}

        {view === "contact" ? (
        <footer id="contact" className="app-section app-footer">
          <div className="contact-intro-panel">
            <div className="console-label">
              <span>{t.contactChannels}</span>
              <small>05 / 05</small>
            </div>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>
            <div className="social-grid">
              {socialLinks.map(([label, href]) => (
                <a href={href} target="_blank" rel="noreferrer" key={label}>
                  {label} <ArrowIcon />
                </a>
              ))}
            </div>
          </div>
          <ContactForm locale={locale} enabled={contactEnabled} />
        </footer>
        ) : null}
      </main>
    </div>
  );
}
