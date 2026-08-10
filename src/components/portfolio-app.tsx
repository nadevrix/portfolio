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
    title: "Full-stack Web3, de la interfaz al contrato.",
    intro:
      "Soy Rodrigo Ricaldez Martínez. Diseño productos completos con contratos inteligentes, backend, datos, interfaces e infraestructura de producción.",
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
    title: "Full-stack Web3, from interface to contract.",
    intro:
      "I’m Rodrigo Ricaldez Martínez. I design complete products across smart contracts, backend systems, data, interfaces, and production infrastructure.",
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
  },
} as const;

const socialLinks = [
  ["GitHub", "https://github.com/nadevrix"],
  ["LinkedIn", "https://www.linkedin.com/in/nadevrix/"],
  ["X", "https://x.com/nadevrix"],
  ["Telegram", "https://t.me/nadevrix"],
  ["DoraHacks", "https://dorahacks.io/hacker/nadevrix"],
] as const;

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

  return (
    <article className="project-card">
      <div className="project-card-top">
        <div className="project-id">
          <span>{project.id}</span>
          <strong>{project.name}</strong>
        </div>
        <span className="status-badge">{localize(project.stage, locale)}</span>
      </div>

      {project.preview ? (
        <a
          className="project-preview"
          href={project.links[0].href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${t.open}: ${project.name}`}
        >
          <Image
            src={project.preview.src}
            alt={localize(project.preview.alt, locale)}
            width={1440}
            height={900}
            loading="eager"
            sizes="(max-width: 900px) 100vw, 50vw"
          />
          <span>{t.deployedCapture}</span>
        </a>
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

      {project.preview ? (
        <div className="detail-preview">
          <Image
            src={project.preview.src}
            alt={localize(project.preview.alt, locale)}
            width={1440}
            height={900}
            priority
            sizes="(max-width: 900px) 100vw, 75vw"
          />
          <span>{t.deployedCapture}</span>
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
        </Link>

        <div className="sidebar-identity">
          <span>RODRIGO RICALDEZ</span>
          <strong>FULL-STACK WEB3</strong>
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
          <div className="console-label">
            <span>{t.professionalProfile}</span>
            <small>01 / 05</small>
          </div>

          <div className="overview-grid">
            <article className="identity-panel">
              <div className="identity-copy">
                <div className="availability">
                  <span /> {t.available}
                </div>
                <h1>{t.title}</h1>
                <p>{t.intro}</p>
                <div className="action-row">
                  <Link className="action-primary" href={`/${locale}/projects`}>
                    {t.explore} <span>→</span>
                  </Link>
                  <Link className="action-secondary" href={`/${locale}/registry`}>
                    {t.architecture}
                  </Link>
                </div>
              </div>

              <div className="profile-module">
                <div className="profile-image-wrap">
                  <Image
                    src="/rodrigo-ricaldez.jpg"
                    alt="Rodrigo Ricaldez Martínez"
                    width={240}
                    height={240}
                    priority
                    className="profile-image"
                  />
                  <span className="scan-line" aria-hidden="true" />
                </div>
                <dl>
                  <div>
                    <dt>{t.location}</dt>
                    <dd>17.7833° S / 63.1821° W</dd>
                  </div>
                  <div>
                    <dt>{t.currentFocus}</dt>
                    <dd>{t.focusValue}</dd>
                  </div>
                </dl>
              </div>
            </article>

            <div className="metric-grid">
              {[
                [
                  String(projectMetrics.publicProjects).padStart(2, "0"),
                  t.publicProjects,
                ],
                [
                  String(projectMetrics.authoredSystems).padStart(2, "0"),
                  t.authoredSystems,
                ],
                [
                  String(projectMetrics.teamBuilds).padStart(2, "0"),
                  t.teamBuilds,
                ],
                [
                  String(projectMetrics.networks).padStart(2, "0"),
                  t.networks,
                ],
              ].map(([value, label]) => (
                <article className="metric-card" key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </article>
              ))}
            </div>

            <article className="system-status-panel">
              <header>
                <span>{t.systemState}</span>
                <small>v0.2.0</small>
              </header>
              {[
                [t.portfolioFrontend, t.online, "ready"],
                [
                  t.contentDatabase,
                  databaseActive ? t.online : t.planned,
                  databaseActive ? "ready" : "planned",
                ],
                [t.onchainRegistry, t.testnetFirst, "planned"],
              ].map(([label, status, state]) => (
                <div className="status-row" key={label}>
                  <span className={`status-light ${state}`} />
                  <p>{label}</p>
                  <strong>{status}</strong>
                </div>
              ))}
            </article>
          </div>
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
