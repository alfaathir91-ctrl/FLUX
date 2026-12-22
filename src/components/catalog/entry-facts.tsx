import type { Entry } from "@/data/types";

/** Category and status. Renders nothing when an entry has neither. */
export function EntryFacts({ entry }: { entry: Entry }) {
  if (!entry.category && !entry.status) return null;
  return (
    <dl className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.9375rem] text-silver">
      {entry.status && (
        <div className="flex items-center gap-2">
          <dt className="sr-only">Status</dt>
          <span className="h-2 w-3.5 rounded-[0.5rem_1px] bg-chrome" aria-hidden="true" />
          <dd>{entry.status}</dd>
        </div>
      )}
      {entry.category && (
        <div>
          <dt className="sr-only">Category</dt>
          <dd>{entry.category}</dd>
        </div>
      )}
    </dl>
  );
}
