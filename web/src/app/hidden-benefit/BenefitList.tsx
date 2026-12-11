"use client";
import Link from "next/link";
import { useState } from "react";
import { Chips } from "@/components/ui";
import type { Benefit } from "@/lib/types";
import { img } from "@/lib/util";

export default function BenefitList({ benefits, categories }: { benefits: Benefit[]; categories: { id: string; name: string }[] }) {
  const [cat, setCat] = useState("all");
  const used = categories.filter((c) => benefits.some((b) => b.categoryId === c.id));
  const list = cat === "all" ? benefits : benefits.filter((b) => b.categoryId === cat);
  return (
    <>
      <div className="px-4 pt-5 pb-2">
        <Chips label="카테고리" value={cat} onChange={setCat} items={[{ value: "all", label: "전체" }, ...used.map((c) => ({ value: c.id, label: c.name }))]} />
      </div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-6 px-4 pt-3 pb-10">
        {list.map((b) => (
          <li key={b.id}>
            <Link href={`/hidden-benefit/${b.id}/`} className="block">
              <div className="thumb">
                <img src={img(b.thumbnail)} alt="" loading="lazy" />
                {b.isNew && <span className="absolute top-2 left-2 rounded bg-[var(--pink)] px-1.5 py-0.5 text-[11px] font-bold text-white">NEW</span>}
              </div>
              <span className="cat mt-2">{b.category}</span>
              <p className="mt-1 truncate text-[15px] font-semibold">{b.title}</p>
              <p className="line-clamp-2 text-[13px] text-[var(--sub)]">{b.subtitle}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
