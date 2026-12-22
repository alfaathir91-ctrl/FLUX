import { defineCatalog } from "@/lib/catalog";
import type { Product } from "./types";

/**
 * Every FLUX product. Add an object to this list and it appears on the
 * homepage, the products page and the sitemap. Cards follow the list order.
 * The available fields are described in ./types.ts and in the README.
 */
export const products = defineCatalog<Product>("products", [
  {
    slug: "terrastium",
    name: "Terrastium",
    summary: "An AI clip studio that turns one long video into short vertical clips, ready to post.",
    category: "Video",
    status: "Early access",
    image: {
      src: "/products/terrastium.webp",
      alt: "The Terrastium homepage, with the headline “One long video. A feed full of clips.”",
    },
    url: "https://terrastium.alfaathir91.workers.dev",
    details: [
      "Long recordings such as podcasts, webinars, interviews and livestreams often hold a few moments worth sharing. Terrastium finds them, so you don’t have to search through the footage yourself.",
      "Add a video and the AI looks for strong openings and clean endings, so each clip makes sense on its own. Choose the clip length, aspect ratio and caption style, and the framing follows whoever is speaking.",
      "Clips are rendered in your browser. The video stays on your device, and only its audio is sent for transcription.",
      "Terrastium is free during early access, with a daily allowance of tokens and no credit card needed.",
    ],
  },
]);
