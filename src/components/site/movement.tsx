"use client";

import { useEffect } from "react";

/**
 * Lo que está más abajo de la pantalla espera y entra con el gesto de su tramo
 * (`data-gesto`, en movimiento.css).
 *
 * El contenido nace visible: solo se esconde desde aquí, y solo lo que todavía
 * no se ve. Sin JavaScript, o si algo falla antes, la página se lee entera.
 */
function watchArrivals() {
  const waiting = Array.from(
    document.querySelectorAll<HTMLElement>("[data-gesto]"),
  ).filter(
    (node) => node.getBoundingClientRect().top > window.innerHeight * 0.92,
  );
  for (const node of waiting) node.dataset.estado = "espera";

  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const { isIntersecting, boundingClientRect, target } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        observer.unobserve(target);
        target.style.setProperty("--orden", String(Math.min(order, 5)));
        target.dataset.estado = "llega";
        if (boundingClientRect.bottom > 0) order += 1;
      }
    },
    // Hacia arriba no hay límite: lo que se pasó de largo también aparece.
    { rootMargin: "100000px 0px -8% 0px" },
  );
  for (const node of waiting) observer.observe(node);

  const showAll = () => {
    observer.disconnect();
    for (const node of waiting) delete node.dataset.estado;
  };
  window.addEventListener("beforeprint", showAll);
  return () => {
    window.removeEventListener("beforeprint", showAll);
    showAll();
  };
}

/** Pone en marcha el movimiento de una página. No dibuja nada. */
export function Movement() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stops = [watchArrivals()];
    return () => {
      for (const stop of stops) stop();
    };
  }, []);

  return null;
}
