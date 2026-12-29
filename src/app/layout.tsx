import type { Metadata, Viewport } from "next";
import { Anybody, Instrument_Sans } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const poster = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--fuente-cartel",
});

const text = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--fuente-texto",
});

export const viewport: Viewport = {
  themeColor: "#0b0b0d",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rodrigo Ricaldez Martinez — Full Stack Web3 Developer",
    template: "%s — Nadevrix",
  },
  description:
    "Portfolio of Rodrigo Ricaldez Martinez, a Full Stack Web3 Developer building smart contracts, backend systems, data infrastructure, and product interfaces.",
  keywords: [
    "Rodrigo Ricaldez Martinez",
    "nadevrix",
    "Full Stack Web3 Developer",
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
      className={`${poster.variable} ${text.variable} antialiased`}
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
      <body>{children}</body>
    </html>
  );
}
