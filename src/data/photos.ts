/**
 * Fotos del sitio. Todas son reales y con licencia libre.
 *
 * Los archivos están en `public/fotos/<nombre>-<ancho>.webp`. El mismo listado
 * alimenta la página de créditos y `public/creditos/CREDITOS.txt`, así que una
 * foto nueva se agrega aquí con su autor, su licencia y su página de origen.
 */
import type { Locale } from "./projects";

type Text = Record<Locale, string>;

export type Photo = {
  widths: number[];
  width: number;
  height: number;
  alt: Text;
};

export type Credit = {
  /** Qué se ve y dónde. */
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

const pictures = {
  cumbre: {
    widths: [900, 1600, 2400],
    width: 2400,
    height: 1600,
    alt: {
      es: "Arista nevada en la cumbre del Huayna Potosí al amanecer, con el Illimani al fondo",
      en: "Snow ridge on the summit of Huayna Potosí at dawn, with Illimani in the distance",
    },
  },
  "cumbre-frente": {
    widths: [900, 1600, 2400],
    width: 2400,
    height: 1600,
    alt: { es: "", en: "" },
  },
  nubes: {
    widths: [900, 1600, 2400],
    width: 2400,
    height: 575,
    alt: { es: "", en: "" },
  },
  salar: {
    widths: [900, 1600, 2400],
    width: 2400,
    height: 1800,
    alt: {
      es: "Costra blanca del Salar de Uyuni hasta el horizonte, bajo un cielo azul",
      en: "White crust of the Uyuni salt flat reaching the horizon under a blue sky",
    },
  },
  "salar-tarde": {
    widths: [900, 1600, 2400],
    width: 2400,
    height: 1594,
    alt: {
      es: "Hexágonos de sal del Salar de Uyuni con la última luz del día",
      en: "Salt hexagons of the Uyuni salt flat in the last light of the day",
    },
  },
  huellas: {
    widths: [900, 1400, 1800],
    width: 1800,
    height: 1804,
    alt: {
      es: "Hileras de huellas de dinosaurio que suben por la pared de roca de Cal Orck'o",
      en: "Rows of dinosaur tracks climbing the rock wall of Cal Orck'o",
    },
  },
  selva: {
    widths: [900, 1500],
    width: 1500,
    height: 1125,
    alt: {
      es: "Camino angosto cortado en una montaña cubierta de selva, en los Yungas",
      en: "Narrow road cut into a mountain covered in jungle, in the Yungas",
    },
  },
  takesi: {
    widths: [600, 1100],
    width: 1100,
    height: 1375,
    alt: {
      es: "Pasarela de tablones que entra en la selva, en la ruta del Takesi",
      en: "Plank catwalk going into the jungle, on the Takesi trail",
    },
  },
  puente: {
    widths: [900, 1500, 2000],
    width: 2000,
    height: 1239,
    alt: {
      es: "Puente colgante de madera entre los árboles del Curichi La Madre, en Santa Cruz de la Sierra",
      en: "Wooden hanging bridge among the trees of Curichi La Madre, in Santa Cruz de la Sierra",
    },
  },
  perezoso: {
    widths: [300, 600],
    width: 600,
    height: 575,
    alt: {
      es: "Un perezoso que se asoma con media sonrisa",
      en: "A sloth peeking out with half a smile",
    },
  },
} satisfies Record<string, Photo>;

export type PhotoName = keyof typeof pictures;
export const photos: Record<PhotoName, Photo> = pictures;

const BY_SA_4 = "https://creativecommons.org/licenses/by-sa/4.0";
const BY_SA_2 = "https://creativecommons.org/licenses/by-sa/2.0";
const BY_4 = "https://creativecommons.org/licenses/by/4.0";
const BY_2 = "https://creativecommons.org/licenses/by/2.0";

export const credits: Credit[] = [
  {
    subject: {
      es: "Cumbre del Huayna Potosí, con el Illimani al fondo",
      en: "Summit of Huayna Potosí, with Illimani in the distance",
    },
    use: { es: "Portada", en: "Home, first section" },
    title: "Gipfel Huayna Potosi.jpg",
    author: "Manuelsilvanpeter",
    license: "CC BY-SA 4.0",
    licenseUrl: BY_SA_4,
    source: "https://commons.wikimedia.org/wiki/File:Gipfel_Huayna_Potosi.jpg",
    changes: {
      es: "Oscurecida y separada en dos capas para que el nombre quede detrás del horizonte.",
      en: "Darkened and split in two layers so the name sits behind the horizon.",
    },
  },
  {
    subject: {
      es: "Mar de nubes al amanecer en Coroico, Yungas de La Paz",
      en: "Sea of clouds at dawn in Coroico, Yungas of La Paz",
    },
    use: {
      es: "Portada, al bajar de la cumbre y al entrar a la selva",
      en: "Home, on the way down from the summit and into the jungle",
    },
    title: "Nubes de coroico.jpg",
    author: "Karmelo777 (Carmelo Calderón)",
    license: "CC BY-SA 4.0",
    licenseUrl: BY_SA_4,
    source: "https://commons.wikimedia.org/wiki/File:Nubes_de_coroico.jpg",
    changes: {
      es: "Recortada: quedan solo las nubes, sin los cerros, el cielo ni los árboles, con más contraste.",
      en: "Cut out: only the clouds remain, without the hills, the sky or the trees, with more contrast.",
    },
  },
  {
    subject: { es: "Salar de Uyuni de día", en: "Uyuni salt flat by day" },
    use: { es: "Portada, servicios", en: "Home, services" },
    title: "20170809 Bolivia 1521 Uyuni sRGB (37926739616).jpg",
    author: "Dan Lundberg",
    license: "CC BY-SA 2.0",
    licenseUrl: BY_SA_2,
    source:
      "https://commons.wikimedia.org/wiki/File:20170809_Bolivia_1521_Uyuni_sRGB_(37926739616).jpg",
    changes: { es: "Contraste ajustado.", en: "Contrast adjusted." },
  },
  {
    subject: {
      es: "Hexágonos de sal al atardecer, Salar de Uyuni",
      en: "Salt hexagons at sunset, Uyuni salt flat",
    },
    use: { es: "Página de servicios", en: "Services page" },
    title: "Bolivia (4038148540).jpg",
    author: "M M from Switzerland",
    license: "CC BY-SA 2.0",
    licenseUrl: BY_SA_2,
    source: "https://commons.wikimedia.org/wiki/File:Bolivia_(4038148540).jpg",
    changes: { es: "Solo cambio de tamaño.", en: "Resized only." },
  },
  {
    subject: {
      es: "Huellas de saurópodos en la pared de Cal Orck'o, Sucre",
      en: "Sauropod tracks on the wall of Cal Orck'o, Sucre",
    },
    use: {
      es: "Portada, resultados, y páginas de prueba",
      en: "Home, results, and proof pages",
    },
    title: "Huellas de dinosaurios saurópodos en Cal Orcko, Sucre.jpg",
    author: "Paleoninja",
    license: "CC BY 4.0",
    licenseUrl: BY_4,
    source:
      "https://commons.wikimedia.org/wiki/File:Huellas_de_dinosaurios_saur%C3%B3podos_en_Cal_Orcko,_Sucre.jpg",
    changes: {
      es: "Recortada (sin el cielo ni la persona del original), con menos color y más contraste.",
      en: "Cropped (without the sky or the person in the original), with less colour and more contrast.",
    },
  },
  {
    subject: {
      es: "Camino a los Yungas de La Paz",
      en: "Road to the Yungas of La Paz",
    },
    use: {
      es: "Fondo de la pasarela y página de productos",
      en: "Background of the catwalk and products page",
    },
    title: "03-Yungas Rd North-nX-12.jpg",
    author: "PsamatheM",
    license: "CC BY-SA 4.0",
    licenseUrl: BY_SA_4,
    source:
      "https://commons.wikimedia.org/wiki/File:03-Yungas_Rd_North-nX-12.jpg",
    changes: { es: "Oscurecida.", en: "Darkened." },
  },
  {
    subject: {
      es: "Puente en la ruta del Takesi, Yungas de La Paz",
      en: "Footbridge on the Takesi trail, Yungas of La Paz",
    },
    use: { es: "Entrada de la pasarela", en: "Start of the catwalk" },
    title: "Puente en la ruta Takesi.jpg",
    author: "Saidalefotografia",
    license: "CC BY-SA 4.0",
    licenseUrl: BY_SA_4,
    source:
      "https://commons.wikimedia.org/wiki/File:Puente_en_la_ruta_Takesi.jpg",
    changes: { es: "Solo cambio de tamaño.", en: "Resized only." },
  },
  {
    subject: {
      es: "Puente colgante del Curichi La Madre, Santa Cruz de la Sierra",
      en: "Hanging bridge at Curichi La Madre, Santa Cruz de la Sierra",
    },
    use: { es: "Llegada y página de contacto", en: "Arrival and contact page" },
    title: "Detalle puente colgante sendero Curichi La Madre.jpg",
    author: "Alhen",
    license: "CC BY-SA 4.0",
    licenseUrl: BY_SA_4,
    source:
      "https://commons.wikimedia.org/wiki/File:Detalle_puente_colgante_sendero_Curichi_La_Madre.jpg",
    changes: { es: "Recortada.", en: "Cropped." },
  },
  {
    subject: { es: "Perezoso", en: "Sloth" },
    use: { es: "Detrás del formulario", en: "Behind the contact form" },
    title: "Bicho-preguiça (Folivora).jpg",
    author: "Nortondefeis",
    license: "CC BY-SA 4.0",
    licenseUrl: BY_SA_4,
    source:
      "https://commons.wikimedia.org/wiki/File:Bicho-pregui%C3%A7a_(Folivora).jpg",
    changes: {
      es: "Recortado del fondo, con una mancha roja del labio atenuada.",
      en: "Cut out from its background, with a red mark on the lip toned down.",
    },
  },
  {
    subject: {
      es: "Jaguar del cartel de Hack Box Jungle",
      en: "Jaguar on the Hack Box Jungle poster",
    },
    use: { es: "Cartel del producto", en: "Product poster" },
    title:
      "Jaguar - Panthera onca, Encontro das Aguas State Park, Brazil, October 26, 2024",
    author: "Judy Gallagher",
    license: "CC BY 2.0",
    licenseUrl: BY_2,
    source: "https://www.flickr.com/photos/52450054@N04/54116321038",
    changes: {
      es: "Recortado y combinado en el cartel.",
      en: "Cut out and combined into the poster.",
    },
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
    es: "Los recortes mudos de la pasarela salen de los videos publicados de cada producto. En el de Hack Box Jungle se ven fotos de animales con licencia libre; la lista, con autores y licencias, está en los créditos de Hack Box Jungle.",
    en: "The silent clips on the catwalk come from the published video of each product. The one for Hack Box Jungle shows freely licensed animal photos; the list, with authors and licenses, is in the Hack Box Jungle credits.",
  },
};
