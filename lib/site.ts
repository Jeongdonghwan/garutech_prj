// 사이트 설정 — 상호·전화·도메인은 이 파일만 고치면 전 페이지에 반영된다.
// CPA(상담 연결) 사이트 — 전화·자체 폼 없이 제휴 상담처의 외부 신청 페이지로만 연결한다.
// 예전 사이트(진주 개인회생·파산)의 글·사진·전화번호는 쓰지 않는다.

export const SITE_URL = process.env.SITE_URL || 'https://www.garutech.co.kr'; // 네이버에 www 로 남아 있다
export const SITE_NAME = '진주 개인회생·개인파산';   // 임시 이름 — 정해지면 여기만 고친다
export const BRAND = '';              // title 뒤에 붙일 이름(40자 넘으면 빠진다). 비워 두면 안 붙는다
export const REGION = '진주';
export const UPDATED = '2026-12-23';  // 본문 개정일 — 실제 lastmod 는 scripts/postbuild.py 가 본문 해시로 정한다

// 제휴 상담처(CPA) — cpa_prj(seed_sites.py V_LAW)의 오퍼를 그대로 쓴다. 상호·광고책임변호사·고지문은 여기에만 두고
// 본문·제목·주소·OG 에는 넣지 않는다(상담처 교체 대비). 자체 입력 폼은 없다: 버튼은 cpa_prj 의 /go/ 를 거쳐 상담처의 외부 신청 페이지로 간다.
// /go/ 가 클릭을 기록하고(s= 값으로 이 사이트·페이지를 구분) 전환은 cpa_prj 의 포스트백으로 들어온다.
export const GO = 'https://law.sangdamnote.kr/go/';
export const OFFERS = [
  { slug: 'ra-lay', name: '개인회생파산 법률사무소 레이', field: '개인회생·개인파산', lawyer: '이재열' },
  { slug: 'ra-seoyul', name: '법무법인 서앤율', field: '개인회생·개인파산', lawyer: '구제준' },
];
export const goUrl = (slug: string, slot: string) => `${GO}${slug}?s=${encodeURIComponent(`garu-${slot}`.slice(0, 30))}`;
export const PAID = (lawyer: string) => `이 글은 협력 업체로부터 소정의 대가를 받아 등록한 컨텐츠입니다. 광고책임변호사 ${lawyer}`;
export const AD_NOTE = '광고 안내: 이 사이트에는 제휴 상담처 광고가 포함되어 있으며, 상담 신청이 접수되면 광고 수수료가 발생할 수 있습니다.';

// 네이버에 남아 있는 예전 주소 — 글자 그대로(끝 / 유무, .php, 쿼리까지). 링크는 <a> 로만
export const LIST = '/bbs/board.php?bo_table=sample';
export const LIST_NAME = '개인회생·파산 글 목록';

// title: `{키워드} {h1 수식어} | {상호}` 40자 이하, 넘으면 상호를 뺀다(composer-patterns §5-3)
export const kwTitle = (kw: string, sub: string) => { const a = `${kw} ${sub}`; const b = BRAND ? `${a} | ${BRAND}` : a; return b.length <= 40 ? b : a.length <= 40 ? a : kw; };

export const ogKey = (path: string) => decodeURIComponent(path.split('?')[0]).split('/').filter(Boolean).join('-') || 'home';
export const shareMeta = (path: string, alt: string, o: { title?: string; description?: string; url?: string } = {}) => {
  const images = [{ url: `${SITE_URL}/og/${encodeURIComponent(ogKey(path))}.jpg`, width: 1200, height: 630, alt }];
  return { openGraph: { type: 'website' as const, siteName: SITE_NAME, locale: 'ko_KR', ...o, images }, twitter: { card: 'summary_large_image' as const, title: o.title, description: o.description, images } };
};

// 서치어드바이저·서치콘솔 소유확인 — 배포할 때 받는다
export const NAVER_VERIFY = 'c0b910f4c512bc691422b54baa8d8a222a1ffc73';
export const GOOGLE_VERIFY = 'k8Y91ytzBcSbfT5fpjokFeWQUaz2QBYJ7-Oi2g6Tues';
