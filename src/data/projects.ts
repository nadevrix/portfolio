export type Project = {
  name: string;
  description: string;
  role: string;
  stage: string;
  stack: string[];
  href: string;
  proof?: string;
};

export const independentProjects: Project[] = [
  {
    name: "Orquevrix",
    description:
      "A marketplace and visual orchestrator for verifiable AI work, with licensing, workflows, metering, and settlement on Stellar.",
    role: "Independent builder",
    stage: "In evaluation",
    stack: ["Rust", "Soroban", "TypeScript", "PostgreSQL"],
    href: "https://github.com/nadevrix/Orquevrix",
    proof: "4 contracts · 95 contract tests",
  },
  {
    name: "VAIM-1",
    description:
      "An open specification for verifiable LLM inference metering, integer-only USDC charges, and signed usage receipts.",
    role: "Author",
    stage: "In evaluation",
    stack: ["Open spec", "JSON Schema", "USDC", "Stellar MPP"],
    href: "https://github.com/nadevrix/vaim-1",
    proof: "Public specification",
  },
];

export const teamProjects: Project[] = [
  {
    name: "Pollar",
    description:
      "Payment and wallet orchestration infrastructure for LATAM applications across Stellar and Solana.",
    role: "Core team · Full-stack Web3",
    stage: "Production",
    stack: ["Stellar", "Solana", "TypeScript", "SDK"],
    href: "https://www.pollar.xyz/",
    proof: "Top 13 worldwide · The Bridge Accelerator",
  },
  {
    name: "Hivework",
    description:
      "A Solana protocol for conversion-based marketing attribution, where human and AI contributors share on-chain payouts.",
    role: "Cofounder · Full-stack engineer",
    stage: "Devnet",
    stack: ["Solana", "Anchor", "Next.js", "PostgreSQL"],
    href: "https://github.com/aleregex/hivework",
    proof: "2nd place in Bolivia · Dev3pack",
  },
  {
    name: "Orchaix",
    description:
      "Agent-to-agent orchestration with retrieval, hardened APIs, and an interface for coordinating AI workflows.",
    role: "A2A, RAG, API, UI, deployment",
    stage: "Demo",
    stack: ["AI agents", "RAG", "TypeScript", "APIs"],
    href: "https://github.com/nadevrix/orchaix",
  },
  {
    name: "MentorIA",
    description:
      "A team-built mentoring product combining agent architecture, persistent data, product calculations, and deployment.",
    role: "Agents, PostgreSQL, integration",
    stage: "Demo",
    stack: ["AI agents", "PostgreSQL", "Full stack"],
    href: "https://github.com/nadevrix/MentorIA",
  },
  {
    name: "Prestache",
    description:
      "A Next.js and Web3 MVP built collaboratively and delivered as a working hackathon release.",
    role: "MVP foundation and release",
    stage: "MVP",
    stack: ["Next.js", "Web3", "TypeScript"],
    href: "https://github.com/Prestacho/Prestacho",
  },
];
