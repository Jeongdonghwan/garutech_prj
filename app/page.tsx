// 첫 화면 — 진주 개인회생·개인파산. 본문은 글 7편으로 가는 길잡이 + 두 제도의 차이 + 순서 + 법원 + 질문
import type { Metadata } from 'next';
import { Apply, Go, Head, JsonLd } from '../components/Common';
import { PAGES, PHOTO_ALT, doc, enc } from '../lib/pages';
import { SITE_URL, LIST, LIST_NAME, UPDATED, AD_NOTE, shareMeta } from '../lib/site';
import { webPageJsonLd, faqJsonLd, itemListJsonLd } from '../lib/jsonld';

const title = '진주 개인회생·개인파산 신청자격과 절차, 관할 법원';
const desc = '진주 개인회생과 개인파산의 신청자격, 절차, 창원지방법원·부산회생법원 관할, 준비서류를 법령 기준으로 정리했습니다.';
export const metadata: Metadata = { title, description: desc, keywords: '진주개인회생, 진주개인파산, 진주 개인회생, 진주 개인파산, 진주 개인회생 신청자격, 진주 개인회생 법원',
  alternates: { canonical: `${SITE_URL}/` }, ...shareMeta('/', '진주 개인회생·개인파산', { title, description: desc, url: `${SITE_URL}/` }) };

const FAQ = [
  { q: '진주에 살면 개인회생은 어느 법원에 신청하나요?', a: '주소지 기준으로 창원지방법원이 관할 법원입니다. 2023년 3월 1일 이후 신청하는 사건부터는 경상남도에 주소가 있는 채무자도 부산회생법원에 신청할 수 있습니다.' },
  { q: '개인회생과 개인파산 가운데 무엇을 골라야 하나요?', a: '앞으로 계속 들어올 소득이 있어 일부라도 나누어 갚을 수 있으면 개인회생, 재산과 소득으로는 갚을 길이 없으면 개인파산이 기본 방향입니다. 재산과 채무의 구성에 따라 달라질 수 있습니다.' },
  { q: '개인회생은 몇 년 동안 갚나요?', a: '변제기간은 변제를 시작한 날부터 3년을 넘지 못하는 것이 원칙이고, 특별한 사정이 있을 때에만 5년까지 정할 수 있습니다.' },
  { q: '이 사이트에서 직접 상담을 받을 수 있나요?', a: '이 사이트는 법률사무소가 아니며 직접 상담하지 않습니다. 상담 신청 버튼을 누르면 제휴 상담처의 외부 신청 페이지로 이동하고, 상담은 그 상담처가 진행합니다.' },
];
const STEPS: [string, string][] = [
  ['채무·재산·소득 정리', '채권자별 남은 금액, 가진 재산, 최근 소득을 한 장으로 적습니다. 어느 제도에 해당하는지가 여기서 갈립니다.'],
  ['제도 고르기', '소득으로 나누어 갚을 수 있으면 개인회생, 갚을 수 없는 상태면 개인파산 요건을 살펴봅니다.'],
  ['법원에 신청', '진주 거주자는 창원지방법원 또는 부산회생법원에 신청서와 목록을 냅니다. 전자소송으로도 접수할 수 있습니다.'],
  ['법원의 결정과 그 뒤', '개인회생은 개시·인가 뒤 변제를 마치면 면책, 개인파산은 파산 선고 뒤 면책 허가를 받아야 책임이 없어집니다.'],
];

