import Image from "next/image";
import type { Entry } from "@/data/types";
import { evolve, pointsToPath } from "@/lib/mark";

/** Shows the entry's image, or a brand drawing that is unique to its slug. */
export function EntryVisual({ entry, sizes, priority }: { entry: Entry; sizes: string; priority?: boolean }) {
  if (entry.image) {
    return (
      <Image
        src={entry.image.src}
        alt={entry.image.alt}
        fill
        sizes={sizes}
        preload={priority}
        className="object-cover object-top transition-transform duration-700 ease-flow group-hover:scale-[1.025]"
      />
    );
  }
  const seed = [...entry.slug].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 997, 7);
  return (
    <svg
      viewBox="-260 -180 520 360"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full transition-transform duration-700 ease-flow group-hover:scale-105"
      aria-hidden="true"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <g
          key={i}
          fill="none"
          stroke={i > 8 ? "var(--color-chrome)" : "var(--color-gray)"}
          opacity={0.25 + i * 0.06}
          transform={`rotate(${(seed % 40) - 20 + i}) scale(${1.5 - i * 0.08})`}
        >
          {evolve((i / 12) * (0.5 + (seed % 5) * 0.1), seed + i * 0.25).map((points, b) => (
            <path key={b} d={pointsToPath(points)} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      ))}
    </svg>
  );
}
