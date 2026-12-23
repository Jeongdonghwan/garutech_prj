# garutech.co.kr 인수 메모 (2026-12-23, cpa_prj 세션이 이어받음)

이전 메모(전화 연결형 초안)는 HANDOVER.old.md. 지금은 CPA(제휴 상담 연결)형이다.

## 상태
- 로컬까지만. git 저장소 없음, push·배포 안 함.
- 보기: `python scripts/serve.py 8155` → http://127.0.0.1:8155/ (예전 주소 글자 그대로 200, nginx 규칙과 같은 모양)
- 빌드: `npx next build` → `python -I scripts/postbuild.py out`. 글은 `scripts/content_a.py`·`content_b.py` 가 `content/*.json` 을 쓴다.

## 구조
- 주소·키워드: `lib/pages.ts` (예전 주소 9개 + 홈). 상담처·링크·고지문: `lib/site.ts` (OFFERS, GO, PAID).
- 상담 버튼 = `https://law.sangdamnote.kr/go/<오퍼>?s=garu-<자리>` (cpa_prj 의 /go/ 가 클릭을 적고 리플알바 링크로 302). 이 사이트에는 입력 칸·전화번호 없음.
- 버튼은 rel="sponsored nofollow noopener" target=_blank, 신청란마다 광고 표시·광고책임변호사·대가 고지.

## 점검 (2026-12-23, 빌드 결과물 기준)
- check_all: 중복 문서·AI 티·화면 버그·답 페이지 틀·파비콘 통과. 미달 2건 = /about/ 없음, /qna/ 없음(운영자 정보 미정이라 만들지 않음).
- 금지 표현(LAW_BAN + 비용·탕감률·승인율) 빌드 HTML 0건. law.sangdamnote.kr 공개 14쪽과 겹치는 문장 = 의무 고지문 1개.
- 안 한 것: 실사이트 점검, 검색 결과 확인, /go/ 클릭 시험(실제 클릭 기록이 남아서 안 누름), nginx 설정(deploy/nginx-garutech.conf) 시험.

## 사용자가 정할 것
사이트 이름·운영자 표기 / 상담처 2곳과 순서 / law.sangdamnote.kr 경유 방식과 리플알바 매체 등록 / 저장소·서버 / 서치어드바이저·서치콘솔 코드 / 진주지원 접수 창구 사실 확인
