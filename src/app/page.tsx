import Image from "next/image";
import {
  arcadeModes,
  independentProjectGroups,
  teamProjectGroups,
  type Project,
  type ProjectGroup,
} from "@/data/projects";

const socialLinks = [
  ["GitHub", "https://github.com/nadevrix"],
  ["LinkedIn", "https://www.linkedin.com/in/nadevrix/"],
  ["X", "https://x.com/nadevrix"],
  ["Telegram", "https://t.me/nadevrix"],
  ["DoraHacks", "https://dorahacks.io/hacker/nadevrix"],
] as const;

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4">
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

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card group">
      <div className="flex items-start justify-between gap-5">
        <div>
          <span className="font-mono text-xs text-[var(--muted)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="project-kind">{project.kind}</p>
        </div>
        <span className="status-pill">{project.stage}</span>
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-2xl font-semibold tracking-[-0.04em]">
            {project.name}
          </h3>
        </div>
        <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
          {project.description}
        </p>
      </div>

      <div className="mt-8 border-t border-[var(--line)] pt-5">
        <p className="text-sm text-[var(--foreground)]">{project.role}</p>
        {project.proof ? (
          <p className="mt-1 text-xs text-[var(--accent)]">{project.proof}</p>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span className="tech-tag" key={item}>
              {item}
            </span>
          ))}
        </div>
        <div className="project-actions">
          {project.links.map((link) => {
            const external = link.href.startsWith("http");

            return (
              <a
                href={link.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                key={`${project.name}-${link.label}`}
              >
                {link.label}
                <ArrowIcon />
              </a>
            );
          })}
        </div>
      </div>
    </article>
  );
}

