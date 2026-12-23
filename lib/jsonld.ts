import { SITE_URL, SITE_NAME, UPDATED, ogKey } from './site';

// 업체 블록(LegalService·Organization)은 넣지 않는다 — 이 사이트는 법률사무소가 아니다
export const webSiteJsonLd = () => ({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: SITE_NAME, url: `${SITE_URL}/`, inLanguage: 'ko' });
// 키워드 페이지·목록 — 수정일만(게시일 없음, §5-0·§5-4)
export const webPageJsonLd = (o: { name: string; description: string; path: string }) => ({ '@context': 'https://schema.org', '@type': 'WebPage', name: o.name, description: o.description, url: `${SITE_URL}${o.path}`, dateModified: UPDATED, inLanguage: 'ko', isPartOf: { '@id': `${SITE_URL}/#website` } });
export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })) });
export const faqJsonLd = (faqs: { q: string; a: string }[]) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
export const itemListJsonLd = (items: { name: string; path: string }[]) => ({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}${it.path}`, name: it.name, image: `${SITE_URL}/og/${encodeURIComponent(ogKey(it.path))}.jpg` })) });
