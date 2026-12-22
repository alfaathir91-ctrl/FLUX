import Image from "next/image";
import type { EntryImage } from "@/data/types";

/** The picture of an entry. Entries without one are shown as text only. */
export function EntryVisual({ image, sizes, priority }: { image: EntryImage; sizes: string; priority?: boolean }) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      preload={priority}
      className="object-cover object-top transition-transform duration-700 ease-flow group-hover:scale-[1.025]"
    />
  );
}
