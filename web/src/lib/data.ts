// 데이터 접근 계층.
// 1단계: src/data/seed.json(기존 앱에서 옮겨 온 샘플 데이터)을 읽는다.
// 2단계: 이 파일의 함수 내부만 Supabase 조회로 바꾸면 화면 코드는 그대로 쓸 수 있다.
import seed from "@/data/seed.json";
import type { Benefit, EventItem, Faq, KeywordGroup, Product, ProductType, Review } from "./types";

const products = seed.products as Product[];
const reviews = seed.reviews as Review[];

export const stats = seed.stats;
export const corporate = seed.corporate;

/** URL 경로(/category/xxx)와 상품 종류 매핑 */
export const CATEGORY = {
  song: { type: "SONG", title: "축가", sub: "두 분의 시작에 어울리는 단 한 곡" },
  musical: { type: "MUSICAL_WEDDING", title: "뮤지컬 웨딩", sub: "잊지 못할 무대 같은 결혼식" },
  play: { type: "INSTRUMENT", title: "연주", sub: "공간을 채우는 라이브 선율" },
  dance: { type: "DANCE", title: "댄스", sub: "축하의 순간을 더 특별하게" },
  firstbirthday: { type: "FIRST_BIRTHDAY", title: "돌잔치", sub: "아이의 첫 생일을 더 특별하게" },
} as const satisfies Record<string, { type: ProductType; title: string; sub: string }>;
export type CategorySlug = keyof typeof CATEGORY;

export function slugOf(type: ProductType): string {
  if (type === "MC") return "mc";
  return (Object.keys(CATEGORY) as CategorySlug[]).find((k) => CATEGORY[k].type === type) ?? "mc";
}

/** 상품 상세 페이지 경로 */
export function productHref(p: Pick<Product, "id" | "type">): string {
  return p.type === "MC" ? `/mc/${p.id}` : `/category/${slugOf(p.type)}/${p.id}`;
}

export function getProducts(type?: ProductType): Product[] {
  return type ? products.filter((p) => p.type === type) : products;
}
export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
export function getPopularMcs(): Product[] {
  return seed.popularMcIds.map((id) => getProduct(id)).filter((p): p is Product => !!p);
}
export function getPromotions(): Product[] {
  return seed.promotionIds.map((id) => getProduct(id)).filter((p): p is Product => !!p);
}
export function getKeywordGroups(type: ProductType): KeywordGroup[] {
  return (seed.keywordGroups as KeywordGroup[]).filter((g) => g.type === type);
}

export function getReviews(productId?: string): Review[] {
  return productId ? reviews.filter((r) => r.productId === productId) : reviews;
}

export function getEvents(): EventItem[] {
  return seed.events as EventItem[];
}
export function getEvent(id: string) {
  return getEvents().find((e) => e.id === id);
}
export function getBenefits(): Benefit[] {
  return seed.benefits as Benefit[];
}
export function getBenefit(id: string) {
  return getBenefits().find((b) => b.id === id);
}
export const benefitCategories = seed.benefitCategories;

export function getFaqs(category?: Faq["category"]): Faq[] {
  const all = seed.faqs as Faq[];
  return category ? all.filter((f) => f.category === category) : all;
}

/** 실제 판매가(할인가가 있으면 할인가) */
export const salePrice = (p: { originalPrice: number; discountPrice: number | null }) =>
  p.discountPrice ?? p.originalPrice;
