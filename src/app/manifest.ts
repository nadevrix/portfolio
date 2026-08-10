import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nadevrix — Rodrigo Ricaldez Martínez",
    short_name: "Nadevrix",
    description: "Full-stack Web3 portfolio and public project case studies.",
    start_url: "/es",
    display: "standalone",
    background_color: "#0b0d10",
    theme_color: "#ff3b30",
    icons: [
      {
        src: "/nadevrix-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
