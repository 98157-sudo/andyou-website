// 기존 앤유 앱(andyoumc.com) 공개 API 응답을 새 앱의 샘플 데이터(src/data/seed.json)로 변환한다.
// 사용법: node scripts/build-seed.mjs <API 응답 JSON이 저장된 폴더>
// 폴더에 없는 파일(예: 일부 상품의 상세 정보)은 비워 둔다.
// 2단계(Supabase)에서는 이 데이터를 DB 초기값으로 넣는다.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const dir = process.argv[2];
if (!dir) {
  console.error("사용법: node scripts/build-seed.mjs <폴더>");
  process.exit(1);
}

async function load(name) {
  const file = path.join(dir, name);
  if (!existsSync(file)) return null;
  const json = JSON.parse(await readFile(file, "utf8"));
  return json.data;
}
const list = (d) => (d && Array.isArray(d.data) ? d.data : d ?? []);

const TYPE_FILES = {
  MC: "products_MC.json",
  SONG: "products_SONG.json",
  MUSICAL_WEDDING: "p_MUSICAL_WEDDING.json",
  INSTRUMENT: "p_INSTRUMENT.json",
  DANCE: "products_DANCE.json",
};
// 받아 둔 상품 상세 / 상품별 후기
const DETAILS = {
  "aebef5df-e586-4810-bf78-5a4e315d88a0": "mc_detail.json",
  "c4a1a672-eece-46f1-9193-8b5ff3332db5": "firstbirthday.json",
};
const PRODUCT_REVIEWS = { "aebef5df-e586-4810-bf78-5a4e315d88a0": "mc_reviews.json" };

const kw = (k) => ({ id: k.id, name: k.name, groupId: k.parentId });

function product(p, d) {
  d = d ?? {};
  return {
    id: p.id,
    type: p.type,
    name: p.name,
    description: p.description ?? "",
    originalPrice: p.originalPrice,
    discountPrice: p.discountPrice ?? null,
    themayPrice: p.themayDiscountPrice ?? null,
    thumbnail: p.thumbnailFileId,
    images: d.detailFileIds ?? [],
    youtubeUrl: d.youtubeUrl ?? null,
    playlistUrl: d.youtubePlaylistUrl ?? null,
    info: {
      composition: d.composition ?? null,
      duration: d.duration ?? null,
      preMeeting: d.preMeeting ?? null,
      rehearsal: d.rehearsal ?? null,
      optionAddition: d.optionAddition ?? null,
      serviceArea: d.serviceArea ?? null,
    },
    options: (d.options ?? []).map((o) => ({
      id: o.id,
      name: o.name,
      originalPrice: o.originalPrice,
      discountPrice: o.discountPrice ?? null,
    })),
    keywords: (p.keywords ?? []).map(kw),
    reviewCount: p.reviewCount ?? 0,
    popularRank: p.popularRank ?? null,
    hasDetail: !!d.id,
    createdAt: p.createdAt,
  };
}

function review(r, productId) {
  return {
    id: r.id,
    productId: r.product?.id ?? productId,
    author: r.authorDisplayName,
    content: r.content,
    images: r.imageFileIds ?? [],
    reply: r.hostFeedback ? { name: r.hostFeedback.hostDisplayName, content: r.hostFeedback.content } : null,
    createdAt: r.createdAt,
  };
}

const products = [];
const reviews = new Map();
for (const [type, file] of Object.entries(TYPE_FILES)) {
  for (const p of list(await load(file))) {
    const detail = DETAILS[p.id] ? await load(DETAILS[p.id]) : null;
    products.push(product(p, detail));
    if (PRODUCT_REVIEWS[p.id]) {
      for (const r of list(await load(PRODUCT_REVIEWS[p.id]))) reviews.set(r.id, review(r, p.id));
    }
  }
}
const fb = await load("firstbirthday.json");
if (fb) products.push(product(fb, fb));
for (const r of list(await load("reviews.json"))) reviews.set(r.id, review(r));

// 키워드 그룹(필터용)
const groups = list(await load("keywords_all.json")).map((g) => ({
  id: g.id,
  name: g.name,
  type: g.type,
  children: (g.children ?? []).map((c) => ({ id: c.id, name: c.name })),
}));

const home = (await load("home.json")) ?? {};
const stats = (await load("stats.json")) ?? {};
const corp = (await load("corporate.json")) ?? {};

const seed = {
  generatedAt: new Date().toISOString(),
  stats: { totalReservations: stats.totalReservationCount ?? 0, today: stats.todayReservationCount ?? 0 },
  popularMcIds: (home.popularHosts ?? []).map((h) => h.productId),
  promotionIds: list(await load("p_promotion.json")).map((p) => p.id),
  products,
  keywordGroups: groups,
  reviews: [...reviews.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  events: list(await load("events.json")).map((e) => ({
    id: e.id,
    title: e.title,
    subtitle: e.subtitle,
    thumbnail: e.thumbnailFileId,
    images: e.detailFileIds ?? [],
    createdAt: e.createdAt,
  })),
  benefitCategories: list(await load("benefit_cats.json")).map((c) => ({ id: c.id, name: c.name })),
  benefits: list(await load("benefits.json")).map((b) => ({
    id: b.id,
    categoryId: b.categoryId,
    category: b.categoryName,
    title: b.title,
    subtitle: b.subtitle,
    description: b.description,
    thumbnail: b.thumbnailFileId,
    chatUrl: b.openChatUrl ?? null,
    isNew: !!b.isNew,
  })),
  faqs: list(await load("faqs.json")).map((f) => ({
    id: f.id,
    category: f.category,
    question: f.question,
    answer: f.answer,
  })),
  corporate: {
    title: corp.title ?? "",
    summary: corp.summary ?? "",
    introduction: corp.introduction ?? "",
    main: corp.mainFileId ?? null,
    images: corp.detailFileIds ?? [],
  },
};

const out = new URL("../src/data/", import.meta.url);
await mkdir(out, { recursive: true });
await writeFile(new URL("seed.json", out), JSON.stringify(seed));
console.log(
  `products ${products.length} (detail ${products.filter((p) => p.hasDetail).length}), reviews ${seed.reviews.length}, events ${seed.events.length}, benefits ${seed.benefits.length}, faqs ${seed.faqs.length}, keywordGroups ${groups.length}`,
);
