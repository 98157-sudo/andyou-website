import Link from "next/link";
import type { Product } from "@/lib/types";
import { productHref } from "@/lib/data";
import { icon, img } from "@/lib/util";
import { Heart, Price, Tags } from "./ui";

const MEDAL = ["gold", "silver", "bronze"];

/** 2열 그리드용 사진 카드(사회자 목록·찜) */
export function ProductCard({ p, rank }: { p: Product; rank?: number }) {
  return (
    <Link href={productHref(p)} className="block min-w-0">
      <div className="thumb">
        <img src={img(p.thumbnail)} alt={p.name} loading="lazy" />
        <Heart id={p.id} name={p.name} onImage />
        {rank !== undefined && rank < 3 && (
          <img src={icon(`medal/${MEDAL[rank]}.svg`)} alt={`${rank + 1}위`} className="absolute top-1.5 left-1.5 !h-7 !w-7" />
        )}
      </div>
      <div className="mt-2 flex items-center gap-1 text-[15px] font-semibold">
        <span className="truncate">{p.name}</span>
        {p.reviewCount > 0 && <span className="text-[13px] font-normal text-[var(--sub)]">({p.reviewCount})</span>}
      </div>
      <Tags names={p.keywords.map((k) => k.name)} />
      <Price original={p.originalPrice} discount={p.discountPrice} />
    </Link>
  );
}

/** 가로 스크롤용 작은 카드 */
export function MiniCard({ p, width = 140, rank }: { p: Product; width?: number; rank?: number }) {
  return (
    <Link href={productHref(p)} className="block" style={{ width }}>
      <div className="thumb">
        <img src={img(p.thumbnail)} alt={p.name} loading="lazy" />
        <Heart id={p.id} name={p.name} onImage />
        {rank !== undefined && rank < 3 && (
          <img src={icon(`medal/${MEDAL[rank]}.svg`)} alt={`${rank + 1}위`} className="absolute top-1.5 left-1.5 !h-7 !w-7" />
        )}
      </div>
      <div className="mt-2 truncate text-[15px] font-semibold">{p.name}</div>
      <p className="truncate text-[13px] text-[var(--sub)]">{p.description}</p>
      <Price original={p.originalPrice} discount={p.discountPrice} />
    </Link>
  );
}

/** 목록형(가로 사진 + 정보) 카드: 축가·뮤지컬 등 */
export function RowCard({ p }: { p: Product }) {
  return (
    <Link href={productHref(p)} className="flex gap-3 py-3">
      <div className="thumb w-[104px] flex-none">
        <img src={img(p.thumbnail)} alt={p.name} loading="lazy" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="truncate text-[15px] font-semibold">{p.name}</div>
            <p className="line-clamp-2 text-[13px] text-[var(--sub)]">{p.description}</p>
          </div>
          <Heart id={p.id} name={p.name} />
        </div>
        <Tags names={p.keywords.map((k) => k.name)} max={4} />
        <Price original={p.originalPrice} discount={p.discountPrice} />
      </div>
    </Link>
  );
}
