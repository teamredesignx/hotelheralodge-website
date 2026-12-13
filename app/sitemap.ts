import type { MetadataRoute } from 'next';
import { LANGS, SECTIONS, SLUGS, langPath } from '@/lib/content';
import { SITE_URL } from '@/lib/hotel';
import { LEGAL, LEGAL_PATH } from '@/lib/legal';

export default function sitemap(): MetadataRoute.Sitemap {
  const slugs = ['', ...SECTIONS.map(s => SLUGS[s]), ...LEGAL.map(d => LEGAL_PATH(d.slug))];
  return LANGS.flatMap(l => slugs.map(slug => ({ url: SITE_URL + langPath(l, slug) })));
}
