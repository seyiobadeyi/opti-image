import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/utils/supabase/middleware'

/**
 * Paths that only vulnerability scanners / exploit bots request. This app has none of
 * them, so answer 404 here, at the edge, for pennies — instead of letting the request
 * fall through to the `[handle]/[slug]` page, which would spin up a Node function and
 * call the Railway API for every probe (that was a big slice of the Fluid CPU burn).
 */
const SCANNER_PATH =
    /(?:\.(?:php\d?|asp|aspx|jsp|cgi|env|git|svn|bak|sql|ini|ya?ml|log|zip|tar|gz|rar|7z)(?:$|\/)|^\/(?:wp-(?:admin|content|includes|login|json|config)|xmlrpc|phpmyadmin|pma|cgi-bin|vendor|actuator|boaform|owa|ecp|autodiscover|solr|jenkins|HNAP1|server-status|telescope|_profiler|\.(?:aws|git|env|ds_store|svn))(?:\/|$))/i

/**
 * Crawlers that add load and no value for this site (SEO-tool scrapers, bulk
 * harvesters, and ByteDance's Bytespider — the usual source of Singapore traffic
 * bursts). Verified search / AI-answer bots (Googlebot, Bingbot, GPTBot,
 * OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot…) are deliberately NOT here.
 */
const BLOCKED_UA =
    /(?:bytespider|petalbot|semrushbot|ahrefsbot|mj12bot|dotbot|blexbot|dataforseobot|imagesiftbot|barkrowler|serpstatbot|seokicks|megaindex|zoominfobot|scrapy|python-requests|libwww-perl|aiohttp|go-http-client)/i

const PROTECTED_PREFIXES = ['/admin', '/dashboard']

function plain(status: number, body = ''): NextResponse {
    return new NextResponse(body, {
        status,
        headers: {
            'content-type': 'text/plain; charset=utf-8',
            // Let Vercel's CDN absorb repeat probes for the same URL.
            'cache-control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
    })
}

export async function middleware(request: NextRequest) {
    const { pathname, searchParams } = request.nextUrl;

    // 1. Scanner / exploit probes → cheap 404 (no function, no origin fetch).
    if (SCANNER_PATH.test(pathname)) {
        return plain(404, 'Not found');
    }

    // 2. Unwanted bulk crawlers → 403. Never applied to API/auth/webhook paths that
    //    legitimate server-to-server callers (curl-like UAs) may hit.
    const ua = request.headers.get('user-agent') ?? '';
    if (!pathname.startsWith('/api/') && !pathname.startsWith('/auth/') && BLOCKED_UA.test(ua)) {
        return plain(403, 'Forbidden');
    }

    // If Supabase redirects to any page other than /auth/callback with an OAuth
    // code (happens when the Supabase dashboard Site URL is set to "/" instead
    // of "/auth/callback"), forward it so the code gets properly exchanged.
    const code = searchParams.get('code');
    if (code && !pathname.startsWith('/auth/callback')) {
        const callbackUrl = new URL('/auth/callback', request.url);
        callbackUrl.searchParams.set('code', code);
        // Preserve where the user originally landed as the post-auth destination,
        // but fall back to dashboard for root-level redirects.
        const next = pathname === '/' ? '/dashboard/optimize' : pathname;
        callbackUrl.searchParams.set('next', next);
        return NextResponse.redirect(callbackUrl);
    }

    // 3. Only auth-gated routes need a Supabase round trip. Everything else
    //    (blog, tools, public galleries — i.e. almost all bot traffic) skips it.
    const needsAuth = PROTECTED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
    return await updateSession(request, needsAuth);
}

export const config = {
    matcher: [
        /*
         * Match all request paths except:
         * - _next/static, _next/image, favicon.ico
         * - common static asset extensions served from /public
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|map|woff2?|ttf|mp4|webm)$).*)',
    ],
}
