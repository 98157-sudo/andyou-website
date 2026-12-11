// 앱 전체에서 쓰는 데이터 타입. 2단계에서 Supabase 테이블 구조와 1:1로 맞춘다.

export type ProductType = "MC" | "SONG" | "MUSICAL_WEDDING" | "INSTRUMENT" | "DANCE" | "FIRST_BIRTHDAY";

export interface Keyword {
  id: string;
  name: string;
  groupId: string;
}

export interface ProductOption {
  id: string;
  name: string;
  originalPrice: number;
  discountPrice: number | null;
}

export interface Product {
  id: string;
  type: ProductType;
  name: string;
  description: string;
  originalPrice: number;
  discountPrice: number | null;
  themayPrice: number | null;
  thumbnail: string;
  images: string[];
  youtubeUrl: string | null;
  playlistUrl: string | null;
  info: {
    composition: string | null;
    duration: string | null;
    preMeeting: string | null;
    rehearsal: string | null;
    optionAddition: string | null;
    serviceArea: string | null;
  };
  options: ProductOption[];
  keywords: Keyword[];
  reviewCount: number;
  popularRank: number | null;
  hasDetail: boolean;
  createdAt: string;
}

export interface KeywordGroup {
  id: string;
  name: string;
  type: ProductType;
  children: { id: string; name: string }[];
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  content: string;
  images: string[];
  reply: { name: string; content: string } | null;
  createdAt: string;
}

export interface EventItem {
  id: string;
  title: string;
  subtitle: string;
  thumbnail: string;
  images: string[];
  createdAt: string;
}

export interface Benefit {
  id: string;
  categoryId: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  thumbnail: string;
  chatUrl: string | null;
  isNew: boolean;
}

export interface Faq {
  id: string;
  category: "PRODUCT" | "REVIEW" | "MY_PAGE" | "CORPORATE_EVENT";
  question: string;
  answer: string;
}
