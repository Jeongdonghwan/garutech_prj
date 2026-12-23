import KwPage, { kwMetadata } from '../../components/KwPage';
import { byKey } from '../../lib/pages';

const P = byKey('news');
export const metadata = kwMetadata(P);
export default function Page() { return <KwPage P={P} />; }
