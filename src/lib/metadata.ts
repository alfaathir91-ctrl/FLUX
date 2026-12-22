import type { Metadata } from "next";
import { site } from "@/data/site";

const image = { url: "/opengraph-image.png", width: 1200, height: 630, alt: `${site.name}. ${site.tagline}` };

/** Title, description, canonical link and social preview for one page. */
export function pageMetadata(path: string, title: string | null, description: string): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, title: fullTitle, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
