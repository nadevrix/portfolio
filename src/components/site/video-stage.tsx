"use client";

import { useState } from "react";

type VideoStageProps = {
  id: string;
  title: string;
  duration: string;
  playLabel: string;
  poster: React.ReactNode;
};

/**
 * Muestra el cartel y recién carga YouTube cuando alguien lo pide. Sin
 * JavaScript sigue siendo un enlace que abre el video.
 */
export function VideoStage({
  id,
  title,
  duration,
  playLabel,
  poster,
}: VideoStageProps) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="pantalla">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <a
      className="pantalla"
      href={`https://youtu.be/${id}`}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        setPlaying(true);
      }}
    >
      {poster}
      <span className="pantalla-boton">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 4.5v15l12.5-7.5z" fill="currentColor" />
        </svg>
        <span>{playLabel}</span>
        <span className="pantalla-tiempo">{duration}</span>
      </span>
    </a>
  );
}
