import { EmptyExperiments } from "@/components/catalog/empty-experiments";
import { EntryGrid } from "@/components/catalog/entry-grid";
import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button";
import { experiments } from "@/data/experiments";
import { pageMetadata } from "@/lib/metadata";

const intro = "Where FLUX tries things out: prototypes, new technology and ideas at their earliest stage.";

export const metadata = pageMetadata("/experiments", "Experiments", intro);

export default function ExperimentsPage() {
  return (
    <>
      <PageHeader title="Experiments" intro={intro} />
      <section aria-label="All experiments">
        {experiments.length > 0 ? (
          <div className="shell pb-28 md:pb-40">
            <h2 className="sr-only">All experiments</h2>
            <EntryGrid catalog="experiments" entries={experiments} />
          </div>
        ) : (
          <EmptyExperiments>
            <ButtonLink href="/contact" variant="secondary">
              Contact FLUX
            </ButtonLink>
          </EmptyExperiments>
        )}
      </section>
    </>
  );
}
