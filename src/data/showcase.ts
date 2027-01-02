/**
 * Contenido de la cara pública: servicios, pasarela de productos y resultados.
 *
 * Vive en el código y no en la base de datos: cambiarlo no requiere sembrar.
 * El archivo completo de proyectos (el que sí lee de la base) sigue en
 * `projects.ts`.
 */
import type { Locale } from "./projects";

type Text = Record<Locale, string>;

/* ------------------------------------------------------------------ */
/* Pasarela                                                            */
/* ------------------------------------------------------------------ */

export type Product = {
  id: string;
  name: string;
  /** Qué hace, en una frase. */
  line: Text;
  /** Párrafos de la página propia. */
  story: Record<Locale, string[]>;
  /** Lo que conviene saber antes de probarlo: red de prueba, requisitos. */
  note: Text;
  /** Enlace para usarlo. Si no hay uno público y vivo, no se pone. */
  tryIt?: { href: string; label: Text };
  repo: string;
  video: { id: string; seconds: number; title: string };
  poster: { name: string; alt: Text };
  /** Su animal: una foto recortada que lo acompaña en todo el sitio. */
  animal: { src: string; w: number; h: number };
  stack: string[];
};

export const products: Product[] = [
  {
    id: "word-in",
    name: "Word In",
    line: {
      es: "Una voz para personas sordas en llamadas de grupo. Haces señas y la llamada te escucha; los demás hablan y lees quién dijo qué.",
      en: "A voice for Deaf people in group calls. You sign and the call hears you; the others talk and you read who said what.",
    },
    story: {
      es: [
        "En una llamada, la app muestra a quien hace ruido. Quien hace señas no suena, y cuando termina de escribir en el chat ya cambiaron de tema. Word In avisa «Ana is signing» apenas suben las manos y guarda el turno antes de traducir la primera palabra.",
        "Después dice la frase por partes, mientras la persona sigue haciendo señas. Lee la lengua de señas americana (ASL) con la API de Sign-Speak. Es una extensión de Chrome y también un programa de escritorio.",
      ],
      en: [
        "In a call, the app shows whoever makes noise. Someone who signs makes none, and by the time they finish typing in the chat the topic is gone. Word In says \"Ana is signing\" the moment the hands go up, and saves the turn before translating the first word.",
        "Then it speaks the sentence in parts while the person keeps signing. It reads American Sign Language (ASL) with the Sign-Speak API. It is a Chrome extension and also a desktop program.",
      ],
    },
    note: {
      es: "Todavía no lo probaron personas sordas. Para usarlo hace falta un código de acceso, porque leer señas cuesta por minuto.",
      en: "Deaf people have not tested it yet. Using it takes an access code, because reading signs costs money per minute.",
    },
    repo: "https://github.com/nadevrix/word-in",
    video: {
      id: "iZkKu6HmdTg",
      seconds: 159,
      title: "Word In: a voice for Deaf people in group calls",
    },
    poster: {
      name: "word-in",
      alt: {
        es: "Llamada de cuatro personas con Word In: la luz cae sobre Ana, que hace señas, y abajo se lee «I ordered two pizzas»",
        en: "Call with four people using Word In: the light falls on Ana, who signs, and below it reads \"I ordered two pizzas\"",
      },
    },
    animal: { src: "/bio/panda.webp", w: 436, h: 700 },
    stack: ["JavaScript", "Chrome Extension", "Electron", "WebRTC", "Cloudflare", "Sign-Speak API"],
  },
  {
    id: "electrorex",
    name: "Electrorex",
    line: {
      es: "Le da a cada microcontrolador su propia wallet en Arbitrum. Dices qué máquina quieres y su IA la arma en 3D, con el código listo.",
      en: "Gives every microcontroller its own wallet on Arbitrum. Say what machine you want and its AI builds it in 3D, with the code ready.",
    },
    story: {
      es: [
        "Una placa de pocos dólares no puede guardar una llave, firmar ni pagar comisiones. Con Electrorex la placa pide, y el servicio firma dentro de los límites que puso su dueño.",
        "La página, el servidor, la base de datos, los contratos en Solidity y la librería para las placas son parte del mismo producto. El simulador deja probar la máquina antes de comprar una sola pieza.",
      ],
      en: [
        "A board that costs a few dollars cannot keep a key, sign or pay fees. With Electrorex the board asks, and the service signs within the limits its owner set.",
        "The website, the server, the database, the Solidity contracts and the library for the boards are all part of the same product. The simulator lets you test the machine before buying a single part.",
      ],
    },
    note: {
      es: "Funciona en Arbitrum Sepolia, una red de prueba: el dinero no es real.",
      en: "It runs on Arbitrum Sepolia, a test network: the money is not real.",
    },
    tryIt: {
      href: "https://electrorex.pages.dev",
      label: { es: "Probar Electrorex", en: "Try Electrorex" },
    },
    repo: "https://github.com/nadevrix/electrorex",
    video: {
      id: "2xFIs8RWDyc",
      seconds: 145,
      title: "Electrorex: a wallet for every microcontroller",
    },
    poster: {
      name: "electrorex",
      alt: {
        es: "Simulador de Electrorex: una wallet de ámbar, una placa ESP32 y una puerta que se abre cuando alguien paga",
        en: "Electrorex simulator: an amber wallet, an ESP32 board and a gate that opens when someone pays",
      },
    },
    animal: { src: "/bio/jaguar.webp", w: 467, h: 640 },
    stack: ["Next.js", "Node.js", "PostgreSQL", "Solidity", "Three.js", "Cloudflare"],
  },
  {
    id: "chamelotgame",
    name: "ChamelotGame",
    line: {
      es: "Juegos web gratis donde eres la misma persona, con la misma ropa, en todos. Quien hace el juego vende mejoras y cobra en USDC.",
      en: "Free web games where you are the same person, in the same clothes, in every one. Whoever makes the game sells upgrades and is paid in USDC.",
    },
    story: {
      es: [
        "Eliges la ropa una vez. Cada juego pregunta qué llevas puesto y lo dibuja a su manera: en 3D, en píxeles, cosido en una pelota, recortado en papel o escrito con letras.",
        "Todo juego se puede terminar gratis. Si compras una mejora, un contrato en Soroban le paga a quien hizo el juego en el mismo momento. Cualquiera puede subir el suyo en un ZIP.",
      ],
      en: [
        "You choose your clothes once. Each game asks what you are wearing and draws it its own way: in 3D, in pixels, stitched into a ball, cut out of paper or typed with letters.",
        "Every game is free to finish. If you buy an upgrade, a Soroban contract pays whoever made the game in the same moment. Anyone can upload their own as a ZIP.",
      ],
    },
    note: {
      es: "Los pagos corren en la red de prueba de Stellar: el dinero no es real. Hay una wallet de prueba para quien no tiene una.",
      en: "Payments run on the Stellar test network: the money is not real. There is a test wallet for anyone without one.",
    },
    tryIt: {
      href: "https://chamelotgame.pages.dev",
      label: { es: "Jugar ahora", en: "Play now" },
    },
    repo: "https://github.com/nadevrix/chamelotgame",
    video: {
      id: "cBE2bUCnfm4",
      seconds: 56,
      title: "ChamelotGame: dress once, play everything",
    },
    poster: {
      name: "chamelotgame",
      alt: {
        es: "El mismo personaje, con sombrero de flores y lentes de corazón, dibujado de cinco maneras en cinco juegos",
        en: "The same character, with a flowered hat and heart glasses, drawn five ways in five games",
      },
    },
    animal: { src: "/bio/camaleon.webp", w: 851, h: 430 },
    stack: ["JavaScript", "Three.js", "Rust", "Soroban", "Stellar"],
  },
  {
    id: "yarnvasion",
    name: "Yarnvasion",
    line: {
      es: "Juego de fiesta en el navegador. Unos extraterrestres de lana cambian la prueba cada diez segundos y el último en pie vuelve a casa.",
      en: "A party game in the browser. Knitted aliens switch the test every ten seconds and the last one standing goes home.",
    },
    story: {
      es: [
        "Son seis pruebas en orden al azar: pisos calientes, láseres, hielo, una pizza que se acaba, un ventilador y una balsa suelta. Se juega contra bots, contra el reloj o en línea con hasta doce personas.",
        "En una sala privada los celulares se conectan directo entre ellos. Los personajes están modelados en Blender y cubiertos con fotos de tejido real.",
      ],
      en: [
        "There are six tests in random order: hot tiles, lasers, ice, a pizza that runs out, a fan and a loose raft. You play against bots, against the clock or online with up to twelve people.",
        "In a private room the phones connect straight to each other. The characters are modeled in Blender and covered with photos of real knitting.",
      ],
    },
    note: {
      es: "Gratis, sin cuenta y sin instalar nada. Funciona en celular y en computadora.",
      en: "Free, with no account and nothing to install. It works on phones and computers.",
    },
    tryIt: {
      href: "https://nadevrix.itch.io/yarnvasion",
      label: { es: "Jugar en itch.io", en: "Play on itch.io" },
    },
    repo: "https://github.com/nadevrix/yarnvasion",
    video: {
      id: "K6c0LMIa_-o",
      seconds: 62,
      title: "Yarnvasion: a knitted party game in the browser",
    },
    poster: {
      name: "yarnvasion",
      alt: {
        es: "Un muñeco tejido corre para escapar de un láser mientras un reloj marca nueve",
        en: "A knitted doll runs from a laser while a clock shows nine",
      },
    },
    animal: { src: "/bio/oveja.webp", w: 665, h: 560 },
    stack: ["JavaScript", "Three.js", "WebRTC", "Cloudflare Workers", "Blender"],
  },
  {
    id: "muscle-paint",
    name: "Muscle Paint",
    line: {
      es: "Un entrenador que mira cómo te deja cada ejercicio. Lee tu pulso y tu respiración con la cámara y pinta los músculos que trabajaste.",
      en: "A trainer that looks at how each exercise leaves you. It reads your pulse and breathing with the camera and paints the muscles you worked.",
    },
    story: {
      es: [
        "Haces el ejercicio con la cámara apagada. Después te sientas y la app lee cómo te recuperas. Si todavía te falta el aire, el siguiente ejercicio es más liviano y el descanso más largo.",
        "Es la misma app en el navegador, en Android y en la computadora. El video no sale de tu equipo; el pulso y la respiración sí llegan a Presage, que hace la lectura, y la app lo dice antes de prender la cámara.",
      ],
      en: [
        "You do the move with the camera off. Then you sit down and the app reads how you recover. If you are still out of breath, the next move gets lighter and the rest gets longer.",
        "It is the same app in the browser, on Android and on the desktop. The video never leaves your device; pulse and breathing do reach Presage, who makes the reading, and the app says so before the camera turns on.",
      ],
    },
    note: {
      es: "En la web las señales son simuladas. La lectura real está en las apps de Android y de escritorio. No diagnostica nada.",
      en: "On the web the signals are simulated. The real reading is in the Android and desktop apps. It does not diagnose anything.",
    },
    tryIt: {
      href: "https://musclepaint.pages.dev/app/",
      label: { es: "Abrir en el navegador", en: "Open in the browser" },
    },
    repo: "https://github.com/nadevrix/muscle-paint",
    video: {
      id: "_oWRQ0HHyd4",
      seconds: 138,
      title: "Muscle Paint: a trainer that watches you rest, not your reps",
    },
    poster: {
      name: "muscle-paint",
      alt: {
        es: "Escultura de yeso con el pecho, el abdomen y los muslos pintados de rojo",
        en: "Plaster sculpture with the chest, the abdomen and the thighs painted red",
      },
    },
    animal: { src: "/bio/gorila.webp", w: 346, h: 700 },
    stack: ["React Native", "Expo", "TypeScript", "Electron", "Kotlin"],
  },
  {
    id: "michi-hack",
    name: "Michi Hack",
    line: {
      es: "Hackatones que se pagan y se juzgan solas. Entras con un gato alienígena y el contrato reparte el premio.",
      en: "Hackathons that fund and judge themselves. An alien cat is your ticket and the contract pays the prize.",
    },
    story: {
      es: [
        "Cada entrada alimenta el pozo, los participantes se juzgan entre ellos y el contrato le paga a quien gana. Nadie puede tocar el pozo ni elegir al ganador, tampoco la casa.",
        "El tema es serio, porque mueve dinero en una blockchain, y está contado como un chiste: fotos de gatos reales teñidas de neón.",
      ],
      en: [
        "Every ticket feeds the pot, participants judge each other and the contract pays the winner. Nobody can touch the pot or pick the winner, not even the house.",
        "The subject is serious, since it moves money on a blockchain, and it is told as a joke: photos of real cats dyed in neon.",
      ],
    },
    note: {
      es: "El contrato está en la red principal de Gno.land. El modo práctica no pide wallet.",
      en: "The contract is on Gno.land mainnet. Practice mode needs no wallet.",
    },
    tryIt: {
      href: "https://michi-hack.pages.dev/?practice",
      label: { es: "Jugar en modo práctica", en: "Play in practice mode" },
    },
    repo: "https://github.com/nadevrix/michi-hack",
    video: {
      id: "fI_ylBXs0xk",
      seconds: 117,
      title: "Michi Hack: hackathons that fund and judge themselves, on Gno.land",
    },
    poster: {
      name: "michi-hack",
      alt: {
        es: "Portada de Michi Hack: un gato verde de tres ojos y otros cinco gatos asomados sobre la luna",
        en: "Michi Hack home page: a green cat with three eyes and five other cats peeking over the moon",
      },
    },
    animal: { src: "/bio/guacamayos.webp", w: 700, h: 538 },
    stack: ["Gno", "React", "TypeScript", "Vite"],
  },
  {
    id: "hack-box-jungle",
    name: "Hack Box Jungle",
    line: {
      es: "Pegas un enlace de GitHub y te devuelve una sola lista de lo peligroso, lo más grave primero, con cómo arreglarlo.",
      en: "Paste a GitHub link and get one list of what is dangerous, the worst first, with how to fix it.",
    },
    story: {
      es: [
        "Las herramientas de seguridad encuentran problemas, pero cada una habla su idioma. Aquí diez de ellas revisan el proyecto y dos agentes de IA juntan los avisos que dicen lo mismo.",
        "Está contado como una expedición por la selva para que alguien sin experiencia lo entienda sin miedo.",
      ],
      en: [
        "Security tools find problems, but each one speaks its own language. Here ten of them check the project and two AI agents join the warnings that say the same thing.",
        "It is told as a jungle expedition so someone with no experience can understand it without fear.",
      ],
    },
    note: {
      es: "Las revisiones corren en una sola laptop. Si está apagada, tu proyecto guarda su lugar en la cola.",
      en: "The checks run on a single laptop. When it is off, your project keeps its place in line.",
    },
    tryIt: {
      href: "https://hack-box-jungle.pages.dev",
      label: { es: "Revisar un proyecto", en: "Check a project" },
    },
    repo: "https://github.com/nadevrix/hack-box-jungle",
    video: {
      id: "rFqNUuIngI4",
      seconds: 160,
      title: "Hack Box Jungle: ten security tools, two OpenMinion agents, one list",
    },
    poster: {
      name: "hack-box-jungle",
      alt: {
        es: "Un jaguar de perfil junto a una línea de código marcada como crítica",
        en: "A jaguar in profile next to a line of code marked as critical",
      },
    },
    animal: { src: "/bio/tucan.webp", w: 700, h: 354 },
    stack: ["Python", "Docker", "JavaScript", "Cloudflare Workers", "OpenMinion"],
  },
  {
    id: "backlog-pictures",
    name: "Backlog Pictures",
    line: {
      es: "Un agente lee la tarea de lanzamiento en Jira y dirige el video 3D del producto. Pides cambios con palabras y sale en MP4.",
      en: "An agent reads the launch work item in Jira and directs the product's 3D video. Ask for changes in plain words and export it as MP4.",
    },
    story: {
      es: [
        "Un lanzamiento vive en Jira: el precio, la fecha, las aprobaciones. El video se hacía en otro lado, copiando esos datos a mano. Aquí sale de la misma tarea y se revisa contra ella.",
        "Mientras falte una aprobación, el video dice que es un borrador. Todo se dibuja y se exporta en el navegador.",
      ],
      en: [
        "A launch lives in Jira: the price, the date, the approvals. The video used to be made elsewhere, copying those facts by hand. Here it comes from the same work item and is checked against it.",
        "While an approval is missing, the video says it is a draft. Everything is drawn and exported in the browser.",
      ],
    },
    note: {
      es: "Es una app para Jira: se instala desde el repositorio, en un sitio con Rovo.",
      en: "It is a Jira app: you install it from the repository, on a site with Rovo.",
    },
    repo: "https://github.com/nadevrix/backlog-pictures",
    video: {
      id: "HaSU5mFS2BE",
      seconds: 144,
      title: "Backlog Pictures: launch videos made inside Jira, directed by Rovo",
    },
    poster: {
      name: "backlog-pictures",
      alt: {
        es: "Cuadro del video que fabricó la app: un vaso térmico azul y naranja sobre el agua",
        en: "Frame of the video made by the app: a blue and orange travel cup over water",
      },
    },
    animal: { src: "/bio/mariposa.webp", w: 520, h: 262 },
    stack: ["Atlassian Forge", "Rovo", "JavaScript", "Three.js"],
  },
  {
    id: "ant-scribble",
    name: "Ant Scribble",
    line: {
      es: "Le sacas una foto a tus apuntes y te encierra en rojo la línea exacta donde te equivocaste.",
      en: "Take a photo of your notes and it circles in red the exact line where you went wrong.",
    },
    story: {
      es: [
        "Resuelve cada ejercicio de nuevo, con Python y sin mirar tu respuesta. Si no coinciden, marca la línea donde se torció. Después ordena la página, anota la fecha del examen y te propone una sola cosa para hacer.",
        "Es la misma app en Android, en el navegador y en la computadora, hecha con React Native.",
      ],
      en: [
        "It solves every exercise again, with Python and without looking at your answer. If they do not match, it marks the line where it went off. Then it files the page, notes the exam date and gives you one single thing to do.",
        "It is the same app on Android, in the browser and on the desktop, built with React Native.",
      ],
    },
    note: {
      es: "Gratis y sin cuenta. La app para Android se baja desde el repositorio.",
      en: "Free, with no account. The Android app is downloaded from the repository.",
    },
    tryIt: {
      href: "https://ant-scribble.pages.dev/app",
      label: { es: "Abrir en el navegador", en: "Open in the browser" },
    },
    repo: "https://github.com/nadevrix/ant-scribble",
    video: {
      id: "OYofsl1lfZI",
      seconds: 141,
      title: "Ant Scribble: it tells you when your notes are wrong",
    },
    poster: {
      name: "ant-scribble",
      alt: {
        es: "Cartel de Ant Scribble: una hormiga con lápiz junto a una fórmula encerrada en rojo",
        en: "Ant Scribble poster: an ant with a pencil next to a formula circled in red",
      },
    },
    animal: { src: "/bio/rana.webp", w: 520, h: 301 },
    stack: ["React Native", "Expo", "TypeScript", "Cloudflare Workers", "Claude API"],
  },
];