export default function Home() {
  const G = (g: string) => PAGES.filter((p) => p.group === g);
  return (
    <main>
      <JsonLd data={[webPageJsonLd({ name: title, description: desc, path: '/' }), faqJsonLd(FAQ), itemListJsonLd(PAGES.map((x) => ({ name: `${x.kw} ${doc(x).h1sub}`, path: enc(x.path) })))]} />
      <section className="hero" style={{ backgroundImage: 'linear-gradient(90deg, rgba(22,32,77,.97) 0%, rgba(22,32,77,.88) 50%, rgba(22,32,77,.6) 100%), url(/img/law-1.webp)' }}>
        <div className="w">
          <div>
            <p className="cat">경남 진주시 · 개인회생 · 개인파산</p>
            <h1><span>진주 개인회생·개인파산</span>{' '}<span className="hero-sub">신청자격과 절차, 관할 법원</span></h1>
            <p className="lead">빚을 정리하는 법원 절차는 두 가지입니다. 소득이 있으면 나누어 갚는 개인회생, 갚을 길이 없으면 개인파산입니다. 진주에 사는 분이 알아야 할 자격과 순서, 서류를 낼 법원을 법령 기준으로 적었습니다.</p>
            <div className="act"><Go slot="home-hero" /><a className="more" href={LIST}>글 7편 목록 보기</a></div>
            <p className="adline">{AD_NOTE}</p>
          </div>
          <div className="spec">
            <h2>한눈에 보기</h2><dl>
            <div><dt>관할 법원</dt><dd>창원지방법원 · 부산회생법원</dd></div>
            <div><dt>개인회생 한도</dt><dd>담보 15억 원 · 무담보 10억 원 이하</dd></div>
            <div><dt>변제기간</dt><dd>원칙 3년 이내, 특별한 사정이 있으면 5년까지</dd></div>
            <div><dt>개인파산 요건</dt><dd>지급불능(채무 한도 없음)</dd></div>
            <div><dt>최종 수정</dt><dd><time dateTime={UPDATED}>0000-00-00</time></dd></div>
          </dl></div>
        </div>
      </section>

      <section className="sx"><div className="w">
        <Head no="01" title="진주 개인회생과 개인파산, 무엇이 다른가" sub="두 제도는 모두 법원 절차이지만 출발점과 끝나는 방식이 다릅니다." />
        <div className="two">
          <div><h3><i>A</i>개인회생</h3><p>급여나 사업으로 계속 들어오는 소득이 있는 사람이 이용합니다. 소득에서 생계비를 뺀 돈을 원칙 3년 동안 갚고, 계획대로 다 갚으면 남은 빚의 책임이 없어집니다. 재산을 가진 채로 진행하는 것이 보통이지만, 갚는 총액은 재산을 처분했을 때 채권자가 받을 몫보다 적을 수 없습니다.</p><a className="more" href={enc(G('개인회생')[0].path)}>진주 개인회생 신청자격 보기</a></div>
          <div><h3><i>B</i>개인파산</h3><p>재산과 소득으로는 빚을 갚을 수 없는 상태인 사람이 이용합니다. 가진 재산을 정리해 채권자에게 나누고, 법원의 면책 허가를 받으면 남은 빚의 책임이 없어집니다. 채무 금액에 한도가 없는 대신, 재산을 숨기거나 거짓 서류를 낸 경우에는 면책이 허가되지 않을 수 있습니다.</p><a className="more" href={enc(G('개인파산')[0].path)}>진주 개인파산 자격 보기</a></div>
        </div>
        <div className="home-ph">{[2, 3, 7].map((n) => <img key={n} src={`/img/law-${n}.webp`} alt={`${PHOTO_ALT[n]} — 진주 개인회생·개인파산`} width={1024} height={576} loading="lazy" />)}</div>
      </div></section>

      <section className="sx g"><div className="w">
        <Head no="02" title="진주 개인회생 글" sub="자격, 절차, 법원, 후기를 볼 때 확인할 점을 한 편씩 다룹니다." />
        <ul className="rows">{G('개인회생').map((x) => <li key={x.key}><a href={enc(x.path)}><span className="n">{x.cat}</span><b>{x.kw}</b><span className="s">{doc(x).h1sub}</span><span className="go" aria-hidden="true">→</span></a></li>)}</ul>
        <div style={{ height: 56 }} />
        <Head no="03" title="진주 개인파산 글" sub="지급불능의 뜻, 상담 전에 정리할 것, 법원에 내는 서류를 다룹니다." />
        <ul className="rows">{G('개인파산').map((x) => <li key={x.key}><a href={enc(x.path)}><span className="n">{x.cat}</span><b>{x.kw}</b><span className="s">{doc(x).h1sub}</span><span className="go" aria-hidden="true">→</span></a></li>)}</ul>
      </div></section>

      <section className="sx d"><div className="w">
        <Head no="04" title="신청까지의 순서" sub="어느 제도든 준비는 같은 자료에서 시작합니다." />
        <ol className="steps">{STEPS.map(([b, p]) => <li key={b}><b>{b}</b><p>{p}</p></li>)}</ol>
      </div></section>

      <section className="sx"><div className="w">
        <Head no="05" title="진주 거주자가 서류를 내는 법원" sub="관할은 신청서를 내는 날의 주소와 근무지로 정해집니다." />
        <ul className="orgs">
          <li><b>창원지방법원</b><span>진주시를 관할 구역으로 두는 법원입니다. 주소가 진주인 사람의 개인회생·개인파산 사건을 맡습니다.</span></li>
          <li><b>부산회생법원</b><span>2023년 3월 1일 이후 신청하는 사건부터 경상남도·울산에 주소나 근무지가 있는 채무자도 신청할 수 있습니다.</span></li>
        </ul>
        <p style={{ marginTop: 22 }}><a className="more" style={{ borderBottom: '1px solid var(--ink)' }} href={enc(PAGES[2].path)}>진주 개인회생 법원 글에서 관할 기준 자세히 보기</a></p>
        <div style={{ height: 56 }} />
        <Apply slot="home" title="개인회생·개인파산 상담 신청" />
        <section className="faq"><div className="sh"><i>06</i><h2>진주 개인회생·개인파산 자주 묻는 질문</h2></div>
          {FAQ.map((f) => <details key={f.q} open><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </section>
      </div></section>

      <section className="end"><div className="w">
        <div><h2>글을 읽고 내 상황이 정리되었다면</h2><p>상담은 제휴 상담처가 진행합니다. {LIST_NAME}에서 다른 글을 더 볼 수도 있습니다.</p></div>
        <Go slot="home-end" />
      </div></section>
    </main>
  );
}
