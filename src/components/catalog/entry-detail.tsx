import { ButtonLink } from "@/components/ui/button";
import { Headline } from "@/components/ui/headline";
import { TextLink } from "@/components/ui/text-link";
import type { Entry } from "@/data/types";
import type { CatalogName } from "@/lib/catalog";
import { EntryFacts } from "./entry-facts";
import { EntryVisual } from "./entry-visual";

/** The detail page shared by products and experiments. */
export function EntryDetail({ catalog, entry }: { catalog: CatalogName; entry: Entry }) {
  return (
    <article className="shell pt-16 pb-28 md:pt-28">
      <header className="grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-end md:gap-16">
        <Headline as="h1" className="text-display">
          {entry.name}
        </Headline>
        <div className="arrive [animation-delay:90ms]">
          <p className="mb-5 text-lead text-silver">{entry.summary}</p>
          <EntryFacts entry={entry} />
        </div>
      </header>
      {entry.image && (
        <div className="orbit-border group blade-[5rem] mt-14 aspect-[16/9] overflow-hidden bg-raised before:z-10">
          <EntryVisual image={entry.image} sizes="100vw" priority />
        </div>
      )}
      <div className="mt-16 max-w-[42rem] space-y-6 text-lead">
        {entry.details?.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
        {entry.url && <ButtonLink href={entry.url}>{`Open ${entry.name}`}</ButtonLink>}
        <TextLink href={`/${catalog}`}>{`All ${catalog}`}</TextLink>
      </div>
    </article>
  );
}
