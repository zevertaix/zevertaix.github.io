import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Path to a file in /public that respects the GitHub Pages base path. next/link adds it by itself. */
export const asset = (path: string) => `${basePath}${path}`;

/** Absolute URL, for canonical links, the sitemap and social previews. */
export const absoluteUrl = (path: string) => `${siteUrl}${path}`;

/** Metadata for one page. `path` needs its trailing slash, e.g. "/about/". */
export function pageMetadata(options: { title?: string; description: string; path: string }): Metadata {
  const { title, description, path } = options;
  const fullTitle = title ? `${title} | ${profile.name}` : `${profile.name} | ${profile.role}`;
  const image = { url: absoluteUrl("/og.png"), width: 1200, height: 630, alt: `${profile.name}, ${profile.role}` };

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      siteName: profile.name,
      locale: "en_US",
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}
