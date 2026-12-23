import type { MetadataRoute } from 'next';
import { SITE_URL, UPDATED } from '../lib/site';
import { ALL_PATHS } from '../lib/pages';

// 주소는 예전 주소 글자 그대로. lastmod 는 자리표시 — postbuild 가 본문이 바뀐 날로 바꾼다
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...ALL_PATHS].map((p) => ({ url: `${SITE_URL}${encodeURI(p)}`, lastModified: new Date(UPDATED) }));
}
