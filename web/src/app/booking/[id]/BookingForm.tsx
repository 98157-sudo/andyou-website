"use client";
import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/Icon";
import { TopBar } from "@/components/ui";
import type { Product } from "@/lib/types";
import { addReservation } from "@/lib/store";
import { CONTACT, img, won } from "@/lib/util";

const TIMES = ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00"];
const phoneOk = (v: string) => /^01[016789]-?\d{3,4}-?\d{4}$/.test(v.trim());
const fmtPhone = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  return d.length < 4 ? d : d.length < 8 ? `${d.slice(0, 3)}-${d.slice(3)}` : `${d.slice(0, 3)}-${d.slice(3, d.length - 4)}-${d.slice(-4)}`;
};

export default function BookingForm({ p }: { p: Product }) {
  const [f, setF] = useState({ groom: "", groomPhone: "", bride: "", bridePhone: "", place: "", hall: "", date: "", time: "", memo: "" });
  const [opts, setOpts] = useState<string[]>([]);
  const [agree, setAgree] = useState(false);
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);

  const base = p.discountPrice ?? p.originalPrice;
  const total = base + p.options.filter((o) => opts.includes(o.id)).reduce((s, o) => s + (o.discountPrice ?? o.originalPrice), 0);
  const today = new Date().toISOString().slice(0, 10);

  const errors: Record<string, string> = {};
  if (!f.groom.trim()) errors.groom = "신랑 성함을 입력해 주세요.";
  if (!phoneOk(f.groomPhone)) errors.groomPhone = "연락처를 010-0000-0000 형식으로 입력해 주세요.";
  if (!f.bride.trim()) errors.bride = "신부 성함을 입력해 주세요.";
  if (!phoneOk(f.bridePhone)) errors.bridePhone = "연락처를 010-0000-0000 형식으로 입력해 주세요.";
  if (!f.place.trim()) errors.place = "예식 장소를 입력해 주세요.";
  if (!f.date) errors.date = "예식 날짜를 선택해 주세요.";
  else if (f.date < today) errors.date = "오늘 이후 날짜를 선택해 주세요.";
  if (!f.time) errors.time = "예식 시간을 선택해 주세요.";
  if (!agree) errors.agree = "개인정보 수집·이용에 동의해 주세요.";
  const valid = Object.keys(errors).length === 0;

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: k.endsWith("Phone") ? fmtPhone(e.target.value) : e.target.value });
  const err = (k: string) => (tried && errors[k] ? <p className="err" id={`${k}-err`}>{errors[k]}</p> : null);
  const inv = (k: string) => ({ "aria-invalid": tried && !!errors[k], "aria-describedby": tried && errors[k] ? `${k}-err` : undefined });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!valid) {
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }
    addReservation({
      productId: p.id,
      productName: p.name,
      groom: { name: f.groom.trim(), phone: f.groomPhone },
      bride: { name: f.bride.trim(), phone: f.bridePhone },
      place: f.place.trim(),
      hall: f.hall.trim(),
      date: f.date,
      time: f.time,
      optionIds: opts,
      total,
      memo: f.memo.trim(),
    });
    setDone(true);
    document.getElementById("app-scroll")?.scrollTo({ top: 0 });
  };

  if (done)
    return (
      <>
        <TopBar title="예약 신청 완료" />
        <div className="px-6 pt-14 pb-10 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[var(--pink-50)] text-[var(--pink)]">
            <Icon name="check" size={32} />
          </div>
          <h2 className="mt-5 text-xl font-bold">예약 신청이 저장되었어요</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--sub)]">
            {f.date} {f.time} · {f.place}
            <br />
            {p.name} · {won(total)}
          </p>
          <p className="mt-5 rounded-xl bg-neutral-50 p-4 text-left text-[13px] leading-relaxed text-neutral-700">
            현재 앱은 1단계(미리보기) 버전이라 신청 내용이 이 기기에만 저장되고, 앤유로 전송되지는 않아요. 예약 확정은 카톡 상담이나
            고객센터({CONTACT.tel})로 문의해 주세요.
          </p>
          <div className="mt-6 grid gap-2">
            <a href={CONTACT.kakao} target="_blank" rel="noopener" className="btn bg-[#fee500] text-[#191919]">
              카톡으로 예약 확정하기
            </a>
            <Link href="/my-page/" className="btn btn-line">
              신청 내역 보기
            </Link>
          </div>
        </div>
      </>
    );

  return (
    <form onSubmit={submit} noValidate>
      <TopBar title="예약하기" back={`/`} />

      <div className="flex items-center gap-3 border-b border-[var(--line2)] px-4 py-4">
        <img src={img(p.thumbnail)} alt="" className="h-14 w-14 rounded-lg object-cover" />
        <div className="min-w-0">
          <p className="truncate font-semibold">{p.name}</p>
          <p className="text-sm text-[var(--sub)]">{won(base)}</p>
        </div>
      </div>

      <fieldset className="space-y-4 px-4 pt-6">
        <legend className="mb-3 text-[17px] font-semibold">예약자 정보</legend>
        <div className="grid grid-cols-2 gap-3">
          <div className="field">
            <label htmlFor="groom">신랑 성함</label>
            <input id="groom" className="input" autoComplete="off" value={f.groom} onChange={set("groom")} {...inv("groom")} />
            {err("groom")}
          </div>
          <div className="field">
            <label htmlFor="groomPhone">신랑 연락처</label>
            <input id="groomPhone" className="input" inputMode="tel" placeholder="010-0000-0000" value={f.groomPhone} onChange={set("groomPhone")} {...inv("groomPhone")} />
            {err("groomPhone")}
          </div>
          <div className="field">
            <label htmlFor="bride">신부 성함</label>
            <input id="bride" className="input" autoComplete="off" value={f.bride} onChange={set("bride")} {...inv("bride")} />
            {err("bride")}
          </div>
          <div className="field">
            <label htmlFor="bridePhone">신부 연락처</label>
            <input id="bridePhone" className="input" inputMode="tel" placeholder="010-0000-0000" value={f.bridePhone} onChange={set("bridePhone")} {...inv("bridePhone")} />
            {err("bridePhone")}
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4 px-4 pt-8">
        <legend className="mb-3 text-[17px] font-semibold">예식 정보</legend>
        <div className="field">
          <label htmlFor="place">예식 장소</label>
          <input id="place" className="input" placeholder="예) 더채플앳청담" value={f.place} onChange={set("place")} {...inv("place")} />
          {err("place")}
        </div>
        <div className="field">
          <label htmlFor="hall">홀 이름 (선택)</label>
          <input id="hall" className="input" placeholder="예) 3층 그랜드홀" value={f.hall} onChange={set("hall")} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="field">
            <label htmlFor="date">예식 날짜</label>
            <input id="date" type="date" min={today} className="input" value={f.date} onChange={set("date")} {...inv("date")} />
            {err("date")}
          </div>
          <div className="field">
            <label htmlFor="time">예식 시간</label>
            <select id="time" className="input" value={f.time} onChange={set("time")} {...inv("time")}>
              <option value="">선택</option>
              {TIMES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            {err("time")}
          </div>
        </div>
      </fieldset>

      {p.options.length > 0 && (
        <fieldset className="px-4 pt-8">
          <legend className="mb-3 text-[17px] font-semibold">부가 옵션</legend>
          <div className="space-y-2">
            {p.options.map((o) => {
              const on = opts.includes(o.id);
              return (
                <label key={o.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 ${on ? "border-[var(--pink)] bg-[var(--pink-50)]" : "border-[var(--line)]"}`}>
                  <input type="checkbox" className="h-5 w-5 accent-[var(--pink)]" checked={on} onChange={() => setOpts(on ? opts.filter((x) => x !== o.id) : [...opts, o.id])} />
                  <span className="flex-1 text-sm">{o.name}</span>
                  <span className="text-sm font-medium">+{won(o.discountPrice ?? o.originalPrice)}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      <div className="field px-4 pt-8">
        <label htmlFor="memo" className="!text-[17px] !font-semibold">
          요청 사항 (선택)
        </label>
        <textarea id="memo" className="input" placeholder="예식 진행 순서, 특별히 원하시는 점을 남겨 주세요." value={f.memo} onChange={set("memo")} />
      </div>

      <div className="px-4 pt-6">
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" className="mt-0.5 h-5 w-5 accent-[var(--pink)]" checked={agree} onChange={(e) => setAgree(e.target.checked)} {...inv("agree")} />
          <span>
            예약 상담을 위한 개인정보(성함, 연락처, 예식 정보) 수집·이용에 동의합니다. <span className="text-[var(--pink)]">(필수)</span>
          </span>
        </label>
        {err("agree")}
      </div>

      <div className="h-28" />
      <div className="absolute inset-x-0 bottom-0 z-30 border-t border-[var(--line)] bg-white px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))]">
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-[var(--sub)]">총 금액</span>
          <b className="text-base">{won(total)}</b>
        </div>
        <button type="submit" className="btn btn-pink w-full">
          예약 신청하기
        </button>
      </div>
    </form>
  );
}
