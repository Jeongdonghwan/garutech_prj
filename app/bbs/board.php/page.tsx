// 예전 게시판 주소(/bbs/board.php?bo_table=sample) — 글 목록(허브): 링크 + 묶음마다 요약 몇 줄
import type { Metadata } from 'next';
import { Crumbs, JsonLd } from '../../../components/Common';
import { PAGES, doc, enc } from '../../../lib/pages';
import { SITE_URL, SITE_NAME, LIST, UPDATED, BRAND, shareMeta } from '../../../lib/site';
import { webPageJsonLd, breadcrumbJsonLd, itemListJsonLd } from '../../../lib/jsonld';
import HUB from '../../../content/hub.json';

const title = BRAND && `${HUB.title} | ${BRAND}`.length <= 40 ? `${HUB.title} | ${BRAND}` : HUB.title;
const url = `${SITE_URL}${LIST}`;
export const metadata: Metadata = { title, description: HUB.desc, keywords: HUB.keywords, alternates: { canonical: url }, ...shareMeta(LIST, HUB.h1, { title, description: HUB.desc, url }) };

export default function Page() {
  const crumbs = [{ name: SITE_NAME, path: '/' }, { name: HUB.h1, path: LIST }];
  return (
    <main className="kw">
      <JsonLd data={[webPageJsonLd({ name: title, description: HUB.desc, path: LIST }), breadcrumbJsonLd(crumbs), itemListJsonLd(PAGES.map((x) => ({ name: `${x.kw} ${doc(x).h1sub}`, path: enc(x.path) })))]} />
      <header className="ptop"><div className="w">
        <Crumbs items={crumbs} />
        <p className="cat">글 목록</p>
        <h1><span>{HUB.h1}</span>{' '}<span className="hero-sub">{HUB.h1sub}</span></h1>
        <p className="lead">{HUB.lead}</p>
        <p className="mod">최종 수정 <time dateTime={UPDATED}>0000-00-00</time></p>
      </div></header>
      <div className="w" style={{ padding: '56px 0 90px' }}>
        {(['개인회생', '개인파산'] as const).map((g) => (
          <section key={g} style={{ marginBottom: 64 }}>
            <div className="sh"><i>{g === '개인회생' ? '01' : '02'}</i><h2>진주 {g}</h2><p>{HUB.groups[g]}</p></div>
            <ul className="rows">{PAGES.filter((x) => x.group === g).map((x) => (
              <li key={x.key}><a href={enc(x.path)}><span className="n">{x.cat}</span><b>{x.kw}</b><span className="s">{doc(x).h1sub} — {doc(x).desc}</span><span className="go" aria-hidden="true">→</span></a></li>
            ))}</ul>
          </section>
        ))}
      </div>
    </main>
  );
}
