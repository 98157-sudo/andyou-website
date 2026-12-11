import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { getProduct, getProducts } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProducts("MC").map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/mc/[id]">): Promise<Metadata> {
  const { id } = await params;
  const p = getProduct(id);
  return { title: p ? `${p.name} 사회자` : "사회자" };
}

export default async function Page({ params }: PageProps<"/mc/[id]">) {
  const { id } = await params;
  const p = getProduct(id);
  if (!p || p.type !== "MC") notFound();
  return <ProductDetail p={p} back="/mc/" />;
}
