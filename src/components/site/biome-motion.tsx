"use client";

import { useEffect } from "react";

/**
 * Movimiento de la portada. No dibuja nada.
 *
 * El contenido nace visible: aquí solo se esconde lo que todavía está más abajo
 * de la pantalla, para que entre al llegar. Sin JavaScript, o con "menos
 * movimiento", la página se lee entera y quieta.
 */
function watchArrivals() {
  if (!("IntersectionObserver" in window)) return () => {};
  const waiting = Array.from(
    document.querySelectorAll<HTMLElement>("[data-llega]"),
  ).filter(
    (node) => node.getBoundingClientRect().top > window.innerHeight * 0.9,
  );
  for (const node of waiting) node.dataset.llega = "espera";

  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        observer.unobserve(target);
        target.style.setProperty("--orden", String(Math.min(order, 4)));
        target.dataset.llega = "ya";
        order += 1;
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  for (const node of waiting) observer.observe(node);

  // Red de seguridad: si algún navegador no avisa, lo que ya está a la vista o
  // quedó arriba se muestra igual. Nada puede quedarse invisible.
  const rescue = () => {
    for (const node of waiting) {
      if (node.dataset.llega !== "espera") continue;
      if (node.getBoundingClientRect().top < window.innerHeight) {
        observer.unobserve(node);
        node.dataset.llega = "ya";
      }
    }
  };
  window.addEventListener("scroll", rescue, { passive: true });
  const timer = window.setInterval(rescue, 1500);

  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", rescue);
    window.clearInterval(timer);
    for (const node of waiting) node.dataset.llega = "ya";
  };
}

/** En la portada, las capas se separan unos píxeles en contra del puntero. */
function followPointer() {
  const cover = document.querySelector<HTMLElement>(".b-portada");
  const precise = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!cover || !precise.matches) return () => {};

  let frame = 0;
  let x = 0;
  let y = 0;
  const paint = () => {
    frame = 0;
    cover.style.setProperty("--px", x.toFixed(3));
    cover.style.setProperty("--py", y.toFixed(3));
  };
  const schedule = (nextX: number, nextY: number) => {
    x = nextX;
    y = nextY;
    if (!frame) frame = window.requestAnimationFrame(paint);
  };
  const move = (event: PointerEvent) => {
    const box = cover.getBoundingClientRect();
    schedule(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      ((event.clientY - box.top) / box.height) * 2 - 1,
    );
  };
  const leave = () => schedule(0, 0);

  cover.addEventListener("pointermove", move);
  cover.addEventListener("pointerleave", leave);
  return () => {
    window.cancelAnimationFrame(frame);
    cover.removeEventListener("pointermove", move);
    cover.removeEventListener("pointerleave", leave);
  };
}

/** Mientras alguien escribe en el formulario, el oso baja a mirar. */
function watchWriting() {
  const letter = document.querySelector<HTMLElement>(".b-carta");
  if (!letter) return () => {};
  const on = () => {
    letter.dataset.escribe = "si";
  };
  const off = () => {
    delete letter.dataset.escribe;
  };
  letter.addEventListener("focusin", on);
  letter.addEventListener("focusout", off);
  return () => {
    letter.removeEventListener("focusin", on);
    letter.removeEventListener("focusout", off);
  };
}

export function BiomeMotion() {
  useEffect(() => {
    const stops = [watchWriting()];
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stops.push(watchArrivals(), followPointer());
    }
    return () => {
      for (const stop of stops) stop();
    };
  }, []);

  return null;
}
