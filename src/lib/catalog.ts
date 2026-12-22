import type { Entry } from "@/data/types";

export type CatalogName = "products" | "experiments";

/** Checks entries when the site builds, so a typo fails the build and not the page. */
export function defineCatalog<T extends Entry>(name: CatalogName, entries: T[]): readonly T[] {
  const seen = new Set<string>();
  for (const { slug } of entries) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
      throw new Error(`${name}: slug "${slug}" may only use lowercase letters, numbers and hyphens.`);
    }
    if (seen.has(slug)) throw new Error(`${name}: slug "${slug}" is used twice.`);
    seen.add(slug);
  }
  return entries;
}

export const hasDetailPage = (entry: Entry) => Boolean(entry.details?.length);

/** A card opens the detail page if there is one, then the live address, then nothing. */
export function entryLink(catalog: CatalogName, entry: Entry) {
  if (hasDetailPage(entry)) return { href: `/${catalog}/${entry.slug}`, external: false };
  if (entry.url) return { href: entry.url, external: true };
  return null;
}

/**
 * The detail pages to build. A static export refuses an empty list, so while
 * there are none it gets one placeholder, which renders the not-found page.
 */
export function detailParams(entries: readonly Entry[]) {
  const params = entries.filter(hasDetailPage).map(({ slug }) => ({ slug }));
  return params.length > 0 ? params : [{ slug: "_" }];
}
