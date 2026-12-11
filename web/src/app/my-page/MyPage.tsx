"use client";
import Link from "next/link";
import { useState } from "react";
import Icon, { type IconName } from "@/components/Icon";
import { cancelReservation, useLikes, useReservations } from "@/lib/store";
import { CONTACT, won } from "@/lib/util";

const MENU: { href: string; label: string; icon: IconName; ext?: boolean }[] = [
  { href: "/reviews/", label: "고객 후기", icon: "doc" },
  { href: "/hidden-benefit/", label: "제휴 혜택", icon: "gift" },
  { href: "/news/", label: "앤유 소식", icon: "megaphone" },
  { href: "/faq/", label: "자주 묻는 질문", icon: "question" },
  { href: CONTACT.kakao, label: "카톡 상담", icon: "chat", ext: true },
  { href: `tel:${CONTACT.tel}`, label: `고객센터 ${CONTACT.tel}`, icon: "phone", ext: true },
];

export default function MyPage() {
  const reservations = useReservations();
  const likes = useLikes();
  const [notice, setNotice] = useState(false);

  return (
    <>
      <header className="topbar px-4">
        <h1>마이페이지</h1>
      </header>

      <section className="px-4 pt-6">
        <h2 className="text-xl leading-snug font-bold">
          로그인하고
          <br />
          예약 현황을 확인하세요
        </h2>
        <div className="mt-5 grid gap-2">
          <button className="btn bg-[#fee500] text-[#191919]" onClick={() => setNotice(true)}>
            <Icon name="chat" size={18} />
            카카오로 시작하기
          </button>
          <button className="btn bg-black text-white" onClick={() => setNotice(true)}>
            Apple로 시작하기
          </button>
        </div>
        {notice && (
          <p role="status" className="mt-3 rounded-xl bg-neutral-50 p-3.5 text-[13px] leading-relaxed text-neutral-700">
            로그인은 다음 단계(서버 연결)에서 열려요. 지금은 찜과 예약 신청 내역이 이 기기에 저장됩니다.
          </p>
        )}
      </section>

      <section className="mt-6 grid grid-cols-2 gap-2 px-4">
        <Link href="/wishlist/" className="rounded-xl bg-neutral-50 p-4">
          <p className="text-[13px] text-[var(--sub)]">찜</p>
          <p className="mt-1 text-xl font-bold">{likes.length}</p>
        </Link>
        <a href="#reservations" className="rounded-xl bg-neutral-50 p-4">
          <p className="text-[13px] text-[var(--sub)]">예약 신청</p>
          <p className="mt-1 text-xl font-bold">{reservations.length}</p>
        </a>
      </section>

      <section id="reservations" className="px-4 pt-8">
        <h3 className="mb-3 text-[17px] font-semibold">예약 신청 내역</h3>
        {reservations.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[var(--line)] py-8 text-center text-sm text-[var(--sub)]">아직 신청한 예약이 없어요.</p>
        ) : (
          <ul className="space-y-3">
            {reservations.map((r) => (
              <li key={r.id} className="rounded-xl border border-[var(--line)] p-4 text-sm">
                <div className="flex items-center justify-between">
                  <b className="text-[15px]">{r.productName}</b>
                  <span className="rounded bg-[var(--pink-50)] px-2 py-0.5 text-xs font-medium text-[var(--pink)]">신청됨</span>
                </div>
                <p className="mt-2 text-[var(--sub)]">
                  {r.date} {r.time} · {r.place}
                  {r.hall && ` ${r.hall}`}
                </p>
                <p className="text-[var(--sub)]">
                  {r.groom.name} ♡ {r.bride.name}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <b>{won(r.total)}</b>
                  <button
                    className="text-[13px] text-[var(--sub)] underline"
                    onClick={() => confirm("이 예약 신청을 삭제할까요?") && cancelReservation(r.id)}
                  >
                    신청 삭제
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <nav className="mt-8 border-t-8 border-neutral-100" aria-label="메뉴">
        {MENU.map((m) => {
          const inner = (
            <>
              <Icon name={m.icon} size={20} style={{ color: "var(--sub)" }} />
              <span className="flex-1">{m.label}</span>
              <Icon name="right" size={18} style={{ color: "var(--mute)" }} />
            </>
          );
          const cls = "flex items-center gap-3 border-b border-[var(--line2)] px-4 py-4 text-[15px]";
          return m.ext ? (
            <a key={m.label} href={m.href} target={m.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className={cls}>
              {inner}
            </a>
          ) : (
            <Link key={m.label} href={m.href} className={cls}>
              {inner}
            </Link>
          );
        })}
      </nav>
      <div className="h-10" />
    </>
  );
}
