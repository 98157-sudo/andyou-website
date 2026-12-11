"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { CONTACT } from "@/lib/util";

export default function HelpFab({ showUp, onUp }: { showUp: boolean; onUp: () => void }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => {
    setOpen(false);
    btn.current?.focus();
  };

  const ops = [
    { href: CONTACT.kakao, label: "카톡 상담", icon: "chat" as const, ext: true },
    { href: `tel:${CONTACT.tel}`, label: "고객센터", icon: "phone" as const, ext: true },
    { href: "/hidden-benefit/", label: "제휴 혜택", icon: "gift" as const },
    { href: CONTACT.instagram, label: "인스타그램", icon: "insta" as const, ext: true },
    { href: CONTACT.youtube, label: "유튜브", icon: "youtube" as const, ext: true },
    { href: "/faq/", label: "자주 묻는 질문", icon: "question" as const },
  ];

  return (
    <>
      <div className="absolute right-[14px] bottom-[76px] z-[25] flex flex-col items-center gap-3">
        <button
          onClick={onUp}
          aria-label="맨 위로"
          className={`grid h-12 w-12 place-items-center rounded-full bg-white shadow-[0_4px_14px_rgba(0,0,0,.15)] transition-opacity ${showUp ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          <Icon name="up" />
        </button>
        <button
          ref={btn}
          onClick={() => setOpen(true)}
          aria-label="상담 메뉴 열기"
          aria-expanded={open}
          className="grid h-[54px] w-[54px] place-items-center rounded-full bg-[var(--pink)] text-white shadow-[0_4px_14px_rgba(255,95,126,.4)]"
        >
          <Icon name="headset" size={26} />
        </button>
      </div>

      <div className={`absolute inset-0 z-40 ${open ? "visible" : "invisible"}`} aria-hidden={!open}>
        <div className={`absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} onClick={close} />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="상담 메뉴"
          className={`absolute right-[14px] bottom-[76px] w-[270px] origin-bottom-right rounded-[20px] bg-white p-5 transition-all ${open ? "scale-100 opacity-100" : "translate-y-3 scale-95 opacity-0"}`}
        >
          <button onClick={close} aria-label="닫기" className="iconbtn absolute top-2 right-2 text-[var(--sub)]">
            <Icon name="x" size={18} />
          </button>
          <h3 className="text-lg leading-snug font-bold">
            도움이
            <br />
            <span className="text-[var(--pink)]">필요하신가요?</span>
          </h3>
          <Link
            ref={first}
            href="/mc/"
            onClick={() => setOpen(false)}
            className="mt-3.5 flex items-center justify-between rounded-[14px] bg-[var(--pink)] px-4 py-3.5 leading-tight font-bold text-white"
          >
            <span>
              <small className="block text-xs font-medium opacity-85">나에게 맞는</small>사회자 찾기
            </span>
            <Icon name="right" />
          </Link>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {ops.map((o) =>
              o.ext ? (
                <a key={o.label} href={o.href} target={o.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="flex flex-col items-center gap-1.5 rounded-xl bg-neutral-50 py-3 text-xs text-neutral-700">
                  <Icon name={o.icon} size={22} style={{ color: "var(--pink)" }} />
                  {o.label}
                </a>
              ) : (
                <Link key={o.label} href={o.href} onClick={() => setOpen(false)} className="flex flex-col items-center gap-1.5 rounded-xl bg-neutral-50 py-3 text-center text-xs text-neutral-700">
                  <Icon name={o.icon} size={22} style={{ color: "var(--pink)" }} />
                  {o.label}
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    </>
  );
}
