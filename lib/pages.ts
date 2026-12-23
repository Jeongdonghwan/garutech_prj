// 페이지 목록 — 주소는 네이버에 남아 있는 예전 주소 글자 그대로. 본문은 content/<key>.json (글마다 새로 쓴 것, §5-7)
import { readFileSync } from 'fs';
import { join } from 'path';
import { LIST, kwTitle } from './site';

export type Doc = {
  h1sub: string; desc: string; lead: string; summary: string;
  facts: [string, string][];                       // 정보 칸 4개
  sections: { h: string; p: string[]; list?: string[] }[];          // 번호 절 6 + 질문형 절 1~2
  table?: { cap: string; head: string[]; rows: string[][] };
  faq: { q: string; a: string }[];
  quick: string[];                                 // 옆 칸 "바로 확인" 사실 2줄
  sources: { name: string; url: string }[];        // 출처(공식 자료)
  asOf: string;                                    // 자료 기준일
};
export type Page = { key: string; path: string; kw: string; cat: string; menu: string; group: '개인회생' | '개인파산'; photos: number[] };

// 키워드는 머천트 규칙에 맞춘다: 금액을 적는 '비용' 글은 두지 않는다(cpa_prj 와 같음). photos = public/img/law-N.webp 번호 3장(위·본문 2)
export const PAGES: Page[] = [
  { key: 'news', path: '/news', kw: '진주 개인회생 신청자격', cat: '개인회생 · 자격', menu: '개인회생 신청자격', group: '개인회생', photos: [3, 6, 7] },
  { key: 'shop', path: '/shop/', kw: '진주 개인회생 절차', cat: '개인회생 · 절차', menu: '개인회생 절차', group: '개인회생', photos: [1, 5, 2] },
  { key: 'connect', path: '/bbs/current_connect.php', kw: '진주 개인회생 법원', cat: '개인회생 · 법원', menu: '관할 법원', group: '개인회생', photos: [8, 1, 3] },
  { key: 'review', path: '/law/진주개인회생-후기/', kw: '진주 개인회생 후기', cat: '개인회생 · 후기', menu: '개인회생 후기', group: '개인회생', photos: [7, 2, 5] },
  { key: 'bk-qual', path: '/bankrupt/진주개인파산-자격/', kw: '진주 개인파산 자격', cat: '개인파산 · 자격', menu: '개인파산 자격', group: '개인파산', photos: [6, 3, 1] },
  { key: 'bk-consult', path: '/bankrupt/진주개인파산-상담/', kw: '진주 개인파산 상담', cat: '개인파산 · 상담', menu: '개인파산 상담', group: '개인파산', photos: [2, 7, 6] },
  { key: 'bk-docs', path: '/bankrupt/진주개인파산-준비서류/', kw: '진주 개인파산 준비서류', cat: '개인파산 · 서류', menu: '개인파산 준비서류', group: '개인파산', photos: [5, 1, 7] },
];
export const PHOTO_ALT: Record<number, string> = { 1: '서류에 서명하는 손', 2: '책상에서 서류를 함께 검토하는 모습', 3: '계산기와 안경, 동전이 놓인 책상', 5: '서류에 서명하는 만년필', 6: '지갑에서 지폐를 꺼내는 손', 7: '수첩에 내용을 적는 손', 8: '법원 건물 외벽의 법원 표지' };
export const PRIVACY = '/content/privacy';
export const ALL_PATHS = [LIST, ...PAGES.map((p) => p.path), PRIVACY];
export const enc = (p: string) => encodeURI(p);   // 링크·canonical 용(한글 → %)
export const byKey = (k: string) => PAGES.find((p) => p.key === k)!;
export const bySlug = (top: string, slug: string) => PAGES.find((p) => p.path === `/${top}/${slug}/`);
const cache: Record<string, Doc> = {};
export const doc = (P: Page): Doc => cache[P.key] ||= JSON.parse(readFileSync(join(process.cwd(), 'content', `${P.key}.json`), 'utf8'));
export const titleOf = (P: Page) => kwTitle(P.kw, doc(P).h1sub);
