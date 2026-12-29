"use client";

import { useEffect, useRef, useState } from "react";

type VideoStageProps = {
  id: string;
  title: string;
  duration: string;
  playLabel: string;
  pauseLabel: string;
  resumeLabel: string;
  /** Recorte mudo del mismo video, que corre solo mientras se ve. */
  clip: string;
  poster: React.ReactNode;
};

const YOUTUBE = "https://www.youtube-nocookie.com";

/** Con menos movimiento, ahorro de datos o red lenta queda el cartel. */
function allowsClips() {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !connection?.saveData &&
    !connection?.effectiveType?.includes("2g")
  );
}

/**
 * Muestra el cartel. Al entrar en pantalla corre un recorte mudo del producto y
 * al salir se pausa; YouTube recién se carga cuando alguien pide el video. Sin
 * JavaScript sigue siendo un enlace que abre el video.
 */
export function VideoStage({
  id,
  title,
  duration,
  playLabel,
  pauseLabel,
  resumeLabel,
  clip,
  poster,
}: VideoStageProps) {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const player = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(false);
  const [source, setSource] = useState<string>();
  const [running, setRunning] = useState(false);
  const [held, setHeld] = useState(false);

  // Baja el recorte cuando la pantalla está cerca. Va entero y no por partes
  // porque Cloudflare Pages no responde pedidos parciales y Safari los exige.
  useEffect(() => {
    const node = stage.current;
    if (!node || playing || !allowsClips()) return;

    const cancel = new AbortController();
    let url: string | undefined;
    const load = async () => {
      const response = await fetch(clip, { signal: cancel.signal });
      if (!response.ok) return;
      const file = await response.blob();
      if (cancel.signal.aborted) return;
      url = URL.createObjectURL(file);
      setSource(url);
    };
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        near.disconnect();
        // Si el recorte no llega, el cartel sigue ahí.
        load().catch(() => undefined);
      },
      { rootMargin: "40% 0px" },
    );
    near.observe(node);
    return () => {
      cancel.abort();
      near.disconnect();
      if (url) URL.revokeObjectURL(url);
    };
  }, [clip, playing]);

  useEffect(() => {
    const node = video.current;
    if (!node || !source || held) return;

    const visible = new IntersectionObserver(
      (entries) => {
        const latest = entries[entries.length - 1];
        // Un navegador puede negar el arranque: queda el cartel.
        if (latest.intersectionRatio >= 0.5) node.play().catch(() => undefined);
        else node.pause();
      },
      { threshold: [0, 0.5] },
    );
    visible.observe(node);
    return () => {
      visible.disconnect();
      node.pause();
    };
  }, [source, held]);

  // El video con sonido también se pausa cuando ya nadie lo ve.
  useEffect(() => {
    const node = player.current;
    if (!playing || !node) return;

    node.focus({ preventScroll: true });
    const visible = new IntersectionObserver((entries) => {
      if (entries[entries.length - 1].isIntersecting) return;
      node.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
        YOUTUBE,
      );
    });
    visible.observe(node);
    return () => visible.disconnect();
  }, [playing]);

  if (playing) {
    return (
      <div className="pantalla">
        <iframe
          ref={player}
          src={`${YOUTUBE}/embed/${id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <div className="pantalla" ref={stage}>
      <a
        className="pantalla-enlace"
        href={`https://youtu.be/${id}`}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey) return;
          event.preventDefault();
          setPlaying(true);
        }}
      >
        {poster}
        {source ? (
          <video
            ref={video}
            className="pantalla-recorte"
            src={source}
            data-corre={running || undefined}
            onPlaying={() => setRunning(true)}
            muted
            loop
            playsInline
            disablePictureInPicture
            aria-hidden="true"
            tabIndex={-1}
          />
        ) : null}
        <span className="pantalla-boton">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 4.5v15l12.5-7.5z" fill="currentColor" />
          </svg>
          <span>{playLabel}</span>
          <span className="pantalla-tiempo">{duration}</span>
        </span>
      </a>
      {running ? (
        <button
          className="pantalla-pausa"
          type="button"
          onClick={() => setHeld((value) => !value)}
        >
          {held ? resumeLabel : pauseLabel}
          <span className="solo-lector">: {title}</span>
        </button>
      ) : null}
    </div>
  );
}
