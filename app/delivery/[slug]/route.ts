import { deliveries } from '../projects';
import { DELIVERY_TEMPLATE } from '../template';

// Serves a standalone client delivery page (no site nav or footer) at /delivery/<slug>.
// Private by design: noindex header, blocked in robots.txt, not listed in the sitemap.

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

export function generateStaticParams() {
  return Object.keys(deliveries).map((slug) => ({ slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = deliveries[slug.toLowerCase()];
  if (!d) {
    return new Response('Not found', { status: 404, headers: { 'X-Robots-Tag': 'noindex, nofollow' } });
  }

  // JSON inside a <script> tag: escape "<" so no value can close the tag.
  const data = JSON.stringify(d).replace(/</g, '\\u003c');
  const html = DELIVERY_TEMPLATE
    .replace('__TITLE__', escapeHtml(`${d.company} Project Delivery | Rojas Photography`))
    .replace('__DATE__', escapeHtml(d.delivered))
    .replace('__DATA__', () => data);

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
