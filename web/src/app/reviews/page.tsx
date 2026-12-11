import type { Metadata } from "next";
import Link from "next/link";
import Expandable from "@/components/Expandable";
import { TopBar } from "@/components/ui";
import { getProduct, getReviews, productHref } from "@/lib/data";
import { date, img } from "@/lib/util";

export const metadata: Metadata = { title: "고객 후기" };

export default function Page() {
  const reviews = getReviews();
  return (
    <>
      <TopBar title="고객 후기" />
      <p className="px-4 pt-4 text-sm text-[var(--sub)]">
        앤유와 함께한 신랑신부님의 이야기 <b className="text-[var(--ink)]">{reviews.length}</b>개
      </p>
      <ul className="divide-y divide-[var(--line2)] px-4 pb-10">
        {reviews.map((r) => {
          const p = getProduct(r.productId);
          return (
            <li key={r.id} className="py-5">
              <div className="flex items-center justify-between text-sm">
                <b>{r.author}</b>
                <span className="text-xs text-[var(--mute)]">{date(r.createdAt)}</span>
              </div>
              {p && (
                <Link href={productHref(p)} className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-neutral-100 py-1 pr-3 pl-1 text-xs">
                  <img src={img(p.thumbnail)} alt="" className="h-5 w-5 rounded-full object-cover" />
                  {p.name}
                </Link>
              )}
              {r.images.length > 0 && (
                <div className="noscroll mt-3 flex gap-2 overflow-x-auto">
                  {r.images.map((id) => (
                    <img key={id} src={img(id)} alt="" loading="lazy" className="h-24 w-24 flex-none rounded-lg object-cover" />
                  ))}
                </div>
              )}
              <Expandable text={r.content} />
              {r.reply && (
                <div className="mt-3 rounded-xl bg-neutral-50 p-3.5 text-sm">
                  <b className="text-[13px]">↳ {r.reply.name} 사회자</b>
                  <Expandable text={r.reply.content} lines={3} />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
