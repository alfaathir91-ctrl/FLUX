import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryDetail } from "@/components/catalog/entry-detail";
import { experiments } from "@/data/experiments";
import { detailParams } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

// Only entries in the data file that have details get a page. Anything else is a 404.
export const dynamicParams = false;

export const generateStaticParams = () => detailParams(experiments);

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return experiments.find((entry) => entry.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const experiment = await find(params);
  return pageMetadata(`/experiments/${experiment.slug}`, experiment.name, experiment.summary);
}

export default async function ExperimentPage({ params }: Props) {
  return <EntryDetail catalog="experiments" entry={await find(params)} />;
}
