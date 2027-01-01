import type { MetadataRoute } from "next";
import { navigation } from "@/data/navigation";
import { projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...navigation.map(({ href }) => href), ...projects.map(({ slug }) => `/projects/${slug}/`)];
  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
