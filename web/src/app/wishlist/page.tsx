import type { Metadata } from "next";
import Wishlist from "./Wishlist";
import { getProducts } from "@/lib/data";

export const metadata: Metadata = { title: "찜" };

export default function Page() {
  return <Wishlist products={getProducts()} />;
}
