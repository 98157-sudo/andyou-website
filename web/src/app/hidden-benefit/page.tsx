import type { Metadata } from "next";
import BenefitList from "./BenefitList";
import { TopBar } from "@/components/ui";
import { benefitCategories, getBenefits } from "@/lib/data";

export const metadata: Metadata = { title: "제휴 혜택" };

export default function Page() {
  return (
    <>
      <TopBar title="제휴 혜택" />
      <div className="mx-4 mt-4 rounded-2xl bg-[var(--lav)] p-5">
        <p className="text-xs font-semibold text-[var(--cat)]">ANDYOU ONLY</p>
        <h2 className="mt-1 text-lg leading-snug font-bold">
          앤유 고객만 받는
          <br />
          숨은 결혼 준비 혜택
        </h2>
      </div>
      <BenefitList benefits={getBenefits()} categories={benefitCategories} />
    </>
  );
}
