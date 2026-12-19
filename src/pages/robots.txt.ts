import { canonicalUrl } from '../lib/urls';

export function GET() {
	return new Response(`User-agent: *
Allow: /

Sitemap: ${canonicalUrl('/sitemap-index.xml')}
`);
}
