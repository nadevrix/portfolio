export type Locale = "es" | "en";
export type Ownership = "independent" | "team";
export type ProjectCategory =
  | "products"
  | "protocols"
  | "games"
  | "infrastructure"
  | "agents"
  | "applications";

type LocalizedText = Record<Locale, string>;

export type ProjectLink = {
  label: LocalizedText;
  href: string;
};

export type Project = {
  id: string;
  name: string;
  ownership: Ownership;
  category: ProjectCategory;
  kind: LocalizedText;
  description: LocalizedText;
  role: LocalizedText;
  stage: LocalizedText;
  stack: string[];
  links: ProjectLink[];
  proof?: LocalizedText;
  network?: string;
  preview?: {
    src: string;
    alt: LocalizedText;
  };
};

export const projectCategories: Array<{
  id: ProjectCategory;
  label: LocalizedText;
}> = [
  { id: "products", label: { es: "Productos", en: "Products" } },
  { id: "protocols", label: { es: "Protocolos", en: "Protocols" } },
  { id: "games", label: { es: "Juegos", en: "Games" } },
  {
    id: "infrastructure",
    label: { es: "Infraestructura", en: "Infrastructure" },
  },
  { id: "agents", label: { es: "IA y agentes", en: "AI & agents" } },
  {
    id: "applications",
    label: { es: "Aplicaciones", en: "Applications" },
  },
];

export const projects: Project[] = [
  {
    id: "orquevrix",
    name: "Orquevrix",
    ownership: "independent",
    category: "products",
    kind: { es: "Producto full-stack", en: "Full-stack product" },
    description: {
      es: "Marketplace y orquestador visual para trabajo verificable con IA, licencias, flujos, medición y liquidación en Stellar.",
      en: "A marketplace and visual orchestrator for verifiable AI work, with licensing, workflows, metering, and settlement on Stellar.",
    },
    role: { es: "Constructor independiente", en: "Independent builder" },
    stage: { es: "En evaluación", en: "In evaluation" },
    stack: ["Rust", "Soroban", "TypeScript", "PostgreSQL"],
    links: [
      {
        label: { es: "Repositorio", en: "Repository" },
        href: "https://github.com/nadevrix/Orquevrix",
      },
    ],
    proof: { es: "4 contratos · 95 pruebas", en: "4 contracts · 95 tests" },
    network: "Stellar",
  },
  {
    id: "vaim-1",
    name: "VAIM-1",
    ownership: "independent",
    category: "protocols",
    kind: { es: "Protocolo abierto", en: "Open protocol" },
    description: {
      es: "Especificación abierta para medir inferencia LLM verificable, cobrar USDC con enteros y emitir recibos de uso firmados.",
      en: "An open specification for verifiable LLM inference metering, integer-only USDC charges, and signed usage receipts.",
    },
    role: { es: "Autor", en: "Author" },
    stage: { es: "En evaluación", en: "In evaluation" },
    stack: ["Open spec", "JSON Schema", "USDC", "Stellar MPP"],
    links: [
      {
        label: { es: "Especificación", en: "Specification" },
        href: "https://github.com/nadevrix/vaim-1",
      },
    ],
    proof: { es: "Especificación pública", en: "Public specification" },
    network: "Stellar",
  },
  {
    id: "compute-arcade",
    name: "Nadevrix Compute Arcade",
    ownership: "independent",
    category: "games",
    kind: { es: "Laboratorio de juegos", en: "Game laboratory" },
    description: {
      es: "Cinco motores experimentales que compartirán un núcleo Rust entre WebAssembly en navegador y verificación con Arbitrum Stylus.",
      en: "Five experimental engines planned around one Rust core shared by browser WebAssembly and Arbitrum Stylus verification.",
    },
    role: { es: "Constructor independiente", en: "Independent builder" },
    stage: { es: "Planificación", en: "Planning" },
    stack: ["Rust", "WebAssembly", "Arbitrum Stylus", "Next.js"],
    links: [
      {
        label: { es: "Repositorio", en: "Repository" },
        href: "https://github.com/nadevrix/compute-arcade",
      },
      {
        label: { es: "Ver concepto", en: "View concept" },
        href: "#arcade",
      },
    ],
    proof: {
      es: "Labyrinth · RayLab · Colony · HashRush · PixelForge",
      en: "Labyrinth · RayLab · Colony · HashRush · PixelForge",
    },
    network: "Arbitrum",
  },
  {
    id: "pollar",
    name: "Pollar",
    ownership: "team",
    category: "infrastructure",
    kind: {
      es: "Infraestructura de pagos",
      en: "Payments infrastructure",
    },
    description: {
      es: "Infraestructura de pagos y orquestación de wallets para aplicaciones de LATAM sobre Stellar y Solana.",
      en: "Payment and wallet orchestration infrastructure for LATAM applications across Stellar and Solana.",
    },
    role: {
      es: "Equipo principal · Full-stack Web3",
      en: "Core team · Full-stack Web3",
    },
    stage: { es: "Producción", en: "Production" },
    stack: ["Stellar", "Solana", "TypeScript", "SDK"],
    links: [
      {
        label: { es: "Producto", en: "Product" },
        href: "https://www.pollar.xyz/",
      },
      {
        label: { es: "Repositorio", en: "Repository" },
        href: "https://github.com/pollar-xyz/pollar",
      },
    ],
    proof: {
      es: "Top 13 mundial · The Bridge Accelerator",
      en: "Top 13 worldwide · The Bridge Accelerator",
    },
    network: "Stellar · Solana",
    preview: {
      src: "/projects/pollar.png",
      alt: {
        es: "Página principal desplegada de Pollar",
        en: "Deployed Pollar home page",
      },
    },
  },
  {
    id: "hivework",
    name: "Hivework",
    ownership: "team",
    category: "protocols",
    kind: { es: "Protocolo de atribución", en: "Attribution protocol" },
    description: {
      es: "Protocolo en Solana para atribución de marketing y pagos por conversión compartidos entre humanos y agentes de IA.",
      en: "A Solana protocol for conversion-based marketing attribution, where human and AI contributors share on-chain payouts.",
    },
    role: {
      es: "Cofundador · Ingeniero full-stack",
      en: "Cofounder · Full-stack engineer",
    },
    stage: { es: "Devnet", en: "Devnet" },
    stack: ["Solana", "Anchor", "Next.js", "PostgreSQL"],
    links: [
      {
        label: { es: "Demo", en: "Live demo" },
        href: "https://hivework-two.vercel.app/",
      },
      {
        label: { es: "Repositorio", en: "Repository" },
        href: "https://github.com/aleregex/hivework",
      },
    ],
    proof: {
      es: "2.º lugar en Bolivia · Dev3Pack",
      en: "2nd place in Bolivia · Dev3Pack",
    },
    network: "Solana",
    preview: {
      src: "/projects/hivework.png",
      alt: {
        es: "Demo desplegada de Hivework",
        en: "Deployed Hivework demo",
      },
    },
  },
  {
    id: "orchaix",
    name: "Orchaix",
    ownership: "team",
    category: "agents",
    kind: { es: "Orquestación de agentes", en: "Agent orchestration" },
    description: {
      es: "Orquestación agent-to-agent con recuperación, APIs reforzadas e interfaz para coordinar flujos de IA.",
      en: "Agent-to-agent orchestration with retrieval, hardened APIs, and an interface for coordinating AI workflows.",
    },
    role: {
      es: "A2A, RAG, API, interfaz y despliegue",
      en: "A2A, RAG, API, UI, and deployment",
    },
    stage: { es: "Demo", en: "Demo" },
    stack: ["AI agents", "RAG", "TypeScript", "APIs"],
    links: [
      {
        label: { es: "Repositorio", en: "Repository" },
        href: "https://github.com/nadevrix/orchaix",
      },
    ],
  },
  {
    id: "mentoria",
    name: "MentorIA",
    ownership: "team",
    category: "agents",
    kind: { es: "Producto con agentes", en: "Agent product" },
    description: {
      es: "Producto de mentoría construido en equipo con arquitectura de agentes, datos persistentes, cálculos de producto y despliegue.",
      en: "A team-built mentoring product combining agent architecture, persistent data, product calculations, and deployment.",
    },
    role: {
      es: "Agentes, PostgreSQL e integración",
      en: "Agents, PostgreSQL, and integration",
    },
    stage: { es: "Demo", en: "Demo" },
    stack: ["AI agents", "PostgreSQL", "Full stack"],
    links: [
      {
        label: { es: "Repositorio", en: "Repository" },
        href: "https://github.com/nadevrix/MentorIA",
      },
    ],
  },
  {
    id: "prestache",
    name: "Prestache",
    ownership: "team",
    category: "applications",
    kind: { es: "MVP Web3", en: "Web3 MVP" },
    description: {
      es: "MVP colaborativo en Next.js y Web3 entregado como una versión funcional de hackathon.",
      en: "A collaborative Next.js and Web3 MVP delivered as a working hackathon release.",
    },
    role: {
      es: "Base del MVP y entrega",
      en: "MVP foundation and release",
    },
    stage: { es: "MVP", en: "MVP" },
    stack: ["Next.js", "Web3", "TypeScript"],
    links: [
      {
        label: { es: "Repositorio", en: "Repository" },
        href: "https://github.com/Prestacho/Prestacho",
      },
    ],
  },
];

