import { Mark } from "@/components/brand/logo";

/** A line of large outlined type that passes by without end. Decorative. */
export function Marquee({ children }: { children: string }) {
  return (
    <div className="overflow-hidden border-y border-line py-8 md:py-12" aria-hidden="true">
      <div className="marquee flex w-max">
        {Array.from({ length: 4 }, (_, i) => (
          <span
            key={i}
            className="flex items-center gap-10 pr-10 text-title font-medium whitespace-nowrap text-transparent [-webkit-text-stroke:1px_var(--color-gray)] md:gap-16 md:pr-16"
          >
            {children}
            <Mark className="h-10 w-auto md:h-14" />
          </span>
        ))}
      </div>
    </div>
  );
}
