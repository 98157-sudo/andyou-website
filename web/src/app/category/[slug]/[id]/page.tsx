import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { CATEGORY, type CategorySlug, getProduct, getProducts } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return (Object.keys(CATEGORY) as CategorySlug[]).flatMap((slug) =>
    getProducts(CATEGORY[slug].type).map((p) => ({ slug, id: p.id })),
  );
}

export async function generateMetadata({ params }: PageProps<"/category/[slug]/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: getProduct(id)?.name };
}

export default async function Page({ params }: PageProps<"/category/[slug]/[id]">) {
  const { slug, id } = await params;
  const p = getProduct(id);
  if (!p) notFound();
  return <ProductDetail p={p} back={`/category/${slug}/`} />;
}
