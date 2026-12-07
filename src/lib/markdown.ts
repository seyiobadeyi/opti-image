import fs from 'fs';
import path from 'path';
import { cache } from 'react';
import matter from 'gray-matter';
import { notFound } from 'next/navigation';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import type { BlogPostMeta, BlogPostData, BlogHeading, BlogVariant, BlogFaqItem } from '@/types';

const postsDirectory: string = path.join(process.cwd(), '_posts');

export const POSTS_PER_PAGE = 9;

/** A post's `date` doubles as its scheduled publish time — hide it everywhere until that time passes. */
function isPublished(dateStr: string | undefined): boolean {
    if (!dateStr) return true;
    return new Date(dateStr).getTime() <= Date.now();
}

interface PostFrontmatter {
    title: string;
    date: string;
    excerpt: string;
    keyTakeaways?: string[];
    /** Optional rotating variants — excerpt + keyTakeaways rotate every 3 days */
    variants?: BlogVariant[];
    /** Optional TL;DR shown above the first section — distinct from the meta-description excerpt */
    summary?: string;
    /** Optional FAQ section — rendered on-page and emitted as FAQPage JSON-LD */
    faq?: BlogFaqItem[];
}

/**
 * Frontmatter index of every post file, parsed ONCE per server instance.
 *
 * The files in `_posts` are baked into the deployment and never change while an
 * instance is alive, so re-reading + gray-matter-parsing all ~500 of them on every
 * request (blog index, sitemap, related posts, revalidate crons…) was the single
 * biggest source of Fluid Active CPU burn. Only the *publish-time filter* depends
 * on the clock, so that stays per-call and is O(n) over an in-memory array.
 */
interface IndexedPost extends BlogPostMeta {
    /** Epoch ms of `date`; 0 when there is no date (always published). */
    ts: number;
}

let postIndexCache: IndexedPost[] | null = null;

function loadPostIndex(): IndexedPost[] {
    if (postIndexCache) return postIndexCache;
    if (!fs.existsSync(postsDirectory)) {
        postIndexCache = [];
        return postIndexCache;
    }
    const entries: IndexedPost[] = fs
        .readdirSync(postsDirectory)
        .filter((fileName) => fileName.endsWith('.md'))
        .map((fileName) => {
            const slug = fileName.replace(/\.md$/, '');
            const fm = matter(fs.readFileSync(path.join(postsDirectory, fileName), 'utf8')).data as PostFrontmatter & { description?: string };
            return {
                slug,
                title: fm.title,
                date: fm.date,
                excerpt: fm.excerpt ?? fm.description ?? '',
                ts: fm.date ? new Date(fm.date).getTime() : 0,
            };
        })
        .sort((a, b) => (a.date < b.date ? 1 : -1));
    postIndexCache = entries;
    return entries;
}

/** Published posts, newest first. */
export function getSortedPostsData(): BlogPostMeta[] {
    const now = Date.now();
    return loadPostIndex()
        .filter((p) => !p.ts || p.ts <= now)
        .map(({ slug, title, date, excerpt }) => ({ slug, title, date, excerpt }));
}

/** Cheap metadata lookup (no markdown rendering) — null when unknown or not yet live. */
export function getPostMeta(slug: string): BlogPostMeta | null {
    const p = loadPostIndex().find((x) => x.slug === slug);
    if (!p || (p.ts && p.ts > Date.now())) return null;
    return { slug: p.slug, title: p.title, date: p.date, excerpt: p.excerpt };
}

export function getPostCount(): number {
    const now = Date.now();
    return loadPostIndex().filter((p) => !p.ts || p.ts <= now).length;
}

export function getTotalPages(): number {
    return Math.max(1, Math.ceil(getPostCount() / POSTS_PER_PAGE));
}

export function getPostsForPage(page: number): BlogPostMeta[] {
    const start = (page - 1) * POSTS_PER_PAGE;
    return getSortedPostsData().slice(start, start + POSTS_PER_PAGE);
}

/** Used by generateStaticParams and the staggered revalidation batcher — must exclude not-yet-live posts so a future post's URL can't be reached just because its file is already deployed. */
export function getAllPostSlugs(): Array<{ params: { slug: string } }> {
    return getSortedPostsData().map((p) => ({ params: { slug: p.slug } }));
}

