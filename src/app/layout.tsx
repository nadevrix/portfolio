import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rodrigo Ricaldez Martinez — Full-stack Web3",
    template: "%s — Nadevrix",
  },
  description:
    "Portfolio of Rodrigo Ricaldez Martinez, a full-stack Web3 developer building smart contracts, backend systems, data infrastructure, and product interfaces.",
  keywords: [
    "Rodrigo Ricaldez Martinez",
    "nadevrix",
    "Full-stack Web3 developer",
    "Stellar",
    "Soroban",
    "smart contracts",
  ],
  authors: [{ name: "Rodrigo Ricaldez Martinez" }],
  creator: "Rodrigo Ricaldez Martinez",
  publisher: "Rodrigo Ricaldez Martinez",
  applicationName: "Nadevrix Portfolio",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className="h-full antialiased"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'document.documentElement.lang=location.pathname.startsWith("/en")?"en":"es"',
          }}
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
