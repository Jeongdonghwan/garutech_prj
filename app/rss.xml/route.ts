// out/rss.xml — 글 없는 사이트 표준(site-launch): 페이지 본문 전체
import { SITE_URL, SITE_NAME, UPDATED } from '../../lib/site';
import { PAGES, doc, enc, titleOf } from '../../lib/pages';

export const dynamic = 'force-static';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function GET() {
  const items = PAGES.map((P) => {
    const d = doc(P), link = `${SITE_URL}${enc(P.path)}`;
    const body = [d.lead, `${P.kw} 핵심 요약`, d.summary, ...d.facts.map(([k, v]) => `${k}: ${v}`), ...d.sections.flatMap((x) => [x.h, ...x.p]), ...d.faq.flatMap((x) => [x.q, x.a])].join('\n');
    return `<item><title>${esc(titleOf(P))}</title><link>${link}</link><description>${esc(body)}</description><guid isPermaLink="true">${link}</guid><pubDate>${new Date(`${UPDATED}T09:00:00+09:00`).toUTCString()}</pubDate></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(SITE_NAME)}</title><link>${SITE_URL}/</link><description>${esc('진주 개인회생·개인파산 신청자격·절차·준비서류·관할 법원')}</description><language>ko</language>\n${items.join('\n')}\n</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
