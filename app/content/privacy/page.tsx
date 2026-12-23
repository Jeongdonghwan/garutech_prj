// 예전 주소 /content/privacy — 개인정보처리방침. 이 사이트가 실제로 하는 것만 적는다(입력 폼·회원가입·분석 도구 없음, 상담 신청은 외부 페이지)
import type { Metadata } from 'next';
import { Crumbs, JsonLd } from '../../../components/Common';
import { PRIVACY } from '../../../lib/pages';
import { SITE_URL, SITE_NAME, UPDATED, shareMeta } from '../../../lib/site';
import { webPageJsonLd, breadcrumbJsonLd } from '../../../lib/jsonld';

const title = `개인정보처리방침 | ${SITE_NAME}`;
const desc = '이 사이트에는 입력 칸이 없어 이름·연락처를 받지 않습니다. 상담 신청은 제휴 상담처의 외부 페이지에서 이루어집니다.';
const url = `${SITE_URL}${PRIVACY}`;
export const metadata: Metadata = { title, description: desc, alternates: { canonical: url }, ...shareMeta(PRIVACY, '개인정보처리방침', { title, description: desc, url }) };

export default function Page() {
  const crumbs = [{ name: SITE_NAME, path: '/' }, { name: '개인정보처리방침', path: PRIVACY }];
  return (
    <main className="kw">
      <JsonLd data={[webPageJsonLd({ name: title, description: desc, path: PRIVACY }), breadcrumbJsonLd(crumbs)]} />
      <header className="ptop"><div className="w">
        <Crumbs items={crumbs} />
        <h1><span>개인정보처리방침</span></h1>
        <p className="lead">이 사이트가 방문자의 정보를 어떻게 다루는지 적은 글입니다. 사이트에 있는 기능만 기준으로 썼습니다.</p>
        <p className="mod">최종 수정 <time dateTime={UPDATED}>0000-00-00</time></p>
      </div></header>
      <div className="w cols"><article className="doc">
        <h2>1. 이 사이트가 받는 개인정보</h2>
        <p>이 사이트에는 회원가입, 상담 신청서, 댓글처럼 방문자가 이름이나 연락처를 적는 칸이 없습니다. 그래서 사이트를 보는 것만으로는 이름·전화번호·주민등록번호 같은 정보를 받지 않습니다. 방문 분석 도구와 광고용 쿠키도 넣지 않았습니다.</p>
        <h2>2. 자동으로 남는 기록</h2>
        <p>사이트를 여는 순간 웹 서버에는 접속 기록이 남습니다. 접속한 시각, 인터넷 주소(IP), 요청한 페이지 주소, 브라우저 종류가 그 내용입니다. 이 기록은 장애와 부정 접속을 확인하는 데만 쓰고 화면에 공개하지 않습니다.</p>
        <h2>3. 상담 신청 버튼을 누를 때</h2>
        <p>상담 신청 버튼은 광고 링크입니다. 누르면 같은 운영자가 관리하는 경유 주소(law.sangdamnote.kr)를 거쳐 제휴 상담처의 외부 신청 페이지가 새 창으로 열립니다. 경유 주소에는 광고 수수료 정산을 위해 누른 시각, 어느 페이지의 버튼인지, 브라우저 종류, 알아볼 수 없게 바꾼(해시) 인터넷 주소가 기록됩니다. 이름과 연락처는 이 단계에서 받지 않습니다.</p>
        <p>외부 신청 페이지에 적는 이름·연락처·채무 상황은 그 페이지를 운영하는 제휴 상담처가 받아 처리합니다. 수집 항목과 보관 기간, 파기 방법은 그 페이지에 적힌 동의문과 상담처의 개인정보처리방침을 따릅니다.</p>
        <h2>4. 제3자 제공과 위탁</h2>
        <p>이 사이트가 받는 개인정보가 없으므로 다른 곳에 넘기거나 처리를 맡기는 정보도 없습니다. 글꼴 파일은 외부 글꼴 서버(jsDelivr, Google Fonts)에서 불러오며, 이때 방문자의 브라우저가 그 서버에 직접 접속합니다.</p>
        <h2>5. 바뀐 내용 알림</h2>
        <p>이 글의 내용이 바뀌면 이 주소에 고친 날짜와 함께 올립니다. 운영자 연락처는 정해지는 대로 이 글에 적습니다.</p>
      </article><aside /></div>
    </main>
  );
}
