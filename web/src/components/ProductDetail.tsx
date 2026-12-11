import Link from "next/link";
import type { Product } from "@/lib/types";
import { getReviews } from "@/lib/data";
import { CONTACT, date, img } from "@/lib/util";
import Carousel from "./Carousel";
import Icon from "./Icon";
import { Heart, Price, Tags, TopBar } from "./ui";
import Expandable from "./Expandable";

const INFO: [keyof Product["info"], string][] = [
  ["composition", "구성"],
  ["duration", "진행 시간"],
  ["preMeeting", "사전 미팅"],
  ["rehearsal", "리허설"],
  ["optionAddition", "옵션 추가"],
  ["serviceArea", "서비스 지역"],
];

function youtubeId(url: string | null) {
  if (!url) return null;
  const m = url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

export default function ProductDetail({ p, back }: { p: Product; back: string }) {
  const reviews = getReviews(p.id);
  const photos = [p.thumbnail, ...p.images.filter((i) => i !== p.thumbnail)];
  const yt = youtubeId(p.youtubeUrl);
  const info = INFO.filter(([k]) => p.info[k]);
  const isMc = p.type === "MC";

  return (
    <>
      <TopBar title={p.name} back={back} />
      <Carousel slides={photos.map((id, i) => ({ src: img(id, i ? "file" : "thumbnail"), alt: `${p.name} 사진 ${i + 1}` }))} counter />

      <section className="px-4 pt-5 pb-6">
        <h2 className="text-[22px] font-bold">
          {p.name}
          {p.reviewCount > 0 && <span className="ml-1 text-base font-normal text-[var(--sub)]">({p.reviewCount})</span>}
        </h2>
        <p className="mt-1 text-[15px] whitespace-pre-line text-neutral-700">{p.description}</p>
        <Tags names={p.keywords.map((k) => k.name)} max={10} />
        <div className="text-lg">
          <Price original={p.originalPrice} discount={p.discountPrice} />
        </div>
      </section>

      {isMc && (
        <a
          href={`https://search.naver.com/search.naver?query=${encodeURIComponent(`앤유 ${p.name}`)}`}
          target="_blank"
          rel="noopener"
          className="mx-4 flex items-center justify-between rounded-xl border border-[var(--line)] px-4 py-3 text-sm"
        >
          <span>
            <b className="text-[#03c75a]">N</b> 블로그 후기 보기
          </span>
          <Icon name="ext" size={16} />
        </a>
      )}

      {yt && (
        <section className="mt-6 px-4">
          <h3 className="mb-3 text-[17px] font-semibold">진행 영상</h3>
          <div className="aspect-video overflow-hidden rounded-xl bg-black">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${yt}`}
              title={`${p.name} 진행 영상`}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
          {p.playlistUrl && (
            <a href={p.playlistUrl} target="_blank" rel="noopener" className="btn btn-line mt-3 w-full text-[15px]">
              <Icon name="youtube" size={18} />
              진행 영상 더보기
            </a>
          )}
        </section>
      )}

      <div className="mt-6 h-2 bg-neutral-100" />

      <section className="px-4 py-6">
        <h3 className="mb-3 text-[17px] font-semibold">상품 기본 정보</h3>
        {info.length ? (
          <dl className="divide-y divide-[var(--line2)] text-sm">
            {info.map(([k, label]) => (
              <div key={k} className="grid grid-cols-[84px_1fr] gap-3 py-3">
                <dt className="text-[var(--sub)]">{label}</dt>
                <dd className="whitespace-pre-line">{p.info[k]}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="rounded-xl bg-neutral-50 p-4 text-sm text-[var(--sub)]">
            구성·진행 시간·서비스 지역 등 자세한 내용은 상담으로 안내해 드려요.
          </p>
        )}
        {p.options.length > 0 && (
          <>
            <h4 className="mt-5 mb-2 text-[15px] font-semibold">부가 옵션</h4>
            <ul className="space-y-2 text-sm">
              {p.options.map((o) => (
                <li key={o.id} className="flex justify-between rounded-lg bg-neutral-50 px-3 py-2.5">
                  <span>{o.name}</span>
                  <span className="font-medium">+{(o.discountPrice ?? o.originalPrice).toLocaleString()}원</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <div className="h-2 bg-neutral-100" />

      <section className="px-4 py-6">
        <h3 className="mb-1 text-[17px] font-semibold">
          고객후기 <span className="text-[var(--pink)]">{reviews.length || p.reviewCount}</span>
        </h3>
        {reviews.length === 0 ? (
          <p className="py-6 text-center text-sm text-[var(--sub)]">
            {p.reviewCount > 0 ? "후기는 곧 이 앱에서도 보실 수 있어요." : "아직 등록된 후기가 없어요."}
          </p>
        ) : (
          <ul className="divide-y divide-[var(--line2)]">
            {reviews.map((r) => (
              <li key={r.id} className="py-5">
                <div className="flex items-center justify-between text-sm">
                  <b>{r.author}</b>
                  <span className="text-xs text-[var(--mute)]">{date(r.createdAt)}</span>
                </div>
                {r.images.length > 0 && (
                  <div className="noscroll mt-3 flex gap-2 overflow-x-auto">
                    {r.images.map((id) => (
                      <img key={id} src={img(id)} alt="" loading="lazy" className="h-24 w-24 flex-none rounded-lg object-cover" />
                    ))}
                  </div>
                )}
                <Expandable text={r.content} />
                {r.reply && (
                  <div className="mt-3 rounded-xl bg-neutral-50 p-3.5 text-sm">
                    <b className="text-[13px]">↳ {r.reply.name} 사회자</b>
                    <Expandable text={r.reply.content} lines={3} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="px-4 pb-28 text-xs text-[var(--mute)]">
        궁금한 점은 <a href={CONTACT.kakao} target="_blank" rel="noopener" className="underline">카톡 상담</a> 또는 {CONTACT.tel}로 문의해 주세요.
      </p>

      {/* 하단 고정 예약 바 */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-[var(--line)] bg-white px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))]">
        <div className="grid h-12 w-12 place-items-center rounded-[10px] border border-[var(--line)]">
          <Heart id={p.id} name={p.name} />
        </div>
        <Link href={`/booking/${p.id}/`} className="btn btn-pink flex-1">
          바로 예약하기
        </Link>
      </div>
    </>
  );
}
