"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/data/projects";
import { descent, formatMetres, LOWLANDS, SUMMIT } from "@/lib/altitude";
import { createNeedle } from "@/lib/needle";
import { paintAltitude } from "./altitude";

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
    const readout = document.querySelector<HTMLElement>("[data-altitude]");
    if (!nav || !readout) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-metres-from]"),
    );
    const links = Array.from(nav.querySelectorAll<HTMLElement>("[data-stop]"));
    let stretches: Array<{
      id: string;
      top: number;
      height: number;
      from: number;
      to: number;
    }> = [];
    let current = "";
    let frame = 0;
    let signTimer = 0;

    const needle = createNeedle((metres) => {
      paintAltitude(readout, metres, locale);
      nav.style.setProperty("--bajada", descent(metres).toFixed(4));
    });

    // Las medidas se guardan: leerlas en cada cuadro frena el desplazamiento.
    const measure = () => {
      stretches = sections.map((section) => ({
        id: section.id,
        top: section.getBoundingClientRect().top + window.scrollY,
        height: Math.max(1, section.offsetHeight),
        from: Number(section.dataset.metresFrom),
        to: Number(section.dataset.metresTo),
      }));
    };

    const arrive = (id: string) => {
      const first = current === "";
      current = id;
      window.clearTimeout(signTimer);
      for (const link of links) {
        const here = link.dataset.stop === id;
        if (here) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
        // El nombre del lugar se asoma un momento, como un letrero del camino.
        link.toggleAttribute("data-letrero", here && !first);
      }
      signTimer = window.setTimeout(() => {
        for (const link of links) link.removeAttribute("data-letrero");
      }, 2200);
    };

    const update = () => {
      frame = 0;
      const line = window.scrollY + window.innerHeight * 0.5;
      let metres = SUMMIT;
      let here = stretches[0]?.id ?? "";

      for (const stretch of stretches) {
        if (line < stretch.top) break;
        const progress = Math.min(1, (line - stretch.top) / stretch.height);
        metres = stretch.from + (stretch.to - stretch.from) * progress;
        here = stretch.id;
      }

      const bottom = document.documentElement.scrollHeight - 4;
      if (window.innerHeight + window.scrollY >= bottom) metres = LOWLANDS;
      if (window.scrollY < 8) metres = SUMMIT;

      if (here !== current) arrive(here);
      needle.aim(metres);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const remeasure = new ResizeObserver(() => {
      measure();
      schedule();
    });

    measure();
    // Solo al abrir el sitio parado en la cumbre: el tablero se enciende.
    const opening = !("visto" in document.documentElement.dataset);
    if (opening && window.scrollY < 8) {
      needle.sweep();
      arrive(stretches[0]?.id ?? "");
    } else {
      update();
    }
    remeasure.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      needle.stop();
      window.clearTimeout(signTimer);
      window.cancelAnimationFrame(frame);
      remeasure.disconnect();
      window.removeEventListener("scroll", schedule);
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
      <span className="altimetro-marca" aria-hidden="true" />
    </nav>
  );
}
