import { defineCatalog } from "@/lib/catalog";
import type { Experiment } from "./types";

/**
 * Every FLUX experiment. Works the same way as ./products.ts.
 */
export const experiments = defineCatalog<Experiment>("experiments", []);
