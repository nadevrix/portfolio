export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  kind: string;
  description: string;
  role: string;
  stage: string;
  stack: string[];
  links: ProjectLink[];
  proof?: string;
};

export type ProjectGroup = {
  slug: string;
  title: string;
  description: string;
  projects: Project[];
};

export const independentProjectGroups: ProjectGroup[] = [
  {
    slug: "products",
    title: "Products",
    description: "End-to-end applications with a defined user and product surface.",
    projects: [
      {
        name: "Orquevrix",
        kind: "Full-stack product",
        description:
          "A marketplace and visual orchestrator for verifiable AI work, with licensing, workflows, metering, and settlement on Stellar.",
        role: "Independent builder",
        stage: "In evaluation",
        stack: ["Rust", "Soroban", "TypeScript", "PostgreSQL"],
        links: [
          {
            label: "Repository",
            href: "https://github.com/nadevrix/Orquevrix",
          },
        ],
        proof: "4 contracts · 95 contract tests",
      },
    ],
  },
  {
    slug: "protocols",
    title: "Protocols & open standards",
    description: "Specifications and shared rules designed for other systems to implement.",
    projects: [
      {
        name: "VAIM-1",
        kind: "Open protocol",
        description:
          "An open specification for verifiable LLM inference metering, integer-only USDC charges, and signed usage receipts.",
        role: "Author",
        stage: "In evaluation",
        stack: ["Open spec", "JSON Schema", "USDC", "Stellar MPP"],
        links: [
          {
            label: "Specification",
            href: "https://github.com/nadevrix/vaim-1",
          },
        ],
        proof: "Public specification",
      },
    ],
  },
  {
    slug: "games",
    title: "Games",
    description: "Independent game experiments grouped by the network and engine they explore.",
    projects: [
      {
        name: "Nadevrix Compute Arcade",
        kind: "Arbitrum Stylus · Rust/Wasm",
        description:
          "Five experimental game engines sharing one Rust core across browser Wasm and Arbitrum Stylus verification.",
        role: "Independent builder",
        stage: "Planning",
        stack: ["Rust", "WebAssembly", "Arbitrum Stylus", "Next.js"],
        links: [{ label: "Concept", href: "#compute-arcade" }],
        proof: "Labyrinth · RayLab · Colony · HashRush · PixelForge",
      },
    ],
  },
];

export const teamProjectGroups: ProjectGroup[] = [
  {
    slug: "financial-infrastructure",
    title: "Financial infrastructure",
    description: "Payment, wallet, and settlement infrastructure for real products.",
    projects: [
      {
        name: "Pollar",
        kind: "Payments infrastructure",
        description:
          "Payment and wallet orchestration infrastructure for LATAM applications across Stellar and Solana.",
        role: "Core team · Full-stack Web3",
        stage: "Production",
        stack: ["Stellar", "Solana", "TypeScript", "SDK"],
        links: [
          { label: "Product", href: "https://www.pollar.xyz/" },
          {
            label: "Repository",
            href: "https://github.com/pollar-xyz/pollar",
          },
        ],
        proof: "Top 13 worldwide · The Bridge Accelerator",
      },
    ],
  },
  {
    slug: "onchain-protocols",
    title: "On-chain protocols",
    description: "Coordination and attribution logic backed by public networks.",
    projects: [
      {
        name: "Hivework",
        kind: "Attribution protocol",
        description:
          "A Solana protocol for conversion-based marketing attribution, where human and AI contributors share on-chain payouts.",
        role: "Cofounder · Full-stack engineer",
        stage: "Devnet",
        stack: ["Solana", "Anchor", "Next.js", "PostgreSQL"],
        links: [
          { label: "Live demo", href: "https://hivework-two.vercel.app/" },
          {
            label: "Repository",
            href: "https://github.com/aleregex/hivework",
          },
        ],
        proof: "2nd place in Bolivia · Dev3pack",
      },
    ],
  },
  {
    slug: "agent-systems",
    title: "AI & agent systems",
    description: "Products that coordinate agents, retrieval, interfaces, and persistent data.",
    projects: [
      {
        name: "Orchaix",
        kind: "Agent orchestration",
        description:
          "Agent-to-agent orchestration with retrieval, hardened APIs, and an interface for coordinating AI workflows.",
        role: "A2A, RAG, API, UI, deployment",
        stage: "Demo",
        stack: ["AI agents", "RAG", "TypeScript", "APIs"],
        links: [
          {
            label: "Repository",
            href: "https://github.com/nadevrix/orchaix",
          },
        ],
      },
      {
        name: "MentorIA",
        kind: "Agent product",
        description:
          "A team-built mentoring product combining agent architecture, persistent data, product calculations, and deployment.",
        role: "Agents, PostgreSQL, integration",
        stage: "Demo",
        stack: ["AI agents", "PostgreSQL", "Full stack"],
        links: [
          {
            label: "Repository",
            href: "https://github.com/nadevrix/MentorIA",
          },
        ],
      },
    ],
  },
  {
    slug: "web3-applications",
    title: "Web3 applications",
    description: "Collaborative product experiments delivered as working releases.",
    projects: [
      {
        name: "Prestache",
        kind: "Web3 MVP",
        description:
          "A Next.js and Web3 MVP built collaboratively and delivered as a working hackathon release.",
        role: "MVP foundation and release",
        stage: "MVP",
        stack: ["Next.js", "Web3", "TypeScript"],
        links: [
          {
            label: "Repository",
            href: "https://github.com/Prestacho/Prestacho",
          },
        ],
      },
    ],
  },
];

export const arcadeModes = [
  {
    name: "Labyrinth",
    mechanic: "Procedural maze and route optimization",
    compute: "Map generation, pathfinding, and run validation",
  },
  {
    name: "RayLab",
    mechanic: "Place mirrors and prisms to route light",
    compute: "Ray intersections, reflection, and target scoring",
  },
  {
    name: "Colony",
    mechanic: "Keep a cellular colony alive",
    compute: "Grid evolution across many deterministic generations",
  },
  {
    name: "HashRush",
    mechanic: "Solve harmless nonce-search challenges",
    compute: "Batched hashing and proof verification",
  },
  {
    name: "PixelForge",
    mechanic: "Create a deterministic visual fingerprint",
    compute: "Seeded procedural generation and output hashing",
  },
] as const;
