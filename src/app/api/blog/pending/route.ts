/**
 * GET /api/blog/pending
 *
 * Called every ~10 minutes by the Railway server's BlogPublishTriggerService.
 * Finds posts whose scheduled `date` fell since the caller's last tick (`?since=`)
 * (i.e. they just went live), force-revalidates their pages + the blog index +
 * sitemap so the next visitor/crawler gets fresh content immediately, and
 * reports their URLs back so the caller can submit them to IndexNow.
 *
 * This is what makes "6 posts committed at once, staggered through the day"
 * actually staggered: the post files can already be deployed, but nothing
 * announces or force-refreshes a slug until its `date` has genuinely passed.
 *
 * Auth: ?secret=<REVALIDATE_SECRET> query param.
 */

import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getSortedPostsData } from '@/lib/markdown';

export const runtime = 'nodejs';

// Fallback lookback when the caller doesn't say when it last checked. The Railway
// trigger passes `?since=<epoch ms of its previous tick>` so windows tile exactly:
// no post is announced twice and none is skipped.
const DEFAULT_WINDOW_MINUTES = 10;
const MAX_WINDOW_MINUTES = 120;

export async function GET(request: NextRequest) {
    const secret = process.env.REVALIDATE_SECRET;
    const querySecret = request.nextUrl.searchParams.get('secret');
    if (!secret || querySecret !== secret) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://optimage.dreamintrepid.com';
    const now = Date.now();
    const sinceParam = Number(request.nextUrl.searchParams.get('since'));
    const maxLookback = now - MAX_WINDOW_MINUTES * 60 * 1000;
    const since = Number.isFinite(sinceParam) && sinceParam > 0
        ? Math.max(sinceParam, maxLookback)
        : now - DEFAULT_WINDOW_MINUTES * 60 * 1000;

    const justPublished = getSortedPostsData().filter((post) => {
        const publishedAt = new Date(post.date).getTime();
        return publishedAt <= now && publishedAt > since;
    });

    // Targeted invalidation only. The old `revalidatePath('/blog', 'layout')` threw
    // away the cache for EVERY blog page (hundreds) on each publish, forcing each to
    // be re-rendered by the next visitor/crawler — a major Fluid CPU burn.
    for (const post of justPublished) {
        revalidatePath(`/blog/${post.slug}`, 'page');
    }
    if (justPublished.length > 0) {
        revalidatePath('/blog', 'page');
        revalidatePath('/sitemap.xml');
    }

    return NextResponse.json({
        published: justPublished.map((post) => ({
            slug: post.slug,
            title: post.title,
            url: `${siteUrl}/blog/${post.slug}`,
        })),
    });
}
