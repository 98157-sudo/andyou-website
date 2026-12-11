import type { Metadata } from "next";
import Icon from "@/components/Icon";
import { TopBar } from "@/components/ui";
import { corporate } from "@/lib/data";
import { CONTACT, img } from "@/lib/util";

export const metadata: Metadata = { title: "행사 문의" };

export default function Page() {
  return (
    <>
      <TopBar title="행사 문의" />
      {corporate.main && <img src={img(corporate.main, "file")} alt="" className="block w-full" />}
      <section className="px-4 py-6">
        <h2 className="text-[22px] font-bold">{corporate.title}</h2>
        <p className="mt-1 text-[15px] text-[var(--sub)]">{corporate.summary}</p>
        <p className="mt-5 text-[15px] leading-relaxed whitespace-pre-line">{corporate.introduction}</p>
      </section>
      <div className="pb-6">
        {corporate.images.map((id) => (
          <img key={id} src={img(id, "file")} alt="" loading="lazy" className="block w-full" />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 px-4 pb-28">
        <a href={CONTACT.kakao} target="_blank" rel="noopener" className="btn bg-[#fee500] text-[15px] text-[#191919]">
          <Icon name="chat" size={18} />
          카톡 문의
        </a>
        <a href={`tel:${CONTACT.tel}`} className="btn btn-line text-[15px]">
          <Icon name="phone" size={18} />
          전화 문의
        </a>
      </div>
    </>
  );
}
