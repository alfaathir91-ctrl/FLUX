import type { ReactNode } from "react";
import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { FluxField } from "@/components/visuals/flux-field";

/** What the experiments section shows until the first experiment is added. */
export function EmptyExperiments({ children }: { children?: ReactNode }) {
  return (
    <div className="relative isolate overflow-hidden border-y border-line bg-raised/70">
      <FluxField className="absolute inset-0 -z-10 size-full mask-[linear-gradient(to_top,transparent_18%,black_62%)] md:mask-[linear-gradient(to_right,transparent_12%,black_62%)]" />
      <div className="shell flex min-h-[40rem] flex-col justify-end py-20 md:min-h-[46rem] md:justify-center">
        <Headline className="max-w-[24rem] text-title md:max-w-[46rem]">The lab is open. The bench is clear.</Headline>
        <Reveal delay={0.3}>
          <p className="mt-6 max-w-[27rem] text-lead text-silver">
            Prototypes, technical explorations and early-stage ideas will appear here once they are ready to be seen.
          </p>
          {children && <div className="mt-9">{children}</div>}
        </Reveal>
      </div>
    </div>
  );
}