/** Extract h2/h3 headings from rendered HTML for the TOC. */
function extractHeadings(html: string): BlogHeading[] {
    const headings: BlogHeading[] = [];
    const pattern = /<h([23])[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h[23]>/gi;
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(html)) !== null) {
        const level = parseInt(match[1]!) as 2 | 3;
        const id = match[2]!;
        const text = match[3]!.replace(/<[^>]+>/g, '').trim();
        if (text) headings.push({ id, text, level });
    }
    return headings;
}

/** Auto-generate key takeaways from the excerpt when no frontmatter variants exist. */
function deriveKeyTakeaways(excerpt: string): string[] {
    const sentences = excerpt
        .split(/(?<=\.)\s+/)
        .map(s => s.trim())
        .filter(s => s.length > 20 && s.length < 200);
    if (sentences.length >= 2) return sentences.slice(0, 4);
    const parts = excerpt.split(/[—,]/).map(s => s.trim()).filter(s => s.length > 20);
    if (parts.length >= 2) return parts.slice(0, 4);
    return [excerpt];
}

/**
 * Pick which variant is active based on a 3-day rotation cycle.
 * Deterministic: same day always returns same variant, so Vercel's cached
 * page is consistent until the next staggered revalidation fires.
 */
function pickVariant(variants: BlogVariant[] | undefined): BlogVariant | null {
    if (!variants?.length) return null;
    const cycleIndex = Math.floor(Date.now() / (3 * 24 * 60 * 60 * 1000));
    return variants[cycleIndex % variants.length] ?? null;
}

/** Pick which posts to revalidate in this cron run (5 per run, rotating). */
export function getStaggeredBatch(batchSize = 5): string[] {
    const all = getAllPostSlugs().map(s => s.params.slug);
    const totalBatches = Math.ceil(all.length / batchSize);
    const cycleIndex = Math.floor(Date.now() / (3 * 24 * 60 * 60 * 1000));
    const batchIndex = cycleIndex % totalBatches;
    const start = batchIndex * batchSize;
    return all.slice(start, start + batchSize);
}

/** Pick 3 related posts (adjacent by date, excluding current slug). */
export function getRelatedPosts(currentSlug: string, count = 3): BlogPostMeta[] {
    const all = getSortedPostsData();
    const idx = all.findIndex(p => p.slug === currentSlug);
    const others = all.filter(p => p.slug !== currentSlug);
    const nearby = [
        ...others.slice(Math.max(0, idx - 2), idx),
        ...others.slice(idx, idx + count),
    ].slice(0, count);
    return nearby.length >= count ? nearby : others.slice(0, count);
}

/**
 * `cache()` dedupes within a single render pass: generateMetadata and the page
 * component both call this, and without it the markdown→HTML pipeline ran twice
 * per page render.
 */
export const getPostData = cache(async function getPostData(slug: string): Promise<BlogPostData> {
    // Slugs are [a-z0-9-] only — reject anything else before touching the filesystem
    // (also blocks path traversal) so junk/scanner URLs 404 for free.
    if (!/^[a-z0-9-]+$/.test(slug) || !loadPostIndex().some((p) => p.slug === slug)) notFound();
    const fullPath = path.join(postsDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');

    const matterResult = matter(fileContents);
    const data = matterResult.data as PostFrontmatter;

    // Scheduled posts: the file can already be deployed ahead of its slot, but the
    // page itself must stay unreachable until `date` actually arrives.
    if (!isPublished(data.date)) notFound();

    const processedContent = await unified()
        .use(remarkParse)
        .use(remarkGfm)
        .use(remarkRehype, { allowDangerousHtml: true })
        .use(rehypeRaw)
        .use(rehypeSlug)
        .use(rehypeStringify, { allowDangerousHtml: true })
        .process(matterResult.content);

    const contentHtml = processedContent.toString();
    const headings = extractHeadings(contentHtml);
    const activeVariant = pickVariant(data.variants);

    // Active variant overrides static fields; fall back to frontmatter, then auto-derive
    const keyTakeaways = activeVariant?.keyTakeaways
        ?? data.keyTakeaways
        ?? deriveKeyTakeaways(data.excerpt);

    return {
        slug,
        contentHtml,
        headings,
        keyTakeaways,
        activeVariant,
        title: data.title,
        // Serve the variant excerpt to the page so hero + meta rotate
        excerpt: activeVariant?.excerpt ?? data.excerpt,
        date: data.date,
        summary: data.summary,
        faq: data.faq,
    };
});
