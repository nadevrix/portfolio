"use client";

import { useEffect } from "react";
import { metresOf } from "@/lib/altitude";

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

/** En la cumbre, el cielo, el nombre y la arista se separan con el puntero. */
function followPointer() {
  const summit = document.querySelector<HTMLElement>(".cumbre");
  const precise = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!summit || !precise.matches) return () => {};

  let frame = 0;
  let aim = 0;
  const paint = () => {
    frame = 0;
    summit.style.setProperty("--puntero", aim.toFixed(3));
  };
  const schedule = (value: number) => {
    aim = value;
    if (!frame) frame = window.requestAnimationFrame(paint);
  };
  const move = (event: PointerEvent) =>
    schedule((event.clientX / window.innerWidth) * 2 - 1);
  const leave = () => schedule(0);

  summit.addEventListener("pointermove", move);
  summit.addEventListener("pointerleave", leave);
  return () => {
    window.cancelAnimationFrame(frame);
    summit.removeEventListener("pointermove", move);
    summit.removeEventListener("pointerleave", leave);
  };
}

/**
 * Cada página está a una altura. Antes de cambiar se anota si la nueva queda
 * más arriba o más abajo, y la transición va en esa dirección.
 */
function markDirection() {
  const { dataset } = document.documentElement;

  const click = (event: MouseEvent) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }
    const link = event.target instanceof Element && event.target.closest("a");
    if (
      !link ||
      link.target ||
      link.origin !== window.location.origin ||
      link.pathname === window.location.pathname
    ) {
      return;
    }
    const drop =
      metresOf(window.location.pathname) - metresOf(link.pathname);
    dataset.rumbo = drop > 0 ? "baja" : drop < 0 ? "sube" : "igual";
    dataset.visto = "";
  };
  const back = () => {
    dataset.visto = "";
  };

  document.addEventListener("click", click, true);
  window.addEventListener("popstate", back);
  return () => {
    document.removeEventListener("click", click, true);
    window.removeEventListener("popstate", back);
  };
}

/** Pone en marcha el movimiento de una página. No dibuja nada. */
export function Movement() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stops = [watchArrivals(), followPointer(), markDirection()];
    return () => {
      for (const stop of stops) stop();
    };
  }, []);

  return null;
}
