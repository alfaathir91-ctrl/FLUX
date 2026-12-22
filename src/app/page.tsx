import { EmptyExperiments } from "@/components/catalog/empty-experiments";
import { EmptyProducts } from "@/components/catalog/empty-products";
import { EntryGrid } from "@/components/catalog/entry-grid";
import { ButtonLink } from "@/components/ui/button";
import { Headline } from "@/components/ui/headline";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { ScrollWords } from "@/components/ui/scroll-words";
import { TextLink } from "@/components/ui/text-link";
import { EvolutionExplorer } from "@/components/visuals/evolution-explorer";
import { OrbitHero } from "@/components/visuals/orbit-hero";
import { experiments } from "@/data/experiments";
import { products } from "@/data/products";
import { site } from "@/data/site";

/** How many entries the homepage shows before pointing to the full page. */
const HOMEPAGE_LIMIT = 4;

export default function HomePage() {
  return (
    <>
      <OrbitHero>
        <div className="shell pointer-events-none flex h-full flex-col justify-start pt-32 md:justify-center md:pt-18">
          <Headline as="h1" className="max-w-[9ch] text-display">
            {site.tagline}
          </Headline>
          <p className="arrive mt-7 max-w-[25rem] text-lead text-silver [animation-delay:620ms]">{site.statement}</p>
          <div className="arrive pointer-events-auto mt-9 flex w-fit flex-wrap gap-3 [animation-delay:760ms]">
            <ButtonLink href="#ecosystem">Explore Ecosystem</ButtonLink>
            <ButtonLink href="/about" variant="secondary">
              About FLUX
            </ButtonLink>
          </div>
        </div>
      </OrbitHero>

      <section aria-label="Introduction" className="section-space shell">
        <ScrollWords className="max-w-[62rem] text-title font-medium">{site.description}</ScrollWords>
        <Reveal className="mt-12 md:ml-auto md:max-w-[26rem]">
          <p className="text-lead text-silver">
            FLUX is the parent brand: one home for independent products, applications, tools and experiments.
          </p>
        </Reveal>
      </section>

      <Marquee>{site.tagline}</Marquee>

      <section aria-labelledby="philosophy">
        <div className="shell section-space">
          <div className="mb-14 max-w-[46rem] md:mb-20">
            <Headline id="philosophy" className="text-title">
              An idea shouldn’t stop at the concept.
            </Headline>
            <Reveal delay={0.25}>
              <p className="mt-6 max-w-[36rem] text-lead text-silver">
                It has to keep moving, grow, be tested, and become a digital product with real value.
              </p>
            </Reveal>
          </div>
          <EvolutionExplorer />
        </div>
      </section>

      <section id="ecosystem" aria-label="Products" className="section-space shell">
        {products.length > 0 ? (
          <>
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-title">Products</h2>
              <TextLink href="/products">See all products</TextLink>
            </div>
            <EntryGrid catalog="products" entries={products.slice(0, HOMEPAGE_LIMIT)} />
          </>
        ) : (
          <EmptyProducts>
            <TextLink href="/products">Go to products</TextLink>
          </EmptyProducts>
        )}
      </section>

      <section aria-label="Experiments">
        {experiments.length > 0 ? (
          <div className="shell section-space border-t border-line">
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-title">Experiments</h2>
              <TextLink href="/experiments">See all experiments</TextLink>
            </div>
            <EntryGrid catalog="experiments" entries={experiments.slice(0, HOMEPAGE_LIMIT)} />
          </div>
        ) : (
          <EmptyExperiments>
            <TextLink href="/experiments">Go to experiments</TextLink>
          </EmptyExperiments>
        )}
      </section>

      <section aria-labelledby="closing" className="relative isolate overflow-hidden">
        <div className="horizon absolute top-[68%] left-1/2 -z-10 aspect-square w-[190vw] -translate-x-1/2 md:w-[150vw]" />
        <div className="shell flex flex-col items-center pt-32 pb-72 text-center md:pt-48 md:pb-[26rem]">
          <Headline id="closing" className="max-w-[14ch] text-title">
            Meaningful products begin with real problems.
          </Headline>
          <Reveal delay={0.35} className="mt-10">
            <ButtonLink href="/contact">Contact FLUX</ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
