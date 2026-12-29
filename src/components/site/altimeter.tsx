"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/data/projects";
import {
  descent,
  formatMetres,
  letterWidth,
  LOWLANDS,
  SUMMIT,
} from "@/lib/altitude";

export type Stop = {
  /** Id de la sección a la que lleva. */
  id: string;
  metres: number;
  place: string;
};

/**
 * Regla de altura a escala. Cada tramo está en su lugar verdadero entre los
 * 6.088 m de la cumbre y los 416 m de Santa Cruz, y la marca baja con la
 * página. Los tramos son enlaces: también sirve de índice.
 *
 * Escribe directo en el DOM para no volver a dibujar React en cada
 * desplazamiento.
 */
export function Altimeter({
  locale,
  stops,
  label,
}: {
  locale: Locale;
  stops: Stop[];
  label: string;
}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = root.current;
    if (!nav) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-metres-from]"),
    );
    const readouts = Array.from(
      document.querySelectorAll<HTMLElement>("[data-altitude]"),
    );
    const links = Array.from(nav.querySelectorAll<HTMLElement>("[data-stop]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.scrollY + window.innerHeight * 0.5;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      let metres = SUMMIT;
      let current = sections[0]?.id;

      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (line < top) break;
        const from = Number(section.dataset.metresFrom);
        const to = Number(section.dataset.metresTo);
        const progress = Math.min(
          1,
          Math.max(0, (line - top) / Math.max(1, section.offsetHeight)),
        );
        metres = from + (to - from) * progress;
        current = section.id;
      }

      if (atBottom) metres = LOWLANDS;
      if (window.scrollY < 8) metres = SUMMIT;

      const text = `${formatMetres(metres, locale)} m`;
      for (const readout of readouts) {
        readout.textContent = text;
        // La cifra también se ensancha al bajar, como los títulos.
        readout.style.setProperty("--ancho", letterWidth(metres));
      }
      nav.style.setProperty("--bajada", String(descent(metres)));
      for (const link of links) {
        if (link.dataset.stop === current) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [locale]);

  return (
    <nav className="altimetro" ref={root} aria-label={label}>
      <ol>
        {stops.map((stop) => (
          <li
            key={stop.id}
            style={{ "--altura": descent(stop.metres) } as React.CSSProperties}
          >
            <a href={`#${stop.id}`} data-stop={stop.id}>
              <span className="altimetro-lugar">{stop.place}</span>
              <span className="altimetro-metros">
                {formatMetres(stop.metres, locale)}
              </span>
            </a>
          </li>
        ))}
      </ol>
      <span className="altimetro-marca" aria-hidden="true">
        <span data-altitude>{formatMetres(SUMMIT, locale)} m</span>
      </span>
    </nav>
  );
}
