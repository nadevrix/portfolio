"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/data/projects";
import { formatMetres, letterWidth, SUMMIT } from "@/lib/altitude";
import { createNeedle } from "@/lib/needle";

/** Escribe una altura en la cabecera. La letra se ensancha al bajar. */
export function paintAltitude(
  readout: HTMLElement,
  metres: number,
  locale: Locale,
) {
  const text = `${formatMetres(metres, locale)} m`;
  if (readout.textContent === text) return;
  readout.textContent = text;
  readout.style.setProperty("--ancho", letterWidth(metres));
}

/**
 * Altura de la cabecera. Al pasar a una página interior cuenta los metros que
 * hay entre una y otra; en la portada la mueve el altímetro.
 */
export function Altitude({
  metres,
  locale,
}: {
  metres: number;
  locale: Locale;
}) {
  const readout = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = readout.current;
    if (!node || metres === SUMMIT) return;
    const needle = createNeedle((shown) => paintAltitude(node, shown, locale));
    needle.travel(metres);
    return needle.stop;
  }, [locale, metres]);

  return (
    <span
      className="cabecera-altura"
      data-altitude
      ref={readout}
      style={{ "--ancho": letterWidth(metres) } as React.CSSProperties}
    >
      {formatMetres(metres, locale)} m
    </span>
  );
}
