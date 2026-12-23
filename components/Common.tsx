// 공통 UI — 이모지 없음. 사진은 cpa_prj 에서 쓰는 CC0 사진(public/img).
import { SITE_NAME, UPDATED, LIST, LIST_NAME, OFFERS, goUrl, PAID, AD_NOTE } from '../lib/site';
import { PAGES, PRIVACY, enc } from '../lib/pages';

export const JsonLd = ({ data }: { data: object | object[] }) => (
  <>{(Array.isArray(data) ? data : [data]).map((d, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, '\\u003c') }} />)}</>
);
const Arrow = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

// 상담 신청 버튼 — 제휴 상담처의 외부 신청 페이지로(cpa_prj /go/ 경유). 광고 링크 표시: sponsored nofollow, 새 창
export const Go = ({ slot, offer = 0, className = '', label = '상담 신청 페이지로 이동' }: { slot: string; offer?: number; className?: string; label?: string }) => (
  <a className={`call ${className}`} href={goUrl(OFFERS[offer].slug, slot)} rel="sponsored nofollow noopener" target="_blank"><span><small>광고 · 제휴 상담처</small><b>{label}</b></span><Arrow /></a>
);

// 신청란 — 상담처 이름·분야·광고책임변호사·대가 고지를 함께 보여 준다(고지 없는 버튼을 두지 않는다)
export const Apply = ({ slot, title }: { slot: string; title: string }) => (
  <section className="apply" id="apply" aria-label="상담 신청">
    <p className="ad">광고</p>
    <h2>{title}</h2>
    <p>상담은 이 사이트가 아니라 아래 제휴 상담처가 진행합니다. 버튼을 누르면 상담처의 외부 신청 페이지가 새 창으로 열리고, 그곳에 적는 정보는 상담처가 처리합니다. 접수 관련 금액과 진행 조건은 이 사이트에서 알려 드리지 않으니 계약 전에 상담처에서 서면으로 확인하시기 바랍니다.</p>
    <ul>{OFFERS.map((o, i) => (
      <li key={o.slug}>
        <div><b>{o.name}</b><span>{o.field} · 광고책임변호사 {o.lawyer}</span></div>
        <Go slot={`${slot}-${i + 1}`} offer={i} />
        <small>{PAID(o.lawyer)}</small>
      </li>
    ))}</ul>
    <p className="note">상담처 표시 순서는 광고 제휴 조건의 영향을 받을 수 있습니다. 사건을 특정 지역에서만 처리하기를 원하면 상담처에 따라 진행이 어려울 수 있습니다.</p>
  </section>
);

export type Crumb = { name: string; path: string };
export const Crumbs = ({ items }: { items: Crumb[] }) => (
  <nav className="crumbs" aria-label="경로">
    {items.map((c, i) => <span key={c.path}>{i > 0 && <i aria-hidden="true">›</i>}{i < items.length - 1 ? <a href={c.path}>{c.name}</a> : <b>{c.name}</b>}</span>)}
  </nav>
);

// 로고 표식 — 받은 로고가 없어 새로 그린 것(남색 바탕에 저울대 한 줄). 로고를 받으면 바꾼다
export const LogoMark = () => (
  <svg className="logo-img" width="36" height="36" viewBox="0 0 64 64" role="img" aria-label={`${SITE_NAME} 로고`}>
    <rect width="64" height="64" rx="6" fill="#1f2a63" />
    <path d="M14 22h36M32 14v36M22 50h20" stroke="#fff" strokeWidth="5" strokeLinecap="square" fill="none" />
    <path d="M14 22l-5 14h10zM50 22l-5 14h10z" fill="#d1283c" />
  </svg>
);

const G = (g: string) => PAGES.filter((p) => p.group === g);
export const Header = () => (
  <header className="hd">
    <div className="w in">
      <a href="/" className="logo" aria-label={`${SITE_NAME} 홈`}><LogoMark /><span><b>{SITE_NAME}</b><small>신청자격 · 절차 · 관할 법원</small></span></a>
      <nav aria-label="주 메뉴">
        {(['개인회생', '개인파산'] as const).map((g) => (
          <div key={g} className="mn"><a href={enc(G(g)[0].path)}>{g}</a><div className="sub">{G(g).map((p) => <a key={p.key} href={enc(p.path)}>{p.menu}</a>)}</div></div>
        ))}
        <a href={LIST}>글 목록</a>
        <Go slot="hd" className="sm" label="상담 신청" />
      </nav>
    </div>
    <div className="gnb-m" role="navigation" aria-label="전체 메뉴">{PAGES.map((p) => <a key={p.key} href={enc(p.path)}>{p.menu}</a>)}<a href={LIST}>글 목록</a></div>
  </header>
);

export const Footer = () => (
  <footer className="ft">
    <div className="w ft-g">
      <div>
        <strong>{SITE_NAME}</strong>
        <p>진주 개인회생 · 개인파산 신청자격 · 절차 · 준비서류 · 관할 법원</p>
        <p className="ft-note">이 사이트의 글은 법령과 법원·공공기관 자료를 옮겨 적은 일반 정보이며, 개별 사건에 대한 법률 자문이 아닙니다. 이 사이트는 법률사무소가 아니며 직접 상담하거나 사건을 맡지 않습니다.</p>
        <p className="ft-note">{AD_NOTE} 금융 상품 상담이나 알선이 아니며, 신용회복위원회 채무조정 제도의 광고가 아닙니다.</p>
      </div>
      <ul>
        {PAGES.map((p) => <li key={p.key}><a href={enc(p.path)}>{p.menu}</a></li>)}
        <li><a href={LIST}>{LIST_NAME}</a></li>
      </ul>
      <ul className="ft-info">
        <li><a href={PRIVACY}>개인정보처리방침</a></li>
        <li><a href="/rss.xml">RSS</a></li>
        <li><a href="/sitemap.xml">사이트맵</a></li>
      </ul>
    </div>
    <div className="w ft-b">© {UPDATED.slice(0, 4)} {SITE_NAME}</div>
  </footer>
);
export const StickyBar = () => <div className="sticky"><Go slot="bar" /></div>;

// 섹션 머리 — 번호 + 제목, 위에 선
export const Head = ({ no, title, sub }: { no: string; title: string; sub?: string }) => (
  <div className="sh" data-reveal><i>{no}</i><h2>{title}</h2>{sub && <p>{sub}</p>}</div>
);
