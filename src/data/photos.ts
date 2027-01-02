/**
 * Fotos y materiales del sitio. Todos son reales y con licencia libre: ninguno
 * está generado con IA.
 *
 * Los archivos están en `public/bio/`. Este listado alimenta la página de
 * créditos, así que una imagen nueva se agrega aquí con su autor, su licencia
 * y su página de origen.
 */
import type { Locale } from "./projects";

type Text = Record<Locale, string>;

export type Credit = {
  /** Qué se ve. */
  subject: Text;
  /** Dónde se usa dentro del sitio. */
  use: Text;
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
  changes: Text;
};

const BY_SA_4 = "https://creativecommons.org/licenses/by-sa/4.0";
const BY_SA_3 = "https://creativecommons.org/licenses/by-sa/3.0";
const BY_SA_2 = "https://creativecommons.org/licenses/by-sa/2.0";
const BY_3 = "https://creativecommons.org/licenses/by/3.0";
const BY_2 = "https://creativecommons.org/licenses/by/2.0";
const CC0 = "https://creativecommons.org/publicdomain/zero/1.0";
const NASA = "https://www.nasa.gov/nasa-brand-center/images-and-media/";

const cut: Text = {
  es: "Recortada del fondo.",
  en: "Cut out from its background.",
};
const cutLight: Text = {
  es: "Recortada del fondo y aclarada.",
  en: "Cut out from its background and brightened.",
};
const tile: Text = {
  es: "Usada como textura: recortada y repetida.",
  en: "Used as a texture: cropped and tiled.",
};