function ProjectGroups({
  groups,
  section,
}: {
  groups: ProjectGroup[];
  section: string;
}) {
  return (
    <div className="project-groups">
      {groups.map((group, groupIndex) => {
        const offset = groups
          .slice(0, groupIndex)
          .reduce((total, item) => total + item.projects.length, 0);

        return (
          <div className="project-group" id={group.slug} key={group.slug}>
            <div className="project-group-heading">
              <span>
                {section}.{String(groupIndex + 1).padStart(2, "0")}
              </span>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
            </div>
            <div className="project-grid">
              {group.projects.map((project, projectIndex) => (
                <ProjectCard
                  project={project}
                  index={offset + projectIndex}
                  key={project.name}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="#top" className="wordmark" aria-label="Nadevrix home">
          N<span>/</span>R
        </a>
        <nav aria-label="Primary navigation" className="hidden gap-7 md:flex">
          <a href="#independent">Independent</a>
          <a href="#team">Team work</a>
          <a href="#compute-arcade">Arcade</a>
          <a href="#architecture">Architecture</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          className="header-link"
          href="https://github.com/nadevrix"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <ArrowIcon />
        </a>
      </header>

      <section id="top" className="hero-section section-shell">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pulse-dot" />
            Santa Cruz de la Sierra · Bolivia
          </div>
          <h1>
            I build full-stack
            <span>Web3 systems.</span>
          </h1>
          <p className="hero-intro">
            I&apos;m Rodrigo Ricaldez Martínez — a developer working across
            smart contracts, backend systems, data, interfaces, and production
            infrastructure.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="primary-button" href="#independent">
              Explore selected work
              <span aria-hidden="true">↓</span>
            </a>
            <a className="secondary-button" href="#architecture">
              View system approach
            </a>
          </div>
        </div>

        <div className="portrait-wrap">
          <div className="portrait-frame">
            <Image
              src="/rodrigo-ricaldez.jpg"
              alt="Portrait of Rodrigo Ricaldez Martínez"
              width={480}
              height={480}
              priority
              sizes="(max-width: 768px) 85vw, 38vw"
              className="portrait-image"
            />
            <div className="portrait-index" aria-hidden="true">
              00 / NADEV RIX
            </div>
          </div>
          <div className="registry-card">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                Current focus
              </span>
              <p className="mt-1 text-sm">Verifiable AI infrastructure</p>
            </div>
            <span className="registry-node" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="capability-strip" aria-label="Core capabilities">
        {[
          "Smart contracts",
          "Backend & data",
          "Product interfaces",
          "Infrastructure",
        ].map((capability, index) => (
          <div key={capability}>
            <span>0{index + 1}</span>
            {capability}
          </div>
        ))}
      </section>

      <section id="independent" className="section-shell content-section">
        <div className="section-heading">
          <div>
            <p className="section-kicker">01 / Independent work</p>
            <h2>Built end to end.</h2>
          </div>
          <p>
            Projects where I own the architecture and execution across the
            complete system.
          </p>
        </div>
        <ProjectGroups groups={independentProjectGroups} section="01" />
      </section>

      <section id="team" className="section-shell content-section border-section">
        <div className="section-heading">
          <div>
            <p className="section-kicker">02 / Team work</p>
            <h2>Built with strong teams.</h2>
          </div>
          <p>
            My role is stated explicitly. Each link leads to a public product,
            repository, or result.
          </p>
        </div>
        <ProjectGroups groups={teamProjectGroups} section="02" />
      </section>

      <section id="compute-arcade" className="arcade-section">
        <div className="section-shell">
          <div className="section-heading arcade-heading">
            <div>
              <p className="section-kicker">03 / Games · Arbitrum Stylus</p>
              <h2>Five engines. One Rust core.</h2>
            </div>
            <p>
              A planned collection of short games that run instantly in browser
              Wasm and can verify selected results with Arbitrum Stylus.
            </p>
          </div>

          <div className="arcade-status">
            <span>Current state</span>
            <strong>Architecture & research</strong>
            <p>
              No game or contract is presented as complete yet. Each mode will be
              prototyped locally before any testnet deployment.
            </p>
          </div>

          <div className="arcade-grid">
            {arcadeModes.map((mode, index) => (
              <article className="arcade-mode" key={mode.name}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{mode.name}</h3>
                <p>{mode.mechanic}</p>
                <dl>
                  <dt>Verifiable compute</dt>
                  <dd>{mode.compute}</dd>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="architecture" className="architecture-section">
        <div className="section-shell architecture-grid">
          <div>
            <p className="section-kicker">04 / Portfolio architecture</p>
            <h2 className="architecture-title">
              A portfolio that proves the stack it describes.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)]">
              The public experience starts static and fast. PostgreSQL will own
              rich project content; a focused Soroban registry will anchor hashes
              and milestones that are worth verifying on-chain.
            </p>
          </div>

          <div className="system-map" aria-label="Planned system architecture">
            <div className="system-node">
              <span>01</span>
              <div>
                <strong>Next.js · Vercel</strong>
                <p>Public experience and private content operations.</p>
              </div>
            </div>
            <div className="system-connector" aria-hidden="true">
              <span />
            </div>
            <div className="system-node">
              <span>02</span>
              <div>
                <strong>PostgreSQL · Drizzle</strong>
                <p>Projects, roles, evidence, releases, and deployments.</p>
              </div>
            </div>
            <div className="system-connector" aria-hidden="true">
              <span />
            </div>
            <div className="system-node accent-node">
              <span>03</span>
              <div>
                <strong>Stellar · Soroban</strong>
                <p>Testnet-first attestations for selected project milestones.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="section-shell site-footer">
        <div>
          <p className="section-kicker">05 / Contact</p>
          <h2>Let&apos;s build something verifiable.</h2>
        </div>
        <div className="footer-links">
          {socialLinks.map(([label, href]) => (
            <a href={href} target="_blank" rel="noreferrer" key={label}>
              {label}
              <ArrowIcon />
            </a>
          ))}
        </div>
        <div className="footer-base">
          <span>Rodrigo Ricaldez Martínez</span>
          <span>Full-stack Web3 developer</span>
          <span>© 2026</span>
        </div>
      </footer>
    </main>
  );
}
