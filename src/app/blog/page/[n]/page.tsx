import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getTotalPages } from '@/lib/markdown';
import BlogIndexView from '../../BlogIndexView';

export const revalidate = 3600;
export const dynamicParams = true;

// Pages are rendered on first hit then cached (ISR) — no need to prebuild ~50 pages.
export function generateStaticParams(): Array<{ n: string }> {
    return [];
}

function parsePage(raw: string): number | null {
    if (!/^[0-9]{1,4}$/.test(raw)) return null;
    const n = parseInt(raw, 10);
    return n >= 1 && n <= getTotalPages() ? n : null;
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
    const { n } = await params;
    const page = parsePage(n);
    if (!page || page === 1) return {};
    return {
        title: `The Optimage Journal: Page ${page}`,
        description: 'Practical guides, data-driven research, and real-world insights on image optimization, web performance, and building faster digital products.',
        alternates: { canonical: `/blog/page/${page}` },
    };
}

export default async function BlogIndexPage({ params }: { params: Promise<{ n: string }> }): Promise<React.JSX.Element> {
    const { n } = await params;
    const page = parsePage(n);
    if (!page) notFound();
    if (page === 1) permanentRedirect('/blog');
    return <BlogIndexView page={page} />;
}
