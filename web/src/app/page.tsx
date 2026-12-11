import Link from "next/link";
import Carousel from "@/components/Carousel";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import { MiniCard, RowCard } from "@/components/cards";
import { SectionHead } from "@/components/ui";
import {
  benefitCategories,
  getBenefits,
  getEvents,
  getPopularMcs,
  getProducts,
  getPromotions,
  getReviews,
  stats,
} from "@/lib/data";
import { CONTACT, icon, img } from "@/lib/util";

const MENU = [
  { href: "/mc/", label: "사회자", icon: "host" },
  { href: "/category/song/", label: "축가", icon: "song" },
  { href: "/hidden-benefit/", label: "제휴혜택", icon: "hidden" },
  { href: "/category/musical/", label: "뮤지컬", icon: "musical" },
  { href: "/reviews/", label: "후기", icon: "review" },
  { href: "/category/dance/", label: "댄스", icon: "dance" },
  { href: "/category/play/", label: "연주", icon: "play" },
  { href: "/category/firstbirthday/", label: "돌잔치", icon: "firstbirthday" },
  { href: "/corporate/", label: "행사문의", icon: "inquiry" },
  { href: "/news/", label: "소식", icon: "news" },
];

export default function Home() {
  const events = getEvents();
  const popular = getPopularMcs();
  const promo = getPromotions();
  const song = getProducts("SONG");
  const musical = getProducts("MUSICAL_WEDDING");
  const play = getProducts("INSTRUMENT");
  const dance = getProducts("DANCE");
  const benefits = getBenefits();
  const reviews = getReviews().filter((r) => r.images.length).slice(0, 8);

  return (
    <>
      <header className="flex h-14 items-center justify-between px-4">
        <h1>
          <img src={icon("logo-andyou.png")} alt="앤유 ANDYOU" className="h-7 w-auto" />
        </h1>
        <Link href="/search/" className="iconbtn" aria-label="사회자 검색">
          <Icon name="search" size={22} />
        </Link>
      </header>

      {/* LIVE 예약 현황 */}
      <Link href="/reviews/" className="mx-4 flex items-center gap-2 rounded-xl bg-[var(--lav)] px-3.5 py-2.5 text-[13px]">
        <img src={icon("live-graph.svg")} alt="" className="h-5 w-5" />
        <b className="text-[var(--violet)]">LIVE</b>
        <span className="flex-1 truncate">
          누적 예약 <b>{stats.totalReservations.toLocaleString()}</b>건 · 오늘 <b>{stats.today}</b>건 예약
        </span>
        <Icon name="right" size={16} />
      </Link>

      {/* 이벤트 배너 */}
      <section className="mt-4 px-4" aria-label="이벤트">
        <Carousel
          slides={events.map((e) => ({ src: img(e.thumbnail, "file"), alt: e.title, href: `/news/${e.id}/` }))}
          ratio="16 / 9"
          rounded={12}
          autoplay
          counter
        />
      </section>

      {/* 10개 메뉴 */}
      <nav className="mt-5 grid grid-cols-5 gap-y-4 px-2" aria-label="카테고리">
        {MENU.map((m) => (
          <Link key={m.label} href={m.href} className="flex flex-col items-center gap-1.5 text-xs text-neutral-700">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-neutral-50">
              <img src={icon(`category/${m.icon}.svg`)} alt="" className="h-8 w-8" />
            </span>
            {m.label}
          </Link>
        ))}
      </nav>

      {/* 사회자 찾기 CTA */}
      <Link
        href="/search/"
        className="mx-4 mt-6 flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#ff5f7e] to-[#ff8a9f] px-5 py-4 text-white"
      >
        <span>
          <small className="block text-xs opacity-90">날짜·장소·스타일로</small>
          <b className="text-[17px]">나에게 맞는 사회자 찾기</b>
        </span>
        <Icon name="right" />
      </Link>

      <section className="mt-9">
        <SectionHead title="인기 사회자 TOP" sub="예약이 가장 많은 사회자예요" href="/mc/" />
        <div className="hs noscroll">
          {popular.map((p, i) => (
            <MiniCard key={p.id} p={p} rank={i} />
          ))}
        </div>
      </section>

      {promo.length > 0 && (
        <section className="mt-9">
          <SectionHead title="지금 할인 중" sub="기간 한정 특가 상품" />
          <div className="hs noscroll">
            {promo.map((p) => (
              <MiniCard key={p.id} p={p} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-9">
        <SectionHead title="축가" sub="두 분의 시작에 어울리는 단 한 곡" href="/category/song/" />
        <div className="hs noscroll">
          {song.map((p) => (
            <MiniCard key={p.id} p={p} width={120} />
          ))}
        </div>
      </section>

      <section className="mt-9">
        <SectionHead title="뮤지컬 웨딩" sub="잊지 못할 무대 같은 결혼식" href="/category/musical/" />
        <div className="divide-y divide-[var(--line2)] px-4">
          {musical.map((p) => (
            <RowCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section className="mt-9">
        <SectionHead title="연주 · 댄스" sub="식장을 채우는 특별한 순간" href="/category/play/" />
        <div className="hs noscroll">
          {[...play, ...dance].map((p) => (
            <MiniCard key={p.id} p={p} width={150} />
          ))}
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="mt-9">
          <SectionHead title="생생한 고객 후기" sub="앤유와 함께한 신랑신부님 이야기" href="/reviews/" />
          <div className="hs noscroll">
            {reviews.map((r) => (
              <Link key={r.id} href="/reviews/" className="w-[220px] overflow-hidden rounded-xl border border-[var(--line)]">
                <img src={img(r.images[0])} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <div className="p-3">
                  <p className="line-clamp-3 text-[13px] leading-snug">{r.content}</p>
                  <p className="mt-2 text-xs text-[var(--sub)]">{r.author}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-9">
        <SectionHead title="앤유 고객만의 제휴 혜택" sub={`${benefitCategories.map((c) => c.name).slice(0, 4).join("·")} 등`} href="/hidden-benefit/" />
        <div className="hs noscroll">
          {benefits.map((b) => (
            <Link key={b.id} href={`/hidden-benefit/${b.id}/`} className="w-[150px]">
              <div className="thumb">
                <img src={img(b.thumbnail)} alt="" loading="lazy" />
              </div>
              <span className="cat mt-2">{b.category}</span>
              <div className="mt-1 truncate text-sm font-semibold">{b.title}</div>
              <p className="truncate text-xs text-[var(--sub)]">{b.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-4 mt-9 rounded-2xl bg-[var(--pink-50)] p-5">
        <h2 className="text-[17px] font-semibold">상담이 필요하신가요?</h2>
        <p className="mt-1 text-sm text-[var(--sub)]">예식 일정만 알려주시면 가능한 사회자를 바로 안내해 드려요.</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <a href={CONTACT.kakao} target="_blank" rel="noopener" className="btn bg-[#fee500] text-[15px] text-[#191919]">
            <Icon name="chat" size={18} />
            카톡 상담
          </a>
          <a href={`tel:${CONTACT.tel}`} className="btn btn-line text-[15px]">
            <Icon name="phone" size={18} />
            {CONTACT.tel}
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
