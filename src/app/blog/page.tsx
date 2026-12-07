import type { Metadata } from 'next';
import BlogIndexView from './BlogIndexView';

// Static + ISR. New posts go live via the publish cron, which revalidates this
// path explicitly; the hourly revalidate is just a safety net.
export const revalidate = 3600;

export const metadata: Metadata = {
    title: 'The Optimage Journal: Web Performance Insights',
    description: 'Practical guides, data-driven research, and real-world insights on image optimization, web performance, and building faster digital products.',
    alternates: { canonical: '/blog' },
};

export default function BlogIndex(): React.JSX.Element {
    return <BlogIndexView page={1} />;
}
