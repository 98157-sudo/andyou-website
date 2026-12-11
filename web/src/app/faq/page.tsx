import type { Metadata } from "next";
import FaqList from "./FaqList";
import { TopBar } from "@/components/ui";
import { getFaqs } from "@/lib/data";

export const metadata: Metadata = { title: "자주 묻는 질문" };

export default function Page() {
  return (
    <>
      <TopBar title="자주 묻는 질문" />
      <FaqList faqs={getFaqs()} />
    </>
  );
}
