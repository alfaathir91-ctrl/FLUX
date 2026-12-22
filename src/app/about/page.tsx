import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Headline } from "@/components/ui/headline";
import { Reveal } from "@/components/ui/reveal";
import { ScrollWords } from "@/components/ui/scroll-words";
import { EvolutionStream } from "@/components/visuals/evolution-stream";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/about",
  "About",
  "FLUX was created from a simple belief: meaningful products begin with real problems.",
);

const story = [
  "FLUX was created from a simple belief: meaningful products begin with real problems.",
  "We explore ideas, experiment with technology, and transform practical challenges into useful digital solutions.",
  "Every product is part of an ongoing journey of creation and evolution.",
];

const approach = [
  {
    title: "Start with a real problem",
    text: "A practical challenge comes first. The technology is chosen to fit it.",
  },
  {
    title: "Explore and test",
    text: "Ideas are tried out early, as experiments, while they are still easy to change.",
  },
  {
    title: "Build something useful",
    text: "What proves its value becomes a digital product that stands on its own.",
  },
  {
    title: "Keep evolving",
    text: "Release is a stage, not the end. Each product keeps changing with what we learn.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About FLUX" intro={site.description} />

      <section aria-label="Brand story" className="border-y border-line bg-raised/60">
        <div className="shell section-space space-y-10 text-heading font-medium md:space-y-14">
          {story.map((paragraph) => (
            <ScrollWords key={paragraph} className="max-w-[52rem] md:even:ml-auto">
              {paragraph}
            </ScrollWords>
          ))}
        </div>
        <EvolutionStream className="h-[26rem] w-full md:h-[44rem]" />
      </section>

      <section aria-labelledby="philosophy" className="shell section-space">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
          <Headline id="philosophy" className="text-title">
            Always in motion
          </Headline>
          <Reveal className="max-w-[36rem] space-y-6 text-lead text-silver">
            <p>
              The name stands for continuous movement, transformation, evolution and innovation. Ideas evolve into
              solutions. Solutions evolve into products. Products create impact.
            </p>
            <p>
              Our vision is one ecosystem where independent products, applications, tools and experiments can each find
              their own form and still share the same standard.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="approach">
        <div className="shell section-space">
          <Headline id="approach" className="text-title">
            How we build
          </Headline>
          <ol className="mt-14 md:mt-20">
            {approach.map(({ title, text }, i) => (
              <li key={title} className="border-t border-line">
                <Reveal className="grid gap-3 py-8 md:grid-cols-2 md:gap-20 md:py-10">
                  <h3 className="text-heading" style={{ paddingLeft: `calc(${i} * clamp(0rem, 3vw, 3.5rem))` }}>
                    {title}
                  </h3>
                  <p className="max-w-[30rem] text-lead text-silver">{text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="next" className="shell section-space">
        <Headline id="next" className="max-w-[16ch] text-title">
          {site.statement}
        </Headline>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/products">Go to products</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact FLUX
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
