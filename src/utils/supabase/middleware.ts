import { createServerClient } from '@supabase/ssr'
import { type NextRequest, NextResponse } from 'next/server'

export async function updateSession(request: NextRequest, requireAuth = false): Promise<NextResponse> {
    let supabaseResponse = NextResponse.next({
        request,
    })

    // Only auth-gated routes pay for a Supabase network round trip. Public pages
    // (the vast majority of traffic, and virtually all bot traffic) skip it.
    if (requireAuth) {
        const supabase = createServerClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder',
            {
                cookies: {
                    getAll() {
                        return request.cookies.getAll()
                    },
                    setAll(cookiesToSet) {
                        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
                        supabaseResponse = NextResponse.next({
                            request,
                        })
                        cookiesToSet.forEach(({ name, value, options }) =>
                            supabaseResponse.cookies.set(name, value, options)
                        )
                    },
                },
            }
        )

        // IMPORTANT: Avoid writing any logic between createServerClient and
        // supabase.auth.getUser(). A simple mistake could make it very hard to debug
        // issues with users being randomly logged out.
        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
            return NextResponse.redirect(new URL('/?login=true', request.url))
        }
    }

    // ── Geo: set country cookie for client-side currency auto-detection ──
    // Vercel injects x-vercel-ip-country on every request (ISO 3166-1 alpha-2).
    // In local/dev, default to 'US' so USD is the baseline.
    // The paywall reads this cookie to default Nigerian users to NGN and everyone else to USD.
    const vercelCountry = request.headers.get('x-vercel-ip-country');
    const isProd = process.env.NODE_ENV === 'production';
    const existing = request.cookies.get('optimage_country')?.value;

    // Only write the cookie when it's missing or actually changed (travel/VPN). Setting it on
    // every response added a Set-Cookie header to every page view and made responses uncacheable-looking.
    const desired = vercelCountry ?? (existing ? undefined : 'US');
    if (desired && desired !== existing) {
        supabaseResponse.cookies.set('optimage_country', desired, {
            path: '/',
            maxAge: 60 * 60 * 24, // 24 hours
            httpOnly: false, // must be readable by client-side JS
            sameSite: 'lax',
            secure: isProd,
        });
    }

    return supabaseResponse
}
