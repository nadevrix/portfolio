/**
 * Escribe public/creditos/CREDITOS.txt a partir de src/data/photos.ts, para que
 * la página de créditos y el archivo digan siempre lo mismo.
 */
import { writeFileSync } from "node:fs";
import { clipCredits, credits, productCredits } from "../src/data/photos.ts";

const blocks = credits.map((credit) =>
  [
    credit.subject.es,
    `  Uso: ${credit.use.es}`,
    `  Título original: ${credit.title}`,
    `  Autor: ${credit.author}`,
    `  Licencia: ${credit.license} (${credit.licenseUrl})`,
    `  Origen: ${credit.source}`,
    `  Cambios: ${credit.changes.es}`,
  ].join("\n"),
);

const text = `Fotos del portafolio de Rodrigo Ricaldez Martinez.

Todas son fotos reales con licencia libre. Ninguna está generada con IA.
Quienes las tomaron no respaldan este sitio.
Las versiones modificadas de fotos CC BY-SA se comparten con la misma licencia.

${blocks.join("\n\n")}

Cartel de Michi Hack
  ${productCredits.text.es}
  ${productCredits.href}

Videos de la pasarela
  ${clipCredits.text.es}
  ${clipCredits.href}

Letras: Anybody e Instrument Sans, SIL Open Font License 1.1.
`;

writeFileSync(new URL("../public/creditos/CREDITOS.txt", import.meta.url), text);
