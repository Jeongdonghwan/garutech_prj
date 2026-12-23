import KwPage, { kwMetadata } from '../../../components/KwPage';
import { byKey } from '../../../lib/pages';

// 예전 "현재접속자" 주소 — 접속자 정보(IP 등)는 보여 주지 않고, 관할 법원·상담 기관 글을 둔다
const P = byKey('connect');
export const metadata = kwMetadata(P);
export default function Page() { return <KwPage P={P} />; }
