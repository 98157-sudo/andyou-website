"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import HelpFab from "./HelpFab";
import { icon } from "@/lib/util";

/** 하단 메뉴 대신 자체 하단 버튼을 쓰는 화면(상세·예약) */
const isFullScreen = (p: string) =>
  /^\/mc\/[^/]+\/?$/.test(p) || /^\/category\/[^/]+\/[^/]+\/?$/.test(p) || p.startsWith("/booking/");

const NAV = [
  { href: "/", label: "홈", icon: "home" as const, match: (p: string) => p === "/" },
  { href: "/search/", label: "검색", icon: "usersearch" as const, match: (p: string) => p.startsWith("/search") },
  { href: "/wishlist/", label: "찜", icon: "heartfill" as const, match: (p: string) => p.startsWith("/wishlist") },
  { href: "/my-page/", label: "마이페이지", icon: "user" as const, match: (p: string) => p.startsWith("/my-page") },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const full = isFullScreen(pathname);

  // 화면이 바뀌면 앱 안쪽 스크롤을 맨 위로
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="stage">
      <aside className="intro" aria-label="앤유 소개">
        <Link href="/">
          <img src={icon("logo-andyou.png")} alt="앤유 ANDYOU" width={46} height={40} style={{ objectFit: "contain" }} />
        </Link>
        <p className="eyebrow">ANDYOU · 앤유</p>
        <h1>
          결혼식의 모든 순간,
          <br />
          <em>앤유</em>가 함께합니다.
        </h1>
        <p className="t" style={{ marginTop: 22 }}>
          아직도 친구가 사회보나요?
        </p>
        <p className="t">
          결혼식 사회는 <b>앤유</b>
        </p>
        <p className="t">
          예약 가능 여부 확인까지 딱 3초, 기다림 없는
          <br />
          실시간 사회자 매칭
        </p>
        <p style={{ marginTop: 30, fontSize: 11, color: "rgba(35,23,24,.6)", textAlign: "center" }}>
          날짜, 시간, 장소를 검색해 보세요
        </p>
        <Link className="dsearch" href="/search/" aria-label="날짜, 시간, 장소로 사회자 검색">
          <span>
            <Icon name="cal" size={16} />
            날짜
          </span>
          <span>
            <Icon name="clock" size={16} />
            시간
          </span>
          <span>
            <Icon name="pin" size={16} />
            장소
          </span>
          <i>
            <Icon name="search" size={16} />
          </i>
        </Link>
        <nav className="hashes" style={{ marginTop: 24, display: "flex", gap: 8, flexWrap: "wrap" }} aria-label="빠른 카테고리">
          <Link href="/mc/">#사회자</Link>
          <Link href="/category/song/">#축가</Link>
          <Link href="/category/musical/">#뮤지컬</Link>
          <Link href="/category/dance/">#댄스</Link>
          <Link href="/category/play/">#현악</Link>
        </nav>
        <p style={{ marginTop: 36, fontSize: 11, color: "rgba(35,23,24,.55)" }}>© 2026 앤유 · 결혼식 사회자 매칭 플랫폼</p>
      </aside>

      <div className="app">
        <div
          className="scroll"
          id="app-scroll"
          ref={scrollRef}
          onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 400)}
        >
          {children}
        </div>

        {!full && (
          <>
            <HelpFab showUp={scrolled} onUp={() => scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" })} />
            <nav className="bnav" aria-label="하단 메뉴">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} aria-current={n.match(pathname) ? "page" : undefined}>
                  <Icon name={n.icon} />
                  {n.label}
                </Link>
              ))}
            </nav>
          </>
        )}
      </div>
    </div>
  );
}
