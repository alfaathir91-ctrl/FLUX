import { defineCatalog } from "@/lib/catalog";
import type { Product } from "./types";

/**
 * Every FLUX product. Add an object to this list and it appears on the
 * homepage, the products page and the sitemap. Cards follow the list order.
 * The available fields are described in ./types.ts and in the README.
 */
export const products = defineCatalog<Product>("products", []);
