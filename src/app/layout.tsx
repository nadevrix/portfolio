import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rodrigo Ricaldez Martínez — Full-stack Web3",
  description:
    "Portfolio of Rodrigo Ricaldez Martínez, a full-stack Web3 developer building smart contracts, backend systems, data infrastructure, and product interfaces.",
  keywords: [
    "Rodrigo Ricaldez Martínez",
    "nadevrix",
    "Full-stack Web3 developer",
    "Stellar",
    "Soroban",
    "smart contracts",
  ],
  authors: [{ name: "Rodrigo Ricaldez Martínez" }],
  openGraph: {
    title: "Rodrigo Ricaldez Martínez — Full-stack Web3 Developer",
    description:
      "Smart contracts, backend systems, data infrastructure, and product interfaces.",
    type: "website",
    locale: "en_US",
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
