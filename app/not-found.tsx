import { LIST, LIST_NAME } from '../lib/site';

export const metadata = { title: '페이지를 찾을 수 없습니다', robots: { index: false, follow: true } };
export default function NotFound() {
  return (
    <main className="kw">
      <header className="ptop"><div className="w">
        <h1><span>페이지를 찾을 수 없습니다</span></h1>
        <p className="lead">주소가 바뀌었거나 없는 페이지입니다. <a href={LIST}>{LIST_NAME}</a>에서 찾아보시거나 <a href="/">첫 화면</a>으로 가 주세요.</p>
      </div></header>
    </main>
  );
}
