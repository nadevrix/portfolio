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
  caseStudy: {
    context: LocalizedText;
    contributions: LocalizedText[];
    architecture: LocalizedText[];
    statusNote: LocalizedText;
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
    id: "stellar-flash",
    name: "Stellar Flash",
    ownership: "independent",
    category: "infrastructure",
    kind: { es: "Rollup de pagos", en: "Payment rollup" },
    description: {
      es: "Rollup de pagos sobre Stellar: mismas llaves y activos, confirmación en milisegundos y liquidación en L1 cuando la red está sana.",
      en: "A payment rollup on Stellar: same keys and assets, millisecond confirmation, and L1 settlement when the network is healthy.",
    },
    role: { es: "Constructor independiente", en: "Independent builder" },
    stage: { es: "Testnet público", en: "Public testnet" },
    stack: ["Rust", "Soroban", "TypeScript", "Stellar"],
    links: [
      {
        label: { es: "Repositorio", en: "Repository" },
        href: "https://github.com/nadevrix/stellar-flash",
      },
    ],
    proof: {
      es: "Contrato testnet · 11 pruebas Rust · 16 pruebas TypeScript",
      en: "Testnet contract · 11 Rust tests · 16 TypeScript tests",
    },
    network: "Stellar",
    preview: {
      src: "/projects/stellar-flash.png",
      alt: {
        es: "Página principal desplegada de Stellar Flash",
        en: "Deployed Stellar Flash home page",
      },
    },
    caseStudy: {
      context: {
        es: "Stellar Flash absorbe la latencia y la fragilidad de la RPC de Stellar: las apps confirman pagos en milisegundos con FXLM y el secuenciador liquida lotes en L1.",
        en: "Stellar Flash absorbs Stellar latency and RPC fragility: apps confirm payments in milliseconds with FXLM, and the sequencer settles batches on L1.",
      },
      contributions: [
        {
          es: "Arquitectura y desarrollo integral del rollup como constructor independiente.",
          en: "End-to-end rollup architecture and implementation as an independent builder.",
        },
        {
          es: "Contrato Soroban flash-bridge: depósitos, lotes, retiros Merkle y salida de emergencia.",
          en: "Soroban flash-bridge contract: deposits, batches, Merkle withdrawals, and an escape hatch.",
        },
        {
          es: "Secuenciador, SDK, firma SEP-53 y aplicación web publicada en testnet.",
          en: "Sequencer, SDK, SEP-53 signing, and a web app published on testnet.",
        },
      ],
      architecture: [
        {
          es: "Contrato puente en Rust/Soroban que custodia fondos y publica raíces de lote.",
          en: "Rust/Soroban bridge contract that holds funds and publishes batch roots.",
        },
        {
          es: "Secuenciador TypeScript con API HTTP, persistencia y monitor de salud de L1.",
          en: "TypeScript sequencer with an HTTP API, persistence, and an L1 health monitor.",
        },
        {
          es: "SDK y dapp de bridge, explorer y cuenta sobre las mismas llaves G… de Stellar.",
          en: "SDK and bridge, explorer, and account dapp using the same Stellar G… keys.",
        },
      ],
      statusNote: {
        es: "El contrato está en la red de prueba de Stellar. La demo web está apagada por ahora; el código se puede leer y correr. No es un producto mainnet: pruebas de fraude y ZK quedan para después.",
        en: "The contract is on the Stellar testnet. The web demo is switched off for now; you can read and run the code. It is not a mainnet product: fraud proofs and ZK come later.",
      },
    },
  },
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
    caseStudy: {
      context: {
        es: "Orquevrix reúne descubrimiento, licencias, ejecución y liquidación de trabajo con IA en un único producto verificable.",
        en: "Orquevrix brings discovery, licensing, execution, and settlement for AI work into one verifiable product.",
      },
      contributions: [
        {
          es: "Arquitectura y desarrollo integral del producto como constructor independiente.",
          en: "End-to-end product architecture and implementation as an independent builder.",
        },
        {
          es: "Diseño de cuatro contratos y una suite pública de 95 pruebas.",
          en: "Design of four contracts and a public suite of 95 tests.",
        },
        {
          es: "Integración de flujos, licencias, medición y liquidación sobre Stellar.",
          en: "Integration of workflows, licensing, metering, and settlement on Stellar.",
        },
      ],
      architecture: [
        {
          es: "Interfaz y orquestación de producto en TypeScript.",
          en: "Product interface and orchestration in TypeScript.",
        },
        {
          es: "Datos de producto y ejecución persistidos en PostgreSQL.",
          en: "Product and execution data persisted in PostgreSQL.",
        },
        {
          es: "Lógica verificable implementada en Rust y Soroban.",
          en: "Verifiable logic implemented with Rust and Soroban.",
        },
      ],
      statusNote: {
        es: "El proyecto permanece en evaluación; el portafolio solo refleja evidencia ya publicada.",
        en: "The project remains under evaluation; this portfolio only reflects already-public evidence.",
      },
    },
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
    caseStudy: {
      context: {
        es: "VAIM-1 define reglas interoperables para medir inferencia, calcular cargos y emitir recibos verificables sin depender de una implementación cerrada.",
        en: "VAIM-1 defines interoperable rules for metering inference, calculating charges, and issuing verifiable receipts without relying on a closed implementation.",
      },
      contributions: [
        {
          es: "Autoría de la especificación abierta y su modelo de interoperabilidad.",
          en: "Authorship of the open specification and its interoperability model.",
        },
        {
          es: "Definición de cargos USDC con aritmética entera y recibos firmados.",
          en: "Definition of integer-only USDC charges and signed usage receipts.",
        },
        {
          es: "Publicación de esquemas destinados a implementaciones independientes.",
          en: "Publication of schemas intended for independent implementations.",
        },
      ],
      architecture: [
        {
          es: "Especificación normativa abierta como fuente de verdad.",
          en: "Open normative specification as the source of truth.",
        },
        {
          es: "JSON Schema para validar mensajes y recibos.",
          en: "JSON Schema for validating messages and receipts.",
        },
        {
          es: "Liquidación denominada en USDC mediante Stellar MPP.",
          en: "USDC-denominated settlement through Stellar MPP.",
        },
      ],
      statusNote: {
        es: "La especificación permanece en evaluación y no se presenta como estándar adoptado.",
        en: "The specification remains under evaluation and is not presented as an adopted standard.",
      },
    },
  },
  {
    id: "compute-arcade",
    name: "Nadevrix Compute Arcade",
    ownership: "independent",
    category: "games",
    kind: { es: "Laboratorio de juegos", en: "Game laboratory" },
    description: {
      es: "Cinco juegos open source ejecutables con motores deterministas en Rust y WebAssembly, diseñados para incorporar verificación selectiva con Arbitrum Stylus.",
      en: "Five playable open-source games with deterministic Rust and WebAssembly engines, designed for selective Arbitrum Stylus verification.",
    },
    role: { es: "Constructor independiente", en: "Independent builder" },
    stage: { es: "Demo pública", en: "Public demo" },
    stack: ["Rust", "WebAssembly", "JavaScript", "Arbitrum Stylus"],
    links: [
      {
        label: { es: "Jugar Labyrinth", en: "Play Labyrinth" },
        href: "https://compute-arcade.vercel.app/",
      },
      {
        label: { es: "Repositorio", en: "Repository" },
        href: "https://github.com/nadevrix/compute-arcade",
      },
    ],
    proof: {
      es: "5 demos · 20 pruebas Rust · leaderboard Neon · verificador Stylus 9,7 KB",
      en: "5 demos · 20 Rust tests · Neon leaderboard · 9.7 KB Stylus verifier",
    },
    preview: {
      src: "/projects/compute-arcade.png",
      alt: {
        es: "Interfaz local de Labyrinth ejecutando el motor Rust WebAssembly",
        en: "Local Labyrinth interface running the Rust WebAssembly engine",
      },
    },
    network: "Arbitrum",
    caseStudy: {
      context: {
        es: "Compute Arcade explora cuándo el cálculo determinista de un juego se beneficia realmente de Rust, WebAssembly y verificación on-chain.",
        en: "Compute Arcade explores when deterministic game compute genuinely benefits from Rust, WebAssembly, and on-chain verification.",
      },
      contributions: [
        {
          es: "Implementación de cinco motores deterministas: rutas, óptica, autómatas celulares, nonces y generación visual.",
          en: "Implementation of five deterministic engines for routes, optics, cellular automata, nonces, and visual generation.",
        },
        {
          es: "Construcción de una ABI WebAssembly sin dependencias ni imports externos.",
          en: "Construction of a dependency-free WebAssembly ABI with no external imports.",
        },
        {
          es: "Diseño de cinco interfaces jugables bilingües para escritorio y móvil.",
          en: "Design of five bilingual playable interfaces for desktop and mobile.",
        },
      ],
      architecture: [
        {
          es: "Núcleo Rust no_std con memoria fija y reglas reproducibles por semilla.",
          en: "Fixed-memory no_std Rust core with seed-reproducible rules.",
        },
        {
          es: "Un único WebAssembly valida la simulación y puntuación de los cinco juegos.",
          en: "One WebAssembly module validates simulation and scoring across all five games.",
        },
        {
          es: "Contrato Stylus de HashRush con protección anti-replay y evidencia EVM opcional.",
          en: "HashRush Stylus contract with replay protection and optional EVM evidence.",
        },
      ],
      statusNote: {
        es: "Cinco juegos y leaderboard verificado activos. El contrato Stylus supera pruebas y validación de Arbitrum; falta registrar su despliegue Sepolia.",
        en: "Five games and the verified leaderboard are live. The Stylus contract passes tests and Arbitrum validation; its Sepolia deployment remains to be recorded.",
      },
    },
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
      es: "Participé en el equipo · 2026",
      en: "Took part in the team · 2026",
    },
    stage: { es: "2026", en: "2026" },
    stack: ["Stellar", "Solana", "TypeScript", "SDK"],
    links: [
      {
        label: { es: "Producto", en: "Product" },
        href: "https://www.pollar.xyz/",
      },
      {
        label: { es: "Equipo en SCF #45", en: "Team in SCF #45" },
        href: "https://communityfund.stellar.org/submissions/recckTHeXmCZhugyM",
      },
      {
        label: { es: "Resultado SCF #45", en: "SCF #45 result" },
        href: "https://medium.com/stellar-community/scf-45-round-recap-1ecf281821ab",
      },
      {
        label: { es: "Resultado The Bridge", en: "The Bridge result" },
        href: "https://x.com/dev3pack/status/2077755247263670676",
      },
    ],
    proof: {
      es: "SCF #45: 1 de 8 premiados · The Bridge: 1 de 13",
      en: "SCF #45: 1 of 8 awarded · The Bridge: 1 of 13",
    },
    network: "Stellar · Solana",
    preview: {
      src: "/projects/pollar.png",
      alt: {
        es: "Página principal desplegada de Pollar",
        en: "Deployed Pollar home page",
      },
    },
    caseStudy: {
      context: {
        es: "Pollar abstrae wallets y rampas para que aplicaciones de LATAM integren pagos sin trasladar la complejidad blockchain al usuario.",
        en: "Pollar abstracts wallets and ramps so LATAM applications can integrate payments without exposing blockchain complexity to users.",
      },
      contributions: [
        {
          es: "Participé en el Stellar Community Fund #45 con Pollar: 1 de 8 proyectos premiados entre los 44 del Open Track.",
          en: "Took part in Stellar Community Fund #45 with Pollar: 1 of 8 projects awarded among the 44 in the Open Track.",
        },
        {
          es: "Participé en The Bridge Accelerator (Dev3pack × Solana) con Pollar: 1 de 13 startups seleccionadas.",
          en: "Took part in The Bridge Accelerator (Dev3pack × Solana) with Pollar: 1 of 13 startups selected.",
        },
      ],
      architecture: [
        {
          es: "SDK e integración de producto en TypeScript.",
          en: "SDK and product integration in TypeScript.",
        },
        {
          es: "Orquestación de wallets y ciclo de vida de pagos.",
          en: "Wallet and payment lifecycle orchestration.",
        },
        {
          es: "Compatibilidad pública con Stellar y Solana.",
          en: "Public compatibility with Stellar and Solana.",
        },
      ],
      statusNote: {
        es: "Proyecto de equipo. Participé durante 2026; el producto y sus resultados son del equipo.",
        en: "Team project. I took part during 2026; the product and its results belong to the team.",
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
      es: "Participé como Developer Full Stack Web3",
      en: "Took part as a Full Stack Web3 Developer",
    },
    stage: { es: "Devnet", en: "Devnet" },
    stack: ["Solana", "Anchor", "Next.js", "PostgreSQL"],
    links: [
      {
        label: { es: "Demo", en: "Live demo" },
        href: "https://hivework-two.vercel.app/",
      },
      {
        label: { es: "Equipo en Colosseum", en: "Team on Colosseum" },
        href: "https://colosseum.com/arena/projects/hivework",
      },
      {
        label: { es: "Resultado (página 4)", en: "Result (page 4)" },
        href: "https://hack.dev3pack.xyz/leaderboard",
      },
    ],
    proof: {
      es: "Puesto 38 de 380+ · 2.º de Bolivia · Dev3pack",
      en: "#38 of 380+ · 2nd in Bolivia · Dev3pack",
    },
    network: "Solana",
    preview: {
      src: "/projects/hivework.png",
      alt: {
        es: "Demo desplegada de Hivework",
        en: "Deployed Hivework demo",
      },
    },
    caseStudy: {
      context: {
        es: "Hivework coordinaba atribución de marketing y pagos por conversión para contribuciones realizadas por personas y agentes de IA.",
        en: "Hivework coordinated marketing attribution and conversion payouts for contributions made by people and AI agents.",
      },
      contributions: [
        {
          es: "Participé en el Dev3pack Global Hackathon con Hivework: puesto 38 entre más de 380 proyectos de 89 países, y 2.º de Bolivia.",
          en: "Took part in the Dev3pack Global Hackathon with Hivework: #38 of 380+ projects from 89 countries, and 2nd in Bolivia.",
        },
        {
          es: "Proyecto de equipo; participé como developer Full Stack Web3.",
          en: "Team project; I took part as a Full Stack Web3 developer.",
        },
      ],
      architecture: [
        {
          es: "Programa de atribución y pagos construido con Anchor.",
          en: "Attribution and payment program built with Anchor.",
        },
        {
          es: "Interfaz de producto desarrollada con Next.js.",
          en: "Product interface developed with Next.js.",
        },
        {
          es: "PostgreSQL como capa persistente fuera de la cadena.",
          en: "PostgreSQL as the off-chain persistence layer.",
        },
      ],
      statusNote: {
        es: "La demo pública se construyó sobre Solana Devnet y no se presentó como producto mainnet.",
        en: "The public demo was built on Solana Devnet and was not presented as a mainnet product.",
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
    caseStudy: {
      context: {
        es: "Orchaix experimenta con la coordinación de agentes y recuperación de contexto dentro de una experiencia de producto integrada.",
        en: "Orchaix experiments with agent coordination and context retrieval inside an integrated product experience.",
      },
      contributions: [
        {
          es: "Implementación de comunicación agent-to-agent y flujos RAG.",
          en: "Implementation of agent-to-agent communication and RAG flows.",
        },
        {
          es: "Trabajo sobre API, interfaz y endurecimiento de integraciones.",
          en: "Work across the API, interface, and integration hardening.",
        },
        {
          es: "Preparación y despliegue de la demostración del equipo.",
          en: "Preparation and deployment of the team demonstration.",
        },
      ],
      architecture: [
        {
          es: "Capa de coordinación de agentes mediante A2A.",
          en: "Agent coordination layer through A2A.",
        },
        {
          es: "Recuperación de conocimiento mediante RAG.",
          en: "Knowledge retrieval through RAG.",
        },
        {
          es: "API e interfaz TypeScript como superficie de producto.",
          en: "TypeScript API and interface as the product surface.",
        },
      ],
      statusNote: {
        es: "Proyecto construido en equipo y presentado actualmente como demo.",
        en: "Team-built project currently presented as a demo.",
      },
    },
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
    caseStudy: {
      context: {
        es: "MentorIA combina agentes, datos persistentes y lógica de producto para construir una experiencia de mentoría integrada.",
        en: "MentorIA combines agents, persistent data, and product logic to build an integrated mentoring experience.",
      },
      contributions: [
        {
          es: "Trabajo sobre arquitectura e integración de agentes.",
          en: "Work on agent architecture and integration.",
        },
        {
          es: "Diseño de persistencia e integración con PostgreSQL.",
          en: "Persistence design and PostgreSQL integration.",
        },
        {
          es: "Implementación de cálculos de producto y despliegue.",
          en: "Implementation of product calculations and deployment.",
        },
      ],
      architecture: [
        {
          es: "Agentes de IA como capa de interacción y razonamiento.",
          en: "AI agents as the interaction and reasoning layer.",
        },
        {
          es: "PostgreSQL para el estado persistente del producto.",
          en: "PostgreSQL for persistent product state.",
        },
        {
          es: "Integración full-stack para cálculos y experiencia final.",
          en: "Full-stack integration for calculations and the final experience.",
        },
      ],
      statusNote: {
        es: "Proyecto de equipo disponible como demostración técnica.",
        en: "Team project available as a technical demonstration.",
      },
    },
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
    caseStudy: {
      context: {
        es: "Prestache fue desarrollado como un MVP Web3 enfocado en alcanzar una entrega funcional dentro del tiempo de hackathon.",
        en: "Prestache was developed as a Web3 MVP focused on reaching a working release within a hackathon timeframe.",
      },
      contributions: [
        {
          es: "Construcción de la base del MVP con Next.js y TypeScript.",
          en: "Construction of the MVP foundation with Next.js and TypeScript.",
        },
        {
          es: "Integración de la superficie Web3 del producto.",
          en: "Integration of the product's Web3 surface.",
        },
        {
          es: "Preparación de una versión funcional para la entrega del equipo.",
          en: "Preparation of a working release for the team submission.",
        },
      ],
      architecture: [
        {
          es: "Aplicación de producto construida con Next.js.",
          en: "Product application built with Next.js.",
        },
        {
          es: "Integraciones Web3 encapsuladas en la experiencia del MVP.",
          en: "Web3 integrations embedded in the MVP experience.",
        },
        {
          es: "TypeScript como base compartida de implementación.",
          en: "TypeScript as the shared implementation foundation.",
        },
      ],
      statusNote: {
        es: "Proyecto colaborativo presentado como MVP, no como producto en producción.",
        en: "Collaborative project presented as an MVP, not as a production product.",
      },
    },
  },
];

export const arcadeModes: Array<{
  name: string;
  mechanic: LocalizedText;
  compute: LocalizedText;
  stage: LocalizedText;
  available?: boolean;
  href?: string;
  preview?: string;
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
    stage: { es: "Demo pública", en: "Public demo" },
    available: true,
    href: "https://compute-arcade.vercel.app/",
    preview: "/projects/compute-arcade.png",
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
    stage: { es: "Demo pública", en: "Public demo" },
    available: true,
    href: "https://compute-arcade.vercel.app/raylab/",
    preview: "/projects/raylab.png",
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
    stage: { es: "Demo pública", en: "Public demo" },
    available: true,
    href: "https://compute-arcade.vercel.app/colony/",
    preview: "/projects/colony.png",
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
    stage: { es: "Demo pública", en: "Public demo" },
    available: true,
    href: "https://compute-arcade.vercel.app/hashrush/",
    preview: "/projects/hashrush.png",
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
    stage: { es: "Demo pública", en: "Public demo" },
    available: true,
    href: "https://compute-arcade.vercel.app/pixelforge/",
    preview: "/projects/pixelforge.png",
  },
];

export function localize(text: LocalizedText, locale: Locale) {
  return text[locale];
}
