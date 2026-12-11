"use client";
import Link from "next/link";
import { ProductCard } from "@/components/cards";
import type { Product } from "@/lib/types";
import { useLikes } from "@/lib/store";

export default function Wishlist({ products }: { products: Product[] }) {
  const likes = useLikes();
  const list = likes.map((id) => products.find((p) => p.id === id)).filter((p): p is Product => !!p);
  return (
    <>
      <header className="topbar px-4">
        <h1>찜</h1>
      </header>
      {list.length === 0 ? (
        <div className="empty pt-24">
          <p className="text-4xl">🤍</p>
          <p className="mt-4 font-semibold text-[var(--ink)]">아직 찜한 상품이 없어요</p>
          <p className="mt-1">마음에 드는 사회자의 하트를 눌러 보세요.</p>
          <Link href="/mc/" className="btn btn-pink mt-6 px-8">
            사회자 둘러보기
          </Link>
        </div>
      ) : (
        <>
          <p className="px-4 pt-4 pb-3 text-sm">
            찜한 상품 <b>{list.length}</b>개
          </p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 px-4 pb-8">
            {list.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
