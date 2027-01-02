"use client";

import { useEffect, useRef, useState } from "react";
import { allowsClips } from "@/lib/clips";

/**
 * Cuadro del mural. Muestra el cartel y, mientras el puntero o el foco están
 * encima, corre el recorte mudo del producto. En pantallas táctiles queda el
 * cartel: ahí el recorte corre en la página del producto.
 */
export function PreviewCard({
  id,
  className,
  clip,
  poster,
  animal,
  children,
}: {
  id: string;
  className: string;
  clip: string;
  poster: React.ReactNode;
  animal: React.ReactNode;
  children: React.ReactNode;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);
  const [source, setSource] = useState<string>();
  const [running, setRunning] = useState(false);

  // Se baja entero y una sola vez: Cloudflare Pages no responde pedidos
  // parciales y Safari los exige (ver video-stage.tsx).
  useEffect(() => {
    if (!active || source) return;
    const cancel = new AbortController();
    fetch(clip, { signal: cancel.signal })
      .then((response) => (response.ok ? response.blob() : undefined))
      .then((file) => {
        if (file && !cancel.signal.aborted) setSource(URL.createObjectURL(file));
      })
      // Si el recorte no llega, el cartel sigue ahí.
      .catch(() => undefined);
    return () => cancel.abort();
  }, [active, clip, source]);

  useEffect(() => {
    if (!source) return;
    return () => URL.revokeObjectURL(source);
  }, [source]);

  useEffect(() => {
    const node = video.current;
    if (!node || !active) return;
    node.play().catch(() => undefined);
    return () => node.pause();
  }, [active, source]);

  const start = () => {
    if (allowsClips()) setActive(true);
  };
  const stop = () => {
    setActive(false);
    setRunning(false);
  };

  return (
    <article
      className={className}
      id={id}
      data-llega
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") start();
      }}
      onPointerLeave={stop}
      onFocus={start}
      onBlur={stop}
    >
      <div className="b-tablero">
        <div className="pantalla">
          {poster}
          {source ? (
            <video
              ref={video}
              className="pantalla-recorte"
              src={source}
              data-corre={(active && running) || undefined}
              onPlaying={() => setRunning(true)}
              muted
              loop
              playsInline
              disablePictureInPicture
              aria-hidden="true"
              tabIndex={-1}
            />
          ) : null}
        </div>
        {animal}
      </div>
      {children}
    </article>
  );
}
