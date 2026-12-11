import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/ui";
import { getBenefit, getBenefits } from "@/lib/data";
import { CONTACT, img } from "@/lib/util";

export const dynamicParams = false;

export function generateStaticParams() {
  return getBenefits().map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: PageProps<"/hidden-benefit/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: getBenefit(id)?.title };
}

export default async function Page({ params }: PageProps<"/hidden-benefit/[id]">) {
  const { id } = await params;
  const b = getBenefit(id);
  if (!b) notFound();
  return (
    <>
      <TopBar title="제휴 혜택" back="/hidden-benefit/" />
      <img src={img(b.thumbnail, "file")} alt="" className="aspect-square w-full object-cover" />
      <section className="px-4 py-6">
        <span className="cat">{b.category}</span>
        <h2 className="mt-2 text-[22px] font-bold">{b.title}</h2>
        <p className="mt-1 text-[15px] text-[var(--sub)]">{b.subtitle}</p>
        <p className="mt-6 text-[15px] leading-relaxed whitespace-pre-line">{b.description}</p>
      </section>
      <div className="px-4 pb-28">
        <a href={b.chatUrl ?? CONTACT.kakao} target="_blank" rel="noopener" className="btn btn-pink w-full">
          {b.chatUrl ? "오픈채팅으로 혜택 문의" : "카톡으로 혜택 문의"}
        </a>
      </div>
    </>
  );
}
