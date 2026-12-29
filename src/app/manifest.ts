import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nadevrix — Rodrigo Ricaldez Martinez",
    short_name: "Nadevrix",
    description: "Rodrigo Ricaldez Martinez, Full Stack Web3 Developer: services, products and verifiable results.",
    start_url: "/es",
    display: "standalone",
    background_color: "#0b0b0d",
    theme_color: "#0b0b0d",
    icons: [
      {
        src: "/nadevrix-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
