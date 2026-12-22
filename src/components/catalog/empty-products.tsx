import type { ReactNode } from "react";
import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { OrbitField } from "@/components/visuals/orbit-field";
import { TakingShape } from "@/components/visuals/taking-shape";

/** What the products section shows until the first product is added. */
export function EmptyProducts({ children }: { children?: ReactNode }) {
  return (
    <div className="grid items-center gap-x-10 gap-y-6 lg:grid-cols-[1fr_1.3fr]">
      <OrbitField className="grid aspect-square w-full place-items-center sm:aspect-[5/4] lg:order-2">
        <TakingShape className="size-[62%]" />
      </OrbitField>
      <div>
        <Headline className="text-title">Something is taking shape.</Headline>
        <Reveal delay={0.25}>
          <p className="mt-6 max-w-[30rem] text-lead text-silver">
            New ideas are always in motion. Products will appear here as they evolve.
          </p>
          {children && <div className="mt-9">{children}</div>}
        </Reveal>
      </div>
    </div>
  );
}
