// 키워드 페이지 — 레이 구조: 분류 줄 → h1(키워드+수식어) → 설명 → 핵심 요약 → 번호 절(사진 2·신청란 중간) → 표 → FAQ → 출처 → 관련 링크
import type { Metadata } from 'next';
import { Apply, Crumbs, Go, JsonLd } from './Common';
import { PAGES, PHOTO_ALT, Page, doc, enc, titleOf } from '../lib/pages';
import { SITE_URL, SITE_NAME, LIST, LIST_NAME, UPDATED, AD_NOTE, shareMeta } from '../lib/site';
import { webPageJsonLd, breadcrumbJsonLd, faqJsonLd, itemListJsonLd } from '../lib/jsonld';

export const kwMetadata = (P: Page): Metadata => {
  const d = doc(P), title = titleOf(P), url = `${SITE_URL}${enc(P.path)}`;
  return { title, description: d.desc, keywords: [P.kw.replace(/ /g, ''), P.kw, `진주 ${P.group}`, '진주 개인회생', '진주 개인파산'].filter((x, i, a) => a.indexOf(x) === i).join(', '),
    alternates: { canonical: url }, ...shareMeta(P.path, `${P.kw} ${d.h1sub}`, { title, description: d.desc, url }) };
};
const Photo = ({ n, kw }: { n: number; kw: string }) => (
  <figure className="ph"><img src={`/img/law-${n}.webp`} alt={`${PHOTO_ALT[n]} — ${kw}`} width={1024} height={576} loading="lazy" /></figure>
);

export default function KwPage({ P }: { P: Page }) {
  const d = doc(P);
  const crumbs = [{ name: SITE_NAME, path: '/' }, { name: LIST_NAME, path: LIST }, { name: P.kw, path: enc(P.path) }];
  const same = PAGES.filter((x) => x.group === P.group && x.key !== P.key), other = PAGES.filter((x) => x.group !== P.group);
  return (
    <main className="kw">
      <JsonLd data={[webPageJsonLd({ name: titleOf(P), description: d.desc, path: enc(P.path) }), breadcrumbJsonLd(crumbs), faqJsonLd(d.faq), itemListJsonLd([...same, ...other].map((x) => ({ name: `${x.kw} ${doc(x).h1sub}`, path: enc(x.path) })))]} />
      <header className="ptop" style={{ backgroundImage: `linear-gradient(90deg, rgba(22,32,77,.96) 0%, rgba(22,32,77,.86) 55%, rgba(22,32,77,.55) 100%), url(/img/law-${P.photos[0]}.webp)` }}>
        <div className="w">
          <Crumbs items={crumbs} />
          <p className="cat">{P.cat}</p>
          <h1><span>{P.kw}</span>{' '}<span className="hero-sub">{d.h1sub}</span></h1>
          <p className="lead">{d.lead}</p>
          <p className="mod">최종 수정 <time dateTime={UPDATED}>0000-00-00</time> · 자료 기준일 {d.asOf}</p>
          <p className="adline">{AD_NOTE}</p>
        </div>
      </header>
      <div className="w cols">
        <article>
          <section className="sum" data-reveal>
            <h2>{P.kw} 핵심 요약</h2>
            <p>{d.summary}</p>
            <dl>{d.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </section>
          {d.sections.map((s, i) => (
            <div key={s.h}>
              <section className="sec" id={`s${i + 1}`} data-reveal>
                <h2><i>{String(i + 1).padStart(2, '0')}</i><span>{s.h}</span></h2>
                {i === 0 && <Photo n={P.photos[1]} kw={P.kw} />}
                {i === 4 && <Photo n={P.photos[2]} kw={P.kw} />}
                {s.p.map((t) => <p key={t}>{t}</p>)}
                {s.list && <ol className="lst">{s.list.map((t) => <li key={t}>{t}</li>)}</ol>}
              </section>
              {i === 2 && <Apply slot={P.key} title={`${P.group} 상담 신청`} />}
            </div>
          ))}
          {d.table && (
            <section className="tb" data-reveal>
              <div className="tb-x"><table><caption>{d.table.cap}</caption><thead><tr>{d.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>{d.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>)}</tr>)}</tbody></table></div>
            </section>
          )}
          <section className="faq" id="faq" data-reveal>
            <h2>{P.kw} 자주 묻는 질문</h2>
            {d.faq.map((f) => <details key={f.q} open><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </section>
          <section className="src">
            <h3>출처 · 자료 기준일 {d.asOf}</h3>
            <ul>{d.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer nofollow">{s.name}</a></li>)}</ul>
            <p>법령과 법원 실무는 바뀔 수 있습니다. 신청 전에는 위 공식 자료에서 지금 시행 중인 내용을 다시 확인하시기 바랍니다. 이 글은 일반 정보이며 개별 사건에 대한 법률 판단이 아닙니다.</p>
          </section>
          <section className="rel">
            <h2>{P.group}, 이어서 확인할 것</h2>
            <ul>{same.map((x) => <li key={x.key}><a href={enc(x.path)}><b>{x.kw}</b><span>{doc(x).h1sub}</span></a></li>)}</ul>
            <h2>{P.group === '개인회생' ? '개인파산' : '개인회생'} 쪽에서는</h2>
            <ul>{other.map((x) => <li key={x.key}><a href={enc(x.path)}><b>{x.kw}</b><span>{doc(x).h1sub}</span></a></li>)}</ul>
            <p className="hub"><a href={LIST}>{LIST_NAME} 전체 보기</a> · <a href="/">{SITE_NAME} 첫 화면</a></p>
          </section>
        </article>
        <aside>
          <nav className="toc" aria-label="목차">
            <h3>목차</h3>
            <ol>{d.sections.map((s, i) => <li key={s.h}><a href={`#s${i + 1}`}><i>{String(i + 1).padStart(2, '0')}</i>{s.h}</a></li>)}<li><a href="#faq"><i>Q</i>자주 묻는 질문</a></li></ol>
          </nav>
          <div className="quick">
            <h3>바로 확인</h3>
            <ul>{d.quick.map((q) => <li key={q}>{q}</li>)}</ul>
            <Go slot={`${P.key}-side`} />
            <a className="q2" href="#apply">제휴 상담처와 광고 고지 보기</a>
          </div>
        </aside>
      </div>
    </main>
  );
}
