// 이미지는 1단계에서 기존 앱 서버의 파일을 그대로 쓴다. 2단계에서 Supabase Storage 주소로 바꾼다.
const FILE_BASE = "https://andyoumc.com/backend-api/v1/upload";
export const img = (id: string, size: "thumbnail" | "file" = "thumbnail") => `${FILE_BASE}/${id}/${size}`;
export const icon = (path: string) => `https://andyoumc.com/icons/${path}`;

export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
export const pct = (orig: number, sale: number) => Math.round((1 - sale / orig) * 100);
export const date = (iso: string) => iso.slice(0, 10).replaceAll("-", ".");

/** 정적 파일 경로에 basePath를 붙인다(next/link가 아닌 곳에서 사용) */
export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;

export const CONTACT = {
  tel: "1555-2431",
  kakao: "https://pf.kakao.com/_fNJlxj",
  instagram: "https://www.instagram.com/ANDYOU_MC/",
  youtube: "https://www.youtube.com/channel/UCuQwqGuOGqUVFpeeNDWsGAg",
  blog: "https://blog.naver.com/nu0486/",
  mcApply: "https://forms.gle/9EZ7FoM5W82nu7BE6",
  adInquiry: "https://forms.gle/g67yvA39hhiyeVxUA",
};
