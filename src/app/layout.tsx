import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MotionProvider } from "@/components/reveal";
import { profile } from "@/data/profile";
import { pageMetadata, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({ description: profile.tagline, path: "/" }),
  authors: [{ name: profile.name }],
  creator: profile.name,
};

export const viewport: Viewport = { themeColor: "#080A09", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={GeistSans.variable}>
      <head>
        <noscript>
          <style>{"[data-timeline-panel]{height:auto!important;opacity:1!important}#mobile-menu{display:block!important}@media(min-width:64rem){#mobile-menu{display:none!important}}"}</style>
        </noscript>
      </head>
      <body id="top" className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-50 rounded-full bg-accent px-5 py-3 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
