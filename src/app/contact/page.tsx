import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { contactEmail, contactTopics } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

const intro = "For collaborations, business questions and feedback on FLUX products.";

export const metadata = pageMetadata("/contact", "Contact", intro);

const mailto = (subject: string) => `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" intro={intro} />
      <section aria-label="Reasons to get in touch" className="shell pb-28 md:pb-40">
        <ul className="border-b border-line">
          {contactTopics.map(({ title, description, subject }) => (
            <li key={title} className="border-t border-line transition-colors duration-500 hover:border-silver">
              <Reveal className="grid gap-4 py-9 md:grid-cols-[1fr_1fr_auto] md:items-center md:gap-16 md:py-12">
                <h2 className="text-heading">{title}</h2>
                <p className="max-w-[30rem] text-lead text-silver">{description}</p>
                {contactEmail && (
                  <ButtonLink href={mailto(subject)} variant="secondary">
                    Write an email<span className="sr-only"> about {title.toLowerCase()}</span>
                  </ButtonLink>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="orbit-border blade-[3.5rem] mt-14 bg-raised p-8 md:mt-20 md:p-14">
          {contactEmail ? (
            <>
              <p className="text-gray">Everything reaches the same inbox</p>
              <a href={`mailto:${contactEmail}`} className="mt-3 inline-block text-heading font-medium break-all">
                {contactEmail}
              </a>
            </>
          ) : (
            <>
              <h2 className="text-heading">The FLUX inbox isn&rsquo;t open yet.</h2>
              <p className="mt-4 max-w-[34rem] text-lead text-silver">
                Its address will be published on this page once it is.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
