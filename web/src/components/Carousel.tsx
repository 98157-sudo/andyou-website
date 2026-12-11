"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface Slide {
  src: string;
  alt: string;
  href?: string;
}

/** 스와이프 캐러셀(스크롤 스냅) + 점 표시, autoplay 선택 */
export default function Carousel({
  slides,
  ratio = "1 / 1",
  autoplay = false,
  rounded = 0,
  counter = false,
}: {
  slides: Slide[];
  ratio?: string;
  autoplay?: boolean;
  rounded?: number;
  counter?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!autoplay || paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      const el = ref.current;
      if (!el) return;
      const next = (Math.round(el.scrollLeft / el.clientWidth) + 1) % slides.length;
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    }, 4000);
    return () => clearInterval(t);
  }, [autoplay, paused, slides.length]);

  return (
    <div
      className="relative overflow-hidden"
      style={{ borderRadius: rounded }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div
        ref={ref}
        className="noscroll flex snap-x snap-mandatory overflow-x-auto"
        onScroll={(e) => setIdx(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {slides.map((s, i) => {
          const im = <img src={s.src} alt={s.alt} loading={i ? "lazy" : "eager"} className="h-full w-full object-cover" />;
          return (
            <div
              key={s.src + i}
              className="w-full flex-none snap-start bg-neutral-100"
              style={{ aspectRatio: ratio }}
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${slides.length}`}
            >
              {s.href ? (
                <Link href={s.href} className="block h-full">
                  {im}
                </Link>
              ) : (
                im
              )}
            </div>
          );
        })}
      </div>
      {slides.length > 1 &&
        (counter ? (
          <span className="absolute right-3 bottom-3 rounded-full bg-black/45 px-2.5 py-0.5 text-xs text-white">
            {idx + 1} / {slides.length}
          </span>
        ) : (
          <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1.5" aria-hidden="true">
            {slides.map((s, i) => (
              <span key={i} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-4 bg-white" : "w-1.5 bg-white/55"}`} />
            ))}
          </div>
        ))}
    </div>
  );
}