export const credits: Credit[] = [
  {
    subject: { es: "Témpano en el mar antártico", en: "Iceberg in Antarctic sea ice" },
    use: { es: "Portada y contacto", en: "Home cover and contact" },
    title: "Ice Bridge Antarctic Sea Ice (NASA ID 200910220009HQ)",
    author: "NASA / Jane Peterson",
    license: "Dominio público (NASA)",
    licenseUrl: NASA,
    source: "https://images.nasa.gov/details/200910220009HQ",
    changes: { es: "Oscurecida, espejada y recortada.", en: "Darkened, mirrored and cropped." },
  },
  {
    subject: { es: "Hielo de témpano, de cerca", en: "Iceberg ice, close up" },
    use: { es: "Letras, botones y placas de hielo; la punta del témpano en contacto", en: "Ice letters, buttons and plates; the iceberg tip in the contact section" },
    title: "Detalle iceberg 8.jpg y Detalle iceberg 7.jpg",
    author: "LBM1948",
    license: "CC BY-SA 4.0",
    licenseUrl: BY_SA_4,
    source: "https://commons.wikimedia.org/wiki/File:Detalle_iceberg_8.jpg",
    changes: { es: "Montaje de dos fotos, recortado y repetido como textura.", en: "A montage of two photos, cropped and tiled as a texture." },
  },
  {
    subject: { es: "Oso polar nadando", en: "Polar bear swimming" },
    use: { es: "Portada y contacto", en: "Home cover and contact" },
    title: "Ursus maritimus -San Diego Zoo, California, USA -swimming-8a.jpg",
    author: "Brian Snelson",
    license: "CC BY 2.0",
    licenseUrl: BY_2,
    source: "https://commons.wikimedia.org/wiki/File:Ursus_maritimus_-San_Diego_Zoo,_California,_USA_-swimming-8a.jpg",
    changes: { es: "Recortada del fondo y teñida.", en: "Cut out from its background and tinted." },
  },
  {
    subject: { es: "Tiburón azul", en: "Blue shark" },
    use: { es: "Contacto", en: "Contact" },
    title: "Tiburón azul (Prionace glauca), canal Fayal-Pico, islas Azores, Portugal, 2020-07-27, DD 31.jpg",
    author: "Diego Delso",
    license: "CC BY-SA 4.0",
    licenseUrl: BY_SA_4,
    source: "https://commons.wikimedia.org/wiki/File:Tibur%C3%B3n_azul_(Prionace_glauca),_canal_Fayal-Pico,_islas_Azores,_Portugal,_2020-07-27,_DD_31.jpg",
    changes: { es: "Recortada del fondo y teñida.", en: "Cut out from its background and tinted." },
  },
  {
    subject: { es: "Trucha ártica", en: "Arctic char" },
    use: { es: "Contacto", en: "Contact" },
    title: "Salvelinus alpinus.JPG",
    author: "Zouavman Le Zouave",
    license: "CC BY-SA 3.0",
    licenseUrl: BY_SA_3,
    source: "https://commons.wikimedia.org/wiki/File:Salvelinus_alpinus.JPG",
    changes: { es: "Recortada del fondo y teñida.", en: "Cut out from its background and tinted." },
  },
  {
    subject: { es: "Pizarra, caliza y roca en capas", en: "Slate, limestone and layered rock" },
    use: { es: "Cabecera, pie, resultados y páginas de prueba", en: "Header, footer, results and proof pages" },
    title: "Texturas dark_rock_02, marble_rock_02 y cliff_side",
    author: "Poly Haven",
    license: "CC0",
    licenseUrl: CC0,
    source: "https://polyhaven.com",
    changes: tile,
  },
  {
    subject: { es: "Selva cerrada", en: "Dense rainforest" },
    use: { es: "Fondo de la sección de trabajo", en: "Background of the work section" },
    title: "Rainforest at Singapore Botanic Gardens",
    author: "Daniel Case",
    license: "CC BY-SA 2.0",
    licenseUrl: BY_SA_2,
    source: "https://www.flickr.com/photos/8272478@N04/54270940061",
    changes: { es: "Oscurecida y recortada.", en: "Darkened and cropped." },
  },
  {
    subject: { es: "Selva con cascada", en: "Rainforest with a waterfall" },
    use: { es: "Página de proyectos", en: "Projects page" },
    title: "Waterfall Green",
    author: "Skitter Photo",
    license: "CC0",
    licenseUrl: CC0,
    source: "https://stocksnap.io/photo/waterfall-green-ADB384A0E3",
    changes: { es: "Oscurecida y recortada.", en: "Darkened and cropped." },
  },
  {
    subject: { es: "Corteza, tablones, musgo y papel", en: "Bark, planks, moss and paper" },
    use: { es: "Tableros, etiquetas, botones y hojas de lectura", en: "Boards, tags, buttons and reading sheets" },
    title: "Bark014, Moss002, Paper003 (ambientCG); bark_brown_02 y brown_planks_08 (Poly Haven)",
    author: "ambientCG y Poly Haven",
    license: "CC0",
    licenseUrl: CC0,
    source: "https://ambientcg.com",
    changes: tile,
  },
  {
    subject: { es: "Jaguar", en: "Jaguar" },
    use: { es: "Tarjeta de Electrorex", en: "Electrorex card" },
    title: "Jaguar Ašok - Panthera onca Zoo Hodonin.jpg",
    author: "Bohuna Mikulicová",
    license: "CC BY-SA 3.0",
    licenseUrl: BY_SA_3,
    source: "https://commons.wikimedia.org/wiki/File:Jaguar_A%C5%A1ok_-_Panthera_onca_Zoo_Hodonin.jpg",
    changes: cut,
  },
  {
    subject: { es: "Guacamayos rojos", en: "Scarlet macaws" },
    use: { es: "Tarjeta de Michi Hack", en: "Michi Hack card" },
    title: "Scarlet Macaw",
    author: "Michael Gwyther-Jones",
    license: "CC BY 2.0",
    licenseUrl: BY_2,
    source: "https://www.flickr.com/photos/12587661@N06/51735460527",
    changes: cut,
  },
  {
    subject: { es: "Tucán toco", en: "Toco toucan" },
    use: { es: "Tarjeta de Hack Box Jungle", en: "Hack Box Jungle card" },
    title: "Toco Toucan - Ramphastos toco, Brazil, November 5, 2024",
    author: "Judy Gallagher",
    license: "CC BY 2.0",
    licenseUrl: BY_2,
    source: "https://www.flickr.com/photos/52450054@N04/54119939048",
    changes: cut,
  },
  {
    subject: { es: "Mariposa morfo azul", en: "Blue morpho butterfly" },
    use: { es: "Tarjeta de Backlog Pictures", en: "Backlog Pictures card" },
    title: "Blue Morpho (Morpho peleides)",
    author: "Bernard DUPONT",
    license: "CC BY-SA 2.0",
    licenseUrl: BY_SA_2,
    source: "https://www.flickr.com/photos/65695019@N07/51548741771",
    changes: cut,
  },
  {
    subject: { es: "Rana de ojos rojos", en: "Red-eyed tree frog" },
    use: { es: "Tarjeta de Ant Scribble", en: "Ant Scribble card" },
    title: "Red-eyed Tree Frog (Agalychnis callidryas)",
    author: "rawpixel",
    license: "CC0",
    licenseUrl: CC0,
    source: "https://www.rawpixel.com/image/3339343/free-photo-image-frog-tree-public-domain",
    changes: cut,
  },
  {
    subject: { es: "Panda rojo Futa, de pie", en: "Futa the red panda, standing" },
    use: { es: "Tarjeta de Word In", en: "Word In card" },
    title: "Futa red panda Chiba Zoological Park 2010 04.jpg",
    author: "KQuhen",
    license: "CC BY-SA 4.0",
    licenseUrl: BY_SA_4,
    source: "https://commons.wikimedia.org/wiki/File:Futa_red_panda_Chiba_Zoological_Park_2010_04.jpg",
    changes: cut,
  },
  {
    subject: { es: "Camaleón pantera", en: "Panther chameleon" },
    use: { es: "Tarjeta de ChamelotGame", en: "ChamelotGame card" },
    title: "Panther chameleon (Furcifer pardalis) male Nosy Be.jpg",
    author: "Charles J. Sharp",
    license: "CC BY-SA 4.0",
    licenseUrl: BY_SA_4,
    source: "https://commons.wikimedia.org/wiki/File:Panther_chameleon_(Furcifer_pardalis)_male_Nosy_Be.jpg",
    changes: cut,
  },
  {
    subject: { es: "Oveja de nariz negra del Valais", en: "Valais Blacknose sheep" },
    use: { es: "Tarjeta de Yarnvasion", en: "Yarnvasion card" },
    title: "Valais Blacknose sheep 2.jpg",
    author: "Tiia Monto",
    license: "CC BY-SA 3.0",
    licenseUrl: BY_SA_3,
    source: "https://commons.wikimedia.org/wiki/File:Valais_Blacknose_sheep_2.jpg",
    changes: cutLight,
  },
  {
    subject: { es: "Gorila de espalda plateada", en: "Silverback gorilla" },
    use: { es: "Tarjeta de Muscle Paint", en: "Muscle Paint card" },
    title: "Silverback gorilla at Taronga Zoo, Sydney 2021.jpg",
    author: "Pbernd0910",
    license: "CC BY-SA 4.0",
    licenseUrl: BY_SA_4,
    source: "https://commons.wikimedia.org/wiki/File:Silverback_gorilla_at_Taronga_Zoo,_Sydney_2021.jpg",
    changes: cutLight,
  },
  {
    subject: { es: "Hoja de monstera", en: "Monstera leaf" },
    use: { es: "Sección de trabajo", en: "Work section" },
    title: "Monstera Deliciosa",
    author: "Brett Jordan",
    license: "CC BY 2.0",
    licenseUrl: BY_2,
    source: "https://www.flickr.com/photos/55497864@N00/52192363573",
    changes: cut,
  },
  {
    subject: { es: "Hoja tropical", en: "Tropical leaf" },
    use: { es: "Sección de trabajo", en: "Work section" },
    title: "20220323_113042",
    author: "MaxwellFury",
    license: "CC0",
    licenseUrl: CC0,
    source: "https://www.flickr.com/photos/142802911@N08/52016371717",
    changes: cut,
  },
  {
    subject: { es: "Ondas en la arena", en: "Ripples in sand" },
    use: { es: "Fondo de servicios", en: "Background of the services section" },
    title: "161 - Sandy Lines (7175397263).jpg",
    author: "Matthew Dillon",
    license: "CC BY-SA 2.0",
    licenseUrl: BY_SA_2,
    source: "https://commons.wikimedia.org/wiki/File:161_-_Sandy_Lines_(7175397263).jpg",
    changes: { es: "Oscurecida y recortada.", en: "Darkened and cropped." },
  },
  {
    subject: { es: "Ondas en una duna del Néguev", en: "Ripples on a dune in the Negev" },
    use: { es: "Letras y botones de arena", en: "Sand letters and buttons" },
    title: "Complex Ripples in Sand Dune in Negev Desert.jpg",
    author: "Hezi Yizhaq",
    license: "CC BY 3.0",
    licenseUrl: BY_3,
    source: "https://commons.wikimedia.org/wiki/File:Complex_Ripples_in_Sand_Dune_in_Negev_Desert.jpg",
    changes: tile,
  },
  {
    subject: { es: "Césped y tablas de madera", en: "Grass and wooden boards" },
    use: { es: "Sección Sobre mí", en: "About section" },
    title: "Grass004 (ambientCG); oak_wood_planks y wood_plank_wall (Poly Haven)",
    author: "ambientCG y Poly Haven",
    license: "CC0",
    licenseUrl: CC0,
    source: "https://ambientcg.com/view?id=Grass004",
    changes: tile,
  },
];

