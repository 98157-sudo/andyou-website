import type { Metadata } from "next";
import Link from "next/link";
import ProductBrowser from "@/components/ProductBrowser";
import Icon from "@/components/Icon";
import { TopBar } from "@/components/ui";
import { getKeywordGroups, getProducts } from "@/lib/data";

export const metadata: Metadata = { title: "사회자" };

// 필터 순서: 성별 → 목소리 → 축가 → 예식 스타일 → 외국어
const ORDER = ["성별", "목소리", "축가", "예식 스타일", "외국어"];

export default function McList() {
  const groups = getKeywordGroups("MC").sort((a, b) => ORDER.indexOf(a.name) - ORDER.indexOf(b.name));
  return (
    <>
      <TopBar title="사회자" />
      <Link href="/search/" className="mx-4 mt-3 flex items-center gap-3 rounded-xl bg-[var(--pink-50)] px-4 py-3">
        <span className="text-xl">🎤</span>
        <span className="flex-1 text-sm">
          <b className="text-[var(--pink)]">앤유 PICK</b> 몇 가지만 고르면 딱 맞는 사회자를 추천해요
        </span>
        <Icon name="right" size={18} />
      </Link>
      <ProductBrowser products={getProducts("MC")} groups={groups} unit="명 사회자" />
    </>
  );
}
