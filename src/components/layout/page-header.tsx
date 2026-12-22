import { Headline } from "@/components/ui/headline";

/** The opening of every page except the homepage. */
export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="shell pt-24 pb-16 md:pt-44 md:pb-28">
      <Headline as="h1" className="text-display">
        {title}
      </Headline>
      <p className="arrive mt-8 max-w-[36rem] text-lead text-silver [animation-delay:420ms]">{intro}</p>
    </header>
  );
}
