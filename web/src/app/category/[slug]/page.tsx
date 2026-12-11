import type { Metadata } from "next";
import ProductBrowser from "@/components/ProductBrowser";
import { TopBar } from "@/components/ui";
import { CATEGORY, type CategorySlug, getKeywordGroups, getProducts } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(CATEGORY).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: CATEGORY[slug as CategorySlug]?.title };
}

export default async function Page({ params }: PageProps<"/category/[slug]">) {
  const { slug } = await params;
  const c = CATEGORY[slug as CategorySlug];
  return (
    <>
      <TopBar title={c.title} />
      <p className="px-4 pt-4 text-sm text-[var(--sub)]">{c.sub}</p>
      <ProductBrowser products={getProducts(c.type)} groups={getKeywordGroups(c.type)} unit="개 상품" layout={c.type === "SONG" ? "grid" : "row"} />
    </>
  );
}
