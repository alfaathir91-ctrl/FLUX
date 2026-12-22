import { EmptyProducts } from "@/components/catalog/empty-products";
import { EntryGrid } from "@/components/catalog/entry-grid";
import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button";
import { products } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";

const intro = "Independent digital products, applications and tools, developed under one brand.";

export const metadata = pageMetadata("/products", "Products", intro);

export default function ProductsPage() {
  return (
    <>
      <PageHeader title="Products" intro={intro} />
      <section aria-label="All products" className="shell pb-28 md:pb-40">
        {products.length > 0 ? (
          <>
            <h2 className="sr-only">All products</h2>
            <EntryGrid catalog="products" entries={products} />
          </>
        ) : (
          <EmptyProducts>
            <ButtonLink href="/about" variant="secondary">
              Read how FLUX works
            </ButtonLink>
          </EmptyProducts>
        )}
      </section>
    </>
  );
}
