import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryDetail } from "@/components/catalog/entry-detail";
import { products } from "@/data/products";
import { detailParams } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

// Only entries in the data file that have details get a page. Anything else is a 404.
export const dynamicParams = false;

export const generateStaticParams = () => detailParams(products);

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return products.find((entry) => entry.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await find(params);
  return pageMetadata(`/products/${product.slug}`, product.name, product.summary);
}

export default async function ProductPage({ params }: Props) {
  return <EntryDetail catalog="products" entry={await find(params)} />;
}
