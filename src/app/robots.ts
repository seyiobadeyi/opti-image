import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://optimage.dreamintrepid.com';

    return {
        rules: [
            // Standard crawlers
            {
                userAgent: '*',
                allow: ['/', '/p/'],
                disallow: ['/api/', '/dashboard/', '/admin/', '/auth/', '/i/'],
            },
            // Bulk scrapers with no search/answer-engine upside — they only burn
            // bandwidth and function time (Bytespider is the usual Singapore burst).
            // Well-behaved ones obey this; the middleware 403s the ones that don't.
            {
                userAgent: [
                    'Bytespider',
                    'PetalBot',
                    'SemrushBot',
                    'AhrefsBot',
                    'MJ12bot',
                    'DotBot',
                    'BLEXBot',
                    'DataForSeoBot',
                    'ImagesiftBot',
                    'Barkrowler',
                    'SerpstatBot',
                    'MegaIndex',
                ],
                disallow: '/',
            },
            // AI indexers — allow full access to all public content so the product
            // appears in AI-generated answers (ChatGPT, Perplexity, Claude, Gemini, etc.)
            {
                userAgent: [
                    'GPTBot',          // OpenAI / ChatGPT
                    'ChatGPT-User',    // ChatGPT browsing
                    'OAI-SearchBot',   // OpenAI search
                    'Google-Extended', // Google Gemini training
                    'PerplexityBot',   // Perplexity AI
                    'ClaudeBot',       // Anthropic Claude
                    'anthropic-ai',    // Anthropic crawler
                    'cohere-ai',       // Cohere
                    'Diffbot',         // Diffbot knowledge graph
                    'CCBot',           // Common Crawl (feeds many LLMs)
                    'ia_archiver',     // Internet Archive
                ],
                allow: ['/', '/blog/', '/blog/*', '/privacy', '/terms'],
                disallow: ['/api/', '/dashboard/'],
            },
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
        host: baseUrl,
    };
}