/** Fotos dentro del cartel de Michi Hack: su lista completa vive en su sitio. */
export const productCredits = {
  href: "https://michi-hack.pages.dev/credits",
  text: {
    es: "Los gatos del cartel de Michi Hack salen de fotos de Wikimedia Commons, y la nebulosa y la luna, de la NASA. La lista completa, con autores y licencias, está en la página de créditos de Michi Hack.",
    en: "The cats on the Michi Hack poster come from Wikimedia Commons photos, and the nebula and the moon from NASA. The full list, with authors and licenses, is on Michi Hack's credits page.",
  },
};

/** Fotos que se ven dentro de los recortes de video de la pasarela. */
export const clipCredits = {
  href: "https://hack-box-jungle.pages.dev/credits.txt",
  text: {
    es: "Los recortes mudos de la pasarela salen de los videos publicados de cada producto. En el de Hack Box Jungle se ven fotos de animales con licencia libre; la lista, con autores y licencias, está en los créditos de Hack Box Jungle. Dentro de Word In, ChamelotGame y Muscle Paint hay imágenes hechas con IA.",
    en: "The silent clips on the catwalk come from the published video of each product. The one for Hack Box Jungle shows freely licensed animal photos; the list, with authors and licenses, is in the Hack Box Jungle credits. Word In, ChamelotGame and Muscle Paint contain images made with AI.",
  },
};
