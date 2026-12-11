"use client";
import { useState } from "react";
import Icon from "@/components/Icon";
import { Chips } from "@/components/ui";
import type { Faq } from "@/lib/types";

const CATS: { value: Faq["category"] | "all"; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "PRODUCT", label: "예약·상품" },
  { value: "REVIEW", label: "후기" },
  { value: "MY_PAGE", label: "마이페이지" },
  { value: "CORPORATE_EVENT", label: "행사 문의" },
];

export default function FaqList({ faqs }: { faqs: Faq[] }) {
  const [cat, setCat] = useState<(typeof CATS)[number]["value"]>("all");
  const list = cat === "all" ? faqs : faqs.filter((f) => f.category === cat);
  return (
    <>
      <div className="px-4 pt-4 pb-2">
        <Chips label="분류" value={cat} onChange={setCat} items={CATS} />
      </div>
      <ul className="px-4 pb-10">
        {list.map((f) => (
          <li key={f.id} className="border-b border-[var(--line2)]">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-start gap-2 py-4 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
                <span className="text-[var(--pink)]">Q</span>
                <span className="flex-1">{f.question}</span>
                <Icon name="down" size={18} className="i mt-0.5 transition-transform group-open:rotate-180" />
              </summary>
              <p className="-mt-1 pb-4 pl-5 text-sm leading-relaxed whitespace-pre-line text-neutral-700">{f.answer}</p>
            </details>
          </li>
        ))}
      </ul>
    </>
  );
}
