import Link from "next/link";
import { CONTACT } from "@/lib/util";

export default function Footer() {
  return (
    <footer className="mt-10 bg-neutral-50 px-4 pt-6 pb-24 text-xs leading-relaxed text-[var(--sub)]">
      <nav className="mb-4 flex flex-wrap gap-x-4 gap-y-2 font-medium text-neutral-700" aria-label="고객 지원">
        <Link href="/faq/">자주 묻는 질문</Link>
        <a href={CONTACT.mcApply} target="_blank" rel="noopener">
          사회자 신청
        </a>
        <a href={CONTACT.adInquiry} target="_blank" rel="noopener">
          광고 문의
        </a>
        <Link href="/corporate/">행사 문의</Link>
      </nav>
      <p className="font-semibold text-neutral-700">(주) 앤유</p>
      <p>대표자 김동건 · 사업자등록번호 441-86-03895</p>
      <p>전북특별자치도 전주시 완산구 홍산북로 84-20, 4층 401-a-38호 (효자동3가)</p>
      <p>
        고객센터 <a href={`tel:${CONTACT.tel}`}>{CONTACT.tel}</a> · nu0486@naver.com
      </p>
      <p className="mt-3">© 2026 ANDYOU. All rights reserved.</p>
    </footer>
  );
}
