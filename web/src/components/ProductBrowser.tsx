"use client";
import { useMemo, useState } from "react";
import type { KeywordGroup, Product } from "@/lib/types";
import { ProductCard, RowCard } from "./cards";
import Icon from "./Icon";

type Sort = "reservation" | "priceLow" | "priceHigh" | "review";
const SORTS: { value: Sort; label: string }[] = [
  { value: "reservation", label: "예약 많은순" },
  { value: "review", label: "후기 많은순" },
  { value: "priceLow", label: "낮은 가격순" },
  { value: "priceHigh", label: "높은 가격순" },
];
const price = (p: Product) => p.discountPrice ?? p.originalPrice;

/** 키워드 그룹 필터 + 정렬 + 목록. 그룹 안에서는 OR, 그룹끼리는 AND */
export default function ProductBrowser({
  products,
  groups,
  unit,
  layout = "grid",
  initial,
}: {
  products: Product[];
  groups: KeywordGroup[];
  unit: string;
  layout?: "grid" | "row";
  initial?: Record<string, string[]>;
}) {
  const [sel, setSel] = useState<Record<string, string[]>>(initial ?? {});
  const [sort, setSort] = useState<Sort>("reservation");
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const list = useMemo(() => {
    const out = products.filter((p) =>
      Object.entries(sel).every(([, ids]) => !ids.length || p.keywords.some((k) => ids.includes(k.id))),
    );
    const order = new Map(products.map((p, i) => [p.id, i]));
    return out.sort((a, b) => {
      if (sort === "priceLow") return price(a) - price(b);
      if (sort === "priceHigh") return price(b) - price(a);
      if (sort === "review") return b.reviewCount - a.reviewCount;
      return order.get(a.id)! - order.get(b.id)!;
    });
  }, [products, sel, sort]);

  const toggle = (gid: string, id: string) =>
    setSel((s) => {
      const cur = s[gid] ?? [];
      return { ...s, [gid]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] };
    });
  const activeCount = Object.values(sel).reduce((n, a) => n + a.length, 0);
  const g = groups.find((x) => x.id === openGroup);

  return (
    <>
      {groups.length > 0 && (
        <div className="sticky top-[52px] z-10 border-b border-[var(--line2)] bg-white py-2.5">
          <div className="noscroll flex gap-1.5 overflow-x-auto px-4" role="group" aria-label="필터">
            {activeCount > 0 && (
              <button type="button" className="chip flex items-center gap-1" onClick={() => setSel({})}>
                초기화
                <Icon name="x" size={14} />
              </button>
            )}
            {groups.map((gr) => {
              const picked = gr.children.filter((c) => sel[gr.id]?.includes(c.id));
              return (
                <button
                  key={gr.id}
                  type="button"
                  className="chip flex items-center gap-0.5"
                  aria-pressed={picked.length > 0}
                  aria-haspopup="dialog"
                  onClick={() => setOpenGroup(gr.id)}
                >
                  {picked.length ? (picked.length > 1 ? `${picked[0].name} 외 ${picked.length - 1}` : picked[0].name) : gr.name}
                  <Icon name="down" size={14} />
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between px-4 pt-4 pb-3">
        <p className="text-sm">
          <b>{list.length}</b>
          {unit}
        </p>
        <label className="flex items-center gap-1 text-[13px] text-neutral-700">
          <span className="sr-only">정렬</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="bg-transparent pr-1 outline-0">
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {list.length === 0 ? (
        <div className="empty">
          조건에 맞는 결과가 없어요.
          <br />
          <button className="mt-3 text-[var(--pink)] underline" onClick={() => setSel({})}>
            필터 초기화
          </button>
        </div>
      ) : layout === "grid" ? (
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 px-4 pb-8">
          {list.map((p) => (
            <ProductCard key={p.id} p={p} rank={sort === "reservation" && activeCount === 0 ? (p.popularRank ?? 99) - 1 : undefined} />
          ))}
        </div>
      ) : (
        <div className="divide-y divide-[var(--line2)] px-4 pb-8">
          {list.map((p) => (
            <RowCard key={p.id} p={p} />
          ))}
        </div>
      )}

      {/* 필터 바텀시트 */}
      {g && (
        <div className="absolute inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpenGroup(null)} />
          <div role="dialog" aria-modal="true" aria-label={`${g.name} 선택`} className="absolute inset-x-0 bottom-0 rounded-t-[20px] bg-white p-5 pb-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{g.name}</h3>
              <button className="iconbtn" aria-label="닫기" onClick={() => setOpenGroup(null)}>
                <Icon name="x" />
              </button>
            </div>
            <p className="text-[13px] text-[var(--sub)]">여러 개를 고를 수 있어요</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.children.map((c) => (
                <button key={c.id} type="button" className="chip" aria-pressed={!!sel[g.id]?.includes(c.id)} onClick={() => toggle(g.id, c.id)}>
                  {c.name}
                </button>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-[1fr_2fr] gap-2">
              <button className="btn btn-line" onClick={() => setSel((s) => ({ ...s, [g.id]: [] }))}>
                초기화
              </button>
              <button className="btn btn-pink" onClick={() => setOpenGroup(null)}>
                {list.length}
                {unit} 보기
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
