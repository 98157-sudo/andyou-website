import type { Metadata } from "next";
import SearchWizard from "./SearchWizard";
import { getKeywordGroups, getProducts } from "@/lib/data";

export const metadata: Metadata = { title: "사회자 찾기" };

export default function Page() {
  return <SearchWizard products={getProducts("MC")} groups={getKeywordGroups("MC")} />;
}
