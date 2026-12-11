"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "./Icon";
import { toggleLike, useLikes } from "@/lib/store";
import { pct, won } from "@/lib/util";

export function Heart({ id, name, onImage = false }: { id: string; name: string; onImage?: boolean }) {
  const likes = useLikes();
  const on = likes.includes(id);
  return (
    <button
      type="button"
      className={`heart${onImage ? " on-img" : ""}`}
      aria-pressed={on}
      aria-label={`${name} ${on ? "찜 해제" : "찜하기"}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleLike(id);
      }}
    >
      <Icon name="heart" />
    </button>
  );
}

export function TopBar({ title, back = "/", right }: { title: string; back?: string; right?: React.ReactNode }) {
  const router = useRouter();
  return (
    <header className="topbar">
      <button
        className="iconbtn"
        aria-label="뒤로 가기"
        onClick={() => (window.history.length > 1 ? router.back() : router.push(back))}
      >
        <Icon name="left" size={22} />
      </button>
      <h1 className="flex-1">{title}</h1>
      {right}
    </header>
  );
}

export function Tags({ names, max = 3 }: { names: string[]; max?: number }) {
  if (!names.length) return null;
  return (
    <div className="tags">
      {names.slice(0, max).map((n) => (
        <span key={n}>{n}</span>
      ))}
    </div>
  );
}

export function Price({ original, discount }: { original: number; discount: number | null }) {
  if (!original) return <div className="pr text-[var(--sub)]">가격 문의</div>;
  return discount ? (
    <div className="pr">
      <s>{won(original)}</s>
      <em>{pct(original, discount)}%</em>
      {won(discount)}
    </div>
  ) : (
    <div className="pr">{won(original)}</div>
  );
}

export function SectionHead({ title, sub, href, moreLabel = "전체보기" }: { title: string; sub?: string; href?: string; moreLabel?: string }) {
  return (
    <div className="sh">
      <div>
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {href && (
        <Link className="more" href={href}>
          {moreLabel}
          <Icon name="right" size={16} />
        </Link>
      )}
    </div>
  );
}

export function Chips<T extends string>({
  items,
  value,
  onChange,
  label,
}: {
  items: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div className="noscroll flex gap-1.5 overflow-x-auto" role="group" aria-label={label}>
      {items.map((it) => (
        <button key={it.value} type="button" className="chip" aria-pressed={value === it.value} onClick={() => onChange(it.value)}>
          {it.label}
        </button>
      ))}
    </div>
  );
}
