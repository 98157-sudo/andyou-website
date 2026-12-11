import Link from "next/link";

export default function NotFound() {
  return (
    <div className="empty pt-32">
      <p className="text-4xl">🙈</p>
      <p className="mt-4 font-semibold text-[var(--ink)]">페이지를 찾을 수 없어요</p>
      <Link href="/" className="btn btn-pink mt-6 px-8">
        홈으로
      </Link>
    </div>
  );
}
