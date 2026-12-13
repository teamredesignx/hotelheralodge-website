import type { Metadata } from 'next';
import { DICT, LANGS, langPath, type Lang } from '@/lib/content';
import { photo } from '@/lib/media';

/* title, description and language links for one page; slug '' is the home page */
export function pageMeta(lang: Lang, slug: string, title: string): Metadata {
  const d = DICT[lang];
  const url = langPath(lang, slug);
  return {
    title,
    description: d.metaDesc,
    alternates: { canonical: url, languages: Object.fromEntries(LANGS.map(l => [l, langPath(l, slug)])) },
    openGraph: { title, description: d.metaDesc, url, siteName: d.name, type: 'website', images: [photo('building/night-tall').src] },
  };
}