/** Los que van en grande en la portada; el resto forma el mural. */
export const FEATURED = 3;

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function formatDuration(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/* ------------------------------------------------------------------ */
/* Servicios                                                           */
/* ------------------------------------------------------------------ */

export type Service = {
  id: string;
  name: Text;
  line: Text;
  includes: Record<Locale, string[]>;
  stack: string[];
  /** Producto de la pasarela que lo demuestra y qué mirar en él. */
  proof: { productId: string; text: Text };
  /** Otras pruebas públicas, cuando el producto no alcanza a cubrir todo. */
  more?: Array<{ href: string; label: Text }>;
};

export const services: Service[] = [
  {
    id: "web",
    name: {
      es: "Producto web completo",
      en: "Complete web product",
    },
    line: {
      es: "De la idea a publicado: la pantalla, el servidor, la base de datos y la puesta en línea.",
      en: "From the idea to live: the screen, the server, the database and the launch.",
    },
    includes: {
      es: [
        "Interfaz en uno o varios idiomas, para celular y computadora",
        "Servidor, base de datos y cuentas de usuario",
        "Pruebas automáticas y publicación",
      ],
      en: [
        "Interface in one or more languages, for phone and desktop",
        "Server, database and user accounts",
        "Automated tests and deployment",
      ],
    },
    stack: ["Next.js", "React", "Node.js", "PostgreSQL"],
    proof: {
      productId: "electrorex",
      text: {
        es: "Electrorex: página en tres idiomas, servidor, base de datos y contratos en un solo producto.",
        en: "Electrorex: a site in three languages, server, database and contracts in one product.",
      },
    },
  },
  {
    id: "web3",
    name: {
      es: "Contratos y apps Web3",
      en: "Web3 contracts and apps",
    },
    line: {
      es: "Trabajo con Solana (Anchor) y Stellar (Soroban): el contrato, la firma con la wallet y la pantalla que usa la gente.",
      en: "I work with Solana (Anchor) and Stellar (Soroban): the contract, the wallet signature and the screen people use.",
    },
    includes: {
      es: [
        "Contrato con sus pruebas",
        "Conexión con la wallet y lectura de la red",
        "Publicación en red de prueba o en la principal",
      ],
      en: [
        "Contract with its tests",
        "Wallet connection and on-chain reads",
        "Deployment to a test network or mainnet",
      ],
    },
    stack: ["Rust", "Anchor", "Soroban", "TypeScript"],
    proof: {
      productId: "michi-hack",
      text: {
        es: "Michi Hack: el contrato guarda el pozo, cuenta los votos y paga, en la red principal de Gno.land.",
        en: "Michi Hack: the contract holds the pot, counts the votes and pays, on Gno.land mainnet.",
      },
    },
    more: [
      {
        href: "/projects/stellar-flash",
        label: {
          es: "En Stellar: Stellar Flash",
          en: "On Stellar: Stellar Flash",
        },
      },
      {
        href: "/projects/hivework",
        label: {
          es: "En Solana: participé en Hivework",
          en: "On Solana: I took part in Hivework",
        },
      },
    ],
  },
  {
    id: "mobile",
    name: {
      es: "App móvil",
      en: "Mobile app",
    },
    line: {
      es: "Con React Native: una sola base de código para el celular y el navegador.",
      en: "With React Native: one codebase for the phone and the browser.",
    },
    includes: {
      es: [
        "App para Android y versión web",
        "Cámara, avisos y datos guardados en el aparato",
        "Instalador para descargar",
      ],
      en: [
        "Android app and web version",
        "Camera, notifications and data stored on the device",
        "Installer ready to download",
      ],
    },
    stack: ["React Native", "Expo", "TypeScript"],
    proof: {
      productId: "ant-scribble",
      text: {
        es: "Ant Scribble: la misma app en Android, en el navegador y en la computadora.",
        en: "Ant Scribble: the same app on Android, in the browser and on the desktop.",
      },
    },
  },
  {
    id: "launch",
    name: {
      es: "Página de lanzamiento",
      en: "Launch page",
    },
    line: {
      es: "Una interfaz con presencia: una sola idea, fotos reales y textos que se entienden a la primera.",
      en: "An interface with presence: one single idea, real photos and words people get the first time.",
    },
    includes: {
      es: [
        "La idea visual, con sus imágenes y sus letras",
        "Los textos, en español e inglés",
        "La página programada y publicada",
      ],
      en: [
        "The visual idea, with its images and type",
        "The words, in Spanish and English",
        "The page, coded and live",
      ],
    },
    stack: ["React", "Next.js", "CSS"],
    proof: {
      productId: "hack-box-jungle",
      text: {
        es: "Hack Box Jungle: diez herramientas de seguridad contadas como una expedición por la selva.",
        en: "Hack Box Jungle: ten security tools told as a jungle expedition.",
      },
    },
  },
  {
    id: "video",
    name: {
      es: "Demo y video de presentación",
      en: "Demo and launch video",
    },
    line: {
      es: "Un video de 2 a 3 minutos que muestra el producto funcionando de verdad, con su miniatura.",
      en: "A 2 to 3 minute video that shows the product really working, with its thumbnail.",
    },
    includes: {
      es: [
        "Guion y grabación de la app real",
        "Voz sintética, subtítulos y montaje",
        "Miniatura para YouTube",
      ],
      en: [
        "Script and recording of the real app",
        "Synthetic voice, subtitles and editing",
        "YouTube thumbnail",
      ],
    },
    stack: [],
    proof: {
      productId: "backlog-pictures",
      text: {
        es: "Backlog Pictures: 2:24, abre con el resultado y después muestra cómo se llegó.",
        en: "Backlog Pictures: 2:24, it opens with the result and then shows how it got there.",
      },
    },
  },
];

/* ------------------------------------------------------------------ */
/* Resultados: exactamente los tres de TEXTOS.md                       */
/* ------------------------------------------------------------------ */

export type ProofLink = {
  href: string;
  label: Text;
  /** Qué va a encontrar quien abra el enlace. */
  hint: Text;
};

export type Result = {
  id: "scf-45" | "the-bridge" | "dev3pack";
  /** Nombre corto del programa. */
  name: string;
  /** La frase exacta. No se cambia sin cambiar TEXTOS.md. */
  sentence: Text;
  /** La misma cifra de la frase, para verla de lejos. */
  figure: Text;
  figureLabel: Text;
  /** Aclaración de alcance: el resultado es del equipo. */
  scope: Text;
  links: ProofLink[];
  capture?: {
    src: string;
    width: number;
    height: number;
    alt: Text;
    caption: Text;
    /** Fila que se resalta, en porcentaje del alto. */
    mark?: { top: number; height: number };
  };
};

export const results: Result[] = [
  {
    id: "scf-45",
    name: "Stellar Community Fund #45",
    sentence: {
      es: "Participé en el Stellar Community Fund #45 con Pollar: 1 de 8 proyectos premiados entre los 44 del Open Track.",
      en: "Took part in Stellar Community Fund #45 with Pollar: 1 of 8 projects awarded among the 44 in the Open Track.",
    },
    figure: { es: "1 de 8", en: "1 of 8" },
    figureLabel: {
      es: "proyectos premiados, entre 44",
      en: "projects awarded, among 44",
    },
    scope: {
      es: "Proyecto de equipo. Participé en 2026; el resultado es del equipo.",
      en: "A team project. I took part in 2026; the result belongs to the team.",
    },
    links: [
      {
        href: "https://communityfund.stellar.org/submissions/recckTHeXmCZhugyM#:~:text=Rodrigo%20Ricaldez%20Martinez",
        label: { es: "Mi nombre en el equipo", en: "My name on the team" },
        hint: {
          es: "La postulación en la página del fondo. Mi nombre está al final, en la sección Team.",
          en: "The submission on the fund's website. My name is near the end, in the Team section.",
        },
      },
      {
        href: "https://medium.com/stellar-community/scf-45-round-recap-1ecf281821ab",
        label: { es: "Resultado oficial", en: "Official result" },
        hint: {
          es: "El resumen de la ronda: 8 premiados entre los 44 del Open Track.",
          en: "The round recap: 8 awarded among the 44 in the Open Track.",
        },
      },
    ],
  },
  {
    id: "the-bridge",
    name: "The Bridge Accelerator",
    sentence: {
      es: "Participé en The Bridge Accelerator (Dev3pack × Solana) con Pollar: 1 de 13 startups seleccionadas.",
      en: "Took part in The Bridge Accelerator (Dev3pack × Solana) with Pollar: 1 of 13 startups selected.",
    },
    figure: { es: "1 de 13", en: "1 of 13" },
    figureLabel: { es: "startups seleccionadas", en: "startups selected" },
    scope: {
      es: "Proyecto de equipo. Participé en 2026; el resultado es del equipo.",
      en: "A team project. I took part in 2026; the result belongs to the team.",
    },
    links: [
      {
        href: "https://dorahacks.io/buidl/46221/team",
        label: { es: "Mi nombre en el equipo", en: "My name on the team" },
        hint: {
          es: "La página del equipo en DoraHacks.",
          en: "The team page on DoraHacks.",
        },
      },
      {
        href: "https://youtu.be/NgdN5shh5OE?t=6366",
        label: { es: "Demo Day (min 1:46:06)", en: "Demo Day (at 1:46:06)" },
        hint: {
          es: "La presentación grabada. El enlace abre en el minuto justo.",
          en: "The recorded pitch. The link opens at the right minute.",
        },
      },
      {
        href: "https://x.com/dev3pack/status/2077755247263670676",
        label: { es: "Resultado oficial", en: "Official result" },
        hint: {
          es: "La publicación de Dev3pack con las 13 seleccionadas.",
          en: "Dev3pack's post with the 13 selected startups.",
        },
      },
    ],
    capture: {
      src: "/pruebas/the-bridge-equipo.webp",
      width: 690,
      height: 177,
      alt: {
        es: "Fila de la lista del equipo en DoraHacks: Rodrigo Ricaldez Martinez, Member",
        en: "Row of the team list on DoraHacks: Rodrigo Ricaldez Martinez, Member",
      },
      caption: {
        es: "Recorte de la página del equipo en DoraHacks, capturada el 18 de diciembre de 2026.",
        en: "Crop of the team page on DoraHacks, captured on December 18, 2026.",
      },
    },
  },
  {
    id: "dev3pack",
    name: "Dev3pack Global Hackathon",
    sentence: {
      es: "Participé en el Dev3pack Global Hackathon con Hivework: puesto 38 entre más de 380 proyectos de 89 países, y 2.º de Bolivia.",
      en: "Took part in the Dev3pack Global Hackathon with Hivework: #38 of 380+ projects from 89 countries, and 2nd in Bolivia.",
    },
    figure: { es: "Puesto 38", en: "#38" },
    figureLabel: {
      es: "entre más de 380 proyectos, 2.º de Bolivia",
      en: "of 380+ projects, 2nd in Bolivia",
    },
    scope: {
      es: "Proyecto de equipo. Participé en 2026; el resultado es del equipo.",
      en: "A team project. I took part in 2026; the result belongs to the team.",
    },
    links: [
      {
        href: "https://colosseum.com/arena/projects/hivework#:~:text=Rodrigo%20Ricaldez%20Martinez",
        label: { es: "Mi nombre en el equipo", en: "My name on the team" },
        hint: {
          es: "La página de Hivework en Colosseum, sección Team.",
          en: "The Hivework page on Colosseum, Team section.",
        },
      },
      {
        href: "https://hack.dev3pack.xyz/leaderboard",
        label: { es: "Resultado oficial", en: "Official result" },
        hint: {
          es: "La tabla de posiciones. Hivework está en la página 4.",
          en: "The leaderboard. Hivework is on page 4.",
        },
      },
      {
        href: "https://hack.dev3pack.xyz",
        label: { es: "Cifras de la edición", en: "Edition figures" },
        hint: {
          es: "Más de 380 proyectos y 89 países, en la página del evento.",
          en: "380+ projects and 89 countries, on the event page.",
        },
      },
    ],
    capture: {
      src: "/pruebas/dev3pack-tabla.webp",
      width: 1232,
      height: 1044,
      alt: {
        es: "Página 4 de la tabla de posiciones de Dev3pack: Hivework, de Bolivia, en el puesto 38",
        en: "Page 4 of the Dev3pack leaderboard: Hivework, from Bolivia, at number 38",
      },
      caption: {
        es: "Página 4 de la tabla de posiciones, capturada el 17 de diciembre de 2026.",
        en: "Page 4 of the leaderboard, captured on December 17, 2026.",
      },
      mark: { top: 72.0, height: 9.3 },
    },
  },
];

export function getResult(id: string) {
  return results.find((result) => result.id === id);
}
