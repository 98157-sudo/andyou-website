"use client";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/cards";
import Icon from "@/components/Icon";
import { TopBar } from "@/components/ui";
import type { KeywordGroup, Product } from "@/lib/types";

const STEPS = ["성별", "목소리", "예식 스타일"] as const;

/** 단계별로 취향을 고르면 맞는 사회자를 점수순으로 추천 */
export default function SearchWizard({ products, groups }: { products: Product[]; groups: KeywordGroup[] }) {
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState<Record<string, string[]>>({});
  const [song, setSong] = useState(false);
  const [q, setQ] = useState("");

  const steps = STEPS.map((n) => groups.find((g) => g.name === n)).filter((g): g is KeywordGroup => !!g);
  const songGroup = groups.find((g) => g.name === "축가");
  const finished = step >= steps.length;

  const results = useMemo(() => {
    const want = Object.values(pick).flat();
    const genderIds = pick[steps[0]?.id] ?? [];
    return products
      .filter((p) => !genderIds.length || p.keywords.some((k) => genderIds.includes(k.id)))
      .filter((p) => !song || p.keywords.some((k) => songGroup?.children.some((c) => c.id === k.id)))
      .filter((p) => !q.trim() || (p.name + p.description).includes(q.trim()))
      .map((p) => ({ p, score: p.keywords.filter((k) => want.includes(k.id)).length }))
      .sort((a, b) => b.score - a.score)
      .map((x) => x.p);
  }, [products, pick, song, q, steps, songGroup]);

  const g = steps[step];
  const toggle = (id: string) =>
    setPick((s) => {
      const cur = s[g.id] ?? [];
      const single = g.name === "성별";
      return { ...s, [g.id]: cur.includes(id) ? cur.filter((x) => x !== id) : single ? [id] : [...cur, id] };
    });

  return (
    <>
      <TopBar title="나에게 맞는 사회자 찾기" />
      <div className="px-4 pt-4">
        <label className="flex h-12 items-center gap-2 rounded-xl bg-neutral-100 px-3.5">
          <Icon name="search" size={18} style={{ color: "var(--sub)" }} />
          <span className="sr-only">사회자 이름 검색</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="사회자 이름으로 찾기" className="flex-1 bg-transparent text-[15px] outline-0" />
          {q && (
            <button aria-label="검색어 지우기" onClick={() => setQ("")}>
              <Icon name="x" size={16} />
            </button>
          )}
        </label>
      </div>

      {!finished && !q ? (
        <section className="px-5 pt-8 pb-10">
          <div className="flex gap-1.5" aria-hidden="true">
            {steps.map((s, i) => (
              <span key={s.id} className={`h-1 flex-1 rounded-full ${i <= step ? "bg-[var(--pink)]" : "bg-neutral-200"}`} />
            ))}
          </div>
          <p className="mt-6 text-sm font-medium text-[var(--pink)]">
            {step + 1} / {steps.length}
          </p>
          <h2 className="mt-1 text-[22px] leading-snug font-bold">
            {g.name === "성별" ? "어떤 사회자를 원하세요?" : g.name === "목소리" ? "좋아하는 목소리 톤은?" : "원하는 예식 분위기는?"}
          </h2>
          <p className="mt-1 text-sm text-[var(--sub)]">{g.name === "성별" ? "하나를 골라 주세요" : "여러 개를 고를 수 있어요"}</p>
          <div className="mt-6 grid grid-cols-2 gap-2.5">
            {g.children.map((c) => {
              const on = !!pick[g.id]?.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(c.id)}
                  className={`h-14 rounded-xl border text-[15px] transition ${on ? "border-[var(--pink)] bg-[var(--pink-50)] font-semibold text-[var(--pink)]" : "border-[var(--line)]"}`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
          {step === steps.length - 1 && songGroup && (
            <label className="mt-5 flex items-center gap-2 text-sm">
              <input type="checkbox" className="h-5 w-5 accent-[var(--pink)]" checked={song} onChange={(e) => setSong(e.target.checked)} />
              축가도 함께 부탁하고 싶어요
            </label>
          )}
          <div className="mt-8 grid grid-cols-[1fr_2fr] gap-2">
            <button className="btn btn-line" onClick={() => (step ? setStep(step - 1) : setStep(steps.length))}>
              {step ? "이전" : "건너뛰기"}
            </button>
            <button className="btn btn-pink" onClick={() => setStep(step + 1)}>
              {step === steps.length - 1 ? "추천 보기" : "다음"}
            </button>
          </div>
        </section>
      ) : (
        <section className="pt-5">
          <div className="flex items-center justify-between px-4 pb-3">
            <p className="text-sm">
              추천 사회자 <b>{results.length}</b>명
            </p>
            <button
              className="text-[13px] text-[var(--sub)] underline"
              onClick={() => {
                setPick({});
                setSong(false);
                setQ("");
                setStep(0);
              }}
            >
              다시 고르기
            </button>
          </div>
          {results.length ? (
            <div className="grid grid-cols-2 gap-x-3 gap-y-6 px-4 pb-8">
              {results.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <p className="empty">조건에 맞는 사회자가 없어요.</p>
          )}
        </section>
      )}
    </>
  );
}
