import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og';
import { getPostMeta, getAllPostSlugs } from '@/lib/markdown';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = 'Optimage blog post';

// Pre-generate one OG card per post at build time (mirrors the page).
export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
    return getAllPostSlugs().map((s) => ({ slug: s.params.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    // Metadata-only lookup: running the whole markdown→HTML pipeline just to read a title was pure waste.
    const title = getPostMeta(slug)?.title ?? 'Optimage Blog';
    return renderOgImage({ title, eyebrow: 'Optimage Blog' });
}
