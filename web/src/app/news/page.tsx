import type { Metadata } from "next";
import Link from "next/link";
import { TopBar } from "@/components/ui";
import { getEvents } from "@/lib/data";
import { date, img } from "@/lib/util";

export const metadata: Metadata = { title: "앤유 소식" };

export default function Page() {
  return (
    <>
      <TopBar title="앤유 소식" />
      <ul className="space-y-6 px-4 pt-4 pb-10">
        {getEvents().map((e) => (
          <li key={e.id}>
            <Link href={`/news/${e.id}/`} className="block">
              <img src={img(e.thumbnail, "file")} alt="" loading="lazy" className="aspect-video w-full rounded-xl object-cover" />
              <h2 className="mt-3 text-[16px] font-semibold">{e.title}</h2>
              <p className="mt-0.5 line-clamp-2 text-sm text-[var(--sub)]">{e.subtitle}</p>
              <p className="mt-1 text-xs text-[var(--mute)]">{date(e.createdAt)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
