// nadevrix.pages.dev is the public address of the portfolio.
//
// The site itself is the Worker "nadevrix-site" (Next.js built with OpenNext).
// This entry forwards requests to it over a service binding, so visitors always
// stay on pages.dev. Images, fonts and scripts never get here: `_routes.json`
// lets Pages serve them directly as static files.
const PUBLIC_HOST = "nadevrix.pages.dev";

// Proves to Google Search Console that the site is ours. Answered here because
// static hosting would redirect it to an address without ".html". Keep it: if it
// goes away, the site loses its verification.
const GOOGLE_FILE = "google4b62fe43ca844735.html";

// Only paths the site can answer go through. Scanners asking for /.env,
// /wp-admin and the like get a plain 404 without waking the Next.js server.
const KNOWN_PATH = new RegExp(
  "^/(?:" +
    "$|" +
    "(?:es|en)(?:/|$)|" +
    "api/|_next/|charla(?:/|$)|" +
    "bio/|cv/|productos/|pruebas/|og/|creditos/|projects/|" +
    "opengraph-image$|manifest\\.webmanifest$|robots\\.txt$|sitemap\\.xml$|" +
    "[\\w-]+\\.(?:svg|png|webp|jpg|ico)$" +
    ")",
);

export default {
  fetch(request, env) {
    const url = new URL(request.url);

    // Any other domain attached to this project (the old nadevrix.dpdns.org)
    // sends people to the public address. Preview deployments are left alone.
    if (url.hostname !== PUBLIC_HOST && !url.hostname.endsWith(`.${PUBLIC_HOST}`)) {
      // The Compute Arcade site still calls the API on the old domain, and a
      // browser will not follow a redirect on a cross-origin API call.
      if (url.pathname.startsWith("/api/arcade/")) {
        return env.SITE.fetch(request);
      }
      url.hostname = PUBLIC_HOST;
      url.protocol = "https:";
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === `/${GOOGLE_FILE}`) {
      return new Response(`google-site-verification: ${GOOGLE_FILE}`, {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

    // The home address picks the language: Spanish for browsers that prefer it,
    // English for everyone else.
    if (url.pathname === "/") {
      const first = (request.headers.get("accept-language") || "").trim().toLowerCase();
      url.pathname = first.startsWith("es") ? "/es" : "/en";
      return new Response(null, {
        status: 302,
        headers: { location: url.toString(), vary: "accept-language", "cache-control": "no-store" },
      });
    }

    if (!KNOWN_PATH.test(url.pathname)) {
      return new Response("Not found", {
        status: 404,
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "cache-control": "public, max-age=3600",
          "x-robots-tag": "noindex",
        },
      });
    }

    // A form posted without JavaScript makes the Next.js server spin until the
    // CPU limit. Server actions sent by the page itself carry `next-action`;
    // anything else posted to a page is sent back to it with a plain GET.
    if (
      request.method === "POST" &&
      !url.pathname.startsWith("/api/") &&
      !request.headers.has("next-action")
    ) {
      return Response.redirect(url.toString(), 303);
    }

    return env.SITE.fetch(request);
  },
};
