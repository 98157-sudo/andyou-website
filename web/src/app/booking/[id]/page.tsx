import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BookingForm from "./BookingForm";
import { getProduct, getProducts } from "@/lib/data";

export const dynamicParams = false;
export const metadata: Metadata = { title: "예약하기", robots: { index: false } };

export function generateStaticParams() {
  return getProducts().map((p) => ({ id: p.id }));
}

export default async function Page({ params }: PageProps<"/booking/[id]">) {
  const { id } = await params;
  const p = getProduct(id);
  if (!p) notFound();
  return <BookingForm p={p} />;
}