export const arcadeModes: Array<{
  name: string;
  mechanic: LocalizedText;
  compute: LocalizedText;
}> = [
  {
    name: "Labyrinth",
    mechanic: {
      es: "Laberinto procedural y optimización de rutas",
      en: "Procedural maze and route optimization",
    },
    compute: {
      es: "Generación, pathfinding y validación de recorridos",
      en: "Generation, pathfinding, and run validation",
    },
  },
  {
    name: "RayLab",
    mechanic: {
      es: "Coloca espejos y prismas para dirigir luz",
      en: "Place mirrors and prisms to route light",
    },
    compute: {
      es: "Intersecciones, reflexión y puntuación de objetivos",
      en: "Intersections, reflection, and target scoring",
    },
  },
  {
    name: "Colony",
    mechanic: {
      es: "Mantén viva una colonia celular",
      en: "Keep a cellular colony alive",
    },
    compute: {
      es: "Evolución de cuadrículas durante muchas generaciones",
      en: "Grid evolution across many generations",
    },
  },
  {
    name: "HashRush",
    mechanic: {
      es: "Resuelve desafíos inofensivos de búsqueda de nonces",
      en: "Solve harmless nonce-search challenges",
    },
    compute: {
      es: "Hashing por lotes y verificación de pruebas",
      en: "Batched hashing and proof verification",
    },
  },
  {
    name: "PixelForge",
    mechanic: {
      es: "Crea una huella visual determinista",
      en: "Create a deterministic visual fingerprint",
    },
    compute: {
      es: "Generación procedural con semilla y hash del resultado",
      en: "Seeded procedural generation and output hashing",
    },
  },
];

export function localize(text: LocalizedText, locale: Locale) {
  return text[locale];
}
