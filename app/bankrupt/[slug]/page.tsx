import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import KwPage, { kwMetadata } from '../../../components/KwPage';
import { PAGES, bySlug } from '../../../lib/pages';

export const dynamicParams = false;
const TOP = 'bankrupt';
export const generateStaticParams = () => PAGES.filter((p) => p.path.startsWith(`/${TOP}/`)).map((p) => ({ slug: p.path.split('/')[2] }));
const find = (slug: string) => bySlug(TOP, decodeURIComponent(slug));
export function generateMetadata({ params }: { params: { slug: string } }): Metadata { const P = find(params.slug); return P ? kwMetadata(P) : {}; }
export default function Page({ params }: { params: { slug: string } }) { const P = find(params.slug); if (!P) notFound(); return <KwPage P={P} />; }
