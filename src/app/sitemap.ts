import type { MetadataRoute } from "next";
import { experiments } from "@/data/experiments";
import { products } from "@/data/products";
import { navigation, site } from "@/data/site";
import { hasDetailPage } from "@/lib/catalog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...navigation.map(({ href }) => (href === "/" ? "" : href)),
    ...products.filter(hasDetailPage).map(({ slug }) => `/products/${slug}`),
    ...experiments.filter(hasDetailPage).map(({ slug }) => `/experiments/${slug}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
