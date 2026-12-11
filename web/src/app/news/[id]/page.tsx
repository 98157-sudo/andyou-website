import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/ui";
import { getEvent, getEvents } from "@/lib/data";
import { date, img } from "@/lib/util";

export const dynamicParams = false;

export function generateStaticParams() {
  return getEvents().map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: PageProps<"/news/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: getEvent(id)?.title };
}

export default async function Page({ params }: PageProps<"/news/[id]">) {
  const { id } = await params;
  const e = getEvent(id);
  if (!e) notFound();
  return (
    <>
      <TopBar title="앤유 소식" back="/news/" />
      <header className="px-4 py-5">
        <h2 className="text-xl font-bold">{e.title}</h2>
        <p className="mt-1 text-sm text-[var(--sub)]">{e.subtitle}</p>
        <p className="mt-2 text-xs text-[var(--mute)]">{date(e.createdAt)}</p>
      </header>
      <div className="pb-10">
        {(e.images.length ? e.images : [e.thumbnail]).map((id) => (
          <img key={id} src={img(id, "file")} alt="" loading="lazy" className="block w-full" />
        ))}
      </div>
    </>
  );
}
