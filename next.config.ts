import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";

// `next dev` runs outside Workers: this lends it the local D1 of wrangler.jsonc.
if (process.env.NODE_ENV === "development") {
  void initOpenNextCloudflareForDev();
}

const nextConfig: NextConfig = {
  // No image-resizing service is attached on Cloudflare, so images are served
  // as the static files they already are (sized and compressed at build time).
  images: { unoptimized: true },
  experimental: {
    useTypeScriptCli: false,
  },
  outputFileTracingIncludes: {
    "/api/arcade/runs": ["./src/arcade/engine/arcade_wasm.wasm"],
  },
  async redirects() {
    return [
      // La imagen para compartir era una ruta propia; ahora hay una por página.
      {
        source: "/opengraph-image",
        destination: "/og/portada-es.jpg",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      { source: "/charla", destination: "/charla/index.html" },
      { source: "/charla/", destination: "/charla/index.html" },
      { source: "/charla/una", destination: "/charla/una.html" },
      { source: "/charla/una/", destination: "/charla/una.html" },
    ];
  },
  async headers() {
    const privateHeaders = [
      { key: "Cache-Control", value: "private, no-store, max-age=0" },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
    ];

    return [
      { source: "/:locale/admin", headers: privateHeaders },
      { source: "/api/auth/:path*", headers: privateHeaders },
    ];
  },
};

export default nextConfig;
