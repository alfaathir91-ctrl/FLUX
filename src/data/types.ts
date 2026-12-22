export type EntryImage = {
  /** Path inside /public, for example "/products/name.png". */
  src: string;
  /** What the image shows, for people who can't see it. */
  alt: string;
};

/** The fields that products and experiments share. Only the first three are required. */
export type Entry<Status extends string = string> = {
  /** Lowercase letters, numbers and hyphens. Used in the page address. */
  slug: string;
  name: string;
  /** One or two sentences, shown on the card. */
  summary: string;
  category?: string;
  status?: Status;
  image?: EntryImage;
  /** Where the live product or prototype can be opened. */
  url?: string;
  /** Paragraphs for a detail page. The page exists only when this is filled in. */
  details?: string[];
};

export type ProductStatus = "In development" | "Early access" | "Beta" | "Live" | "Retired";
export type ExperimentStatus = "Exploring" | "Prototype" | "Paused" | "Became a product";

export type Product = Entry<ProductStatus>;
export type Experiment = Entry<ExperimentStatus>;
