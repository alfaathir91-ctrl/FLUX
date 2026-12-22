import type { Metadata } from "next";
import { Headline } from "@/components/ui/headline";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: { absolute: "Page not found | FLUX" } };

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70svh] flex-col items-start justify-center py-20">
      <Headline as="h1" className="text-title">
        This page has left orbit.
      </Headline>
      <p className="mt-6 max-w-[30rem] text-lead text-silver">
        There is nothing at this address. Check it for a typo, or start again from the homepage.
      </p>
      <div className="mt-9">
        <ButtonLink href="/">Go to the homepage</ButtonLink>
      </div>
    </section>
  );
}
