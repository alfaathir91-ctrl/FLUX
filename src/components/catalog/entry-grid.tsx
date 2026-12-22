import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import type { Entry } from "@/data/types";
import { type CatalogName, entryLink } from "@/lib/catalog";
import { EntryFacts } from "./entry-facts";
import { EntryVisual } from "./entry-visual";

type Props = { catalog: CatalogName; entries: readonly Entry[] };

/**
 * Lays out any number of products or experiments. With an odd number the first
 * entry takes the full width, so the grid never ends in a gap.
 */
export function EntryGrid({ catalog, entries }: Props) {
  const lead = entries.length % 2 === 1;
  return (
    <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
      {entries.map((entry, i) => (
        <EntryCard key={entry.slug} catalog={catalog} entry={entry} wide={lead && i === 0} />
      ))}
    </ul>
  );
}

function EntryCard({ catalog, entry, wide }: { catalog: CatalogName; entry: Entry; wide: boolean }) {
  const link = entryLink(catalog, entry);
  // The link stretches over the whole card, while only the name is read out.
  const linkClass = "after:absolute after:inset-0";
  const title = (
    <h3 className={wide ? "text-title" : "text-heading"}>
      {!link ? (
        entry.name
      ) : link.external ? (
        <a href={link.href} className={linkClass}>
          {entry.name}
        </a>
      ) : (
        <Link href={link.href} className={linkClass}>
          {entry.name}
        </Link>
      )}
    </h3>
  );
  const about = (
    <div>
      <p className="mb-5 max-w-[34rem] text-lead text-silver">{entry.summary}</p>
      <EntryFacts entry={entry} />
      {entry.url && (
        // Sits above the stretched link, so the button opens the live product itself.
        <div className="relative z-10 mt-7 w-fit">
          <ButtonLink href={entry.url}>{`Open ${entry.name}`}</ButtonLink>
        </div>
      )}
    </div>
  );
  return (
    <li className={wide ? "md:col-span-2" : ""}>
      <Reveal>
        {entry.image ? (
          <article
            className={`group relative grid gap-6 ${wide ? "md:grid-cols-[1.55fr_1fr] md:items-end md:gap-10" : ""}`}
          >
            <div className="orbit-border blade-[3.5rem] aspect-[16/10] overflow-hidden bg-raised before:z-10">
              <EntryVisual
                image={entry.image}
                sizes={wide ? "(min-width: 48rem) 60vw, 100vw" : "(min-width: 48rem) 50vw, 100vw"}
              />
            </div>
            <div className="grid gap-3">
              {title}
              {about}
            </div>
          </article>
        ) : (
          <article
            className={`orbit-border blade-[3.5rem] grid gap-6 bg-raised/70 p-8 md:p-14 ${wide ? "md:grid-cols-2 md:gap-16" : ""}`}
          >
            {title}
            {about}
          </article>
        )}
      </Reveal>
    </li>
  );
}
