/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { VIEWS, heading } from '../sections';
import { DICT, SECTIONS, SLUGS, isLang } from '@/lib/content';
import { photo } from '@/lib/media';
import { pageMeta } from '@/lib/meta';

type Props = { params: Promise<{ lang: string; section: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SECTIONS.map(s => ({ section: SLUGS[s] }));

const find = (slug: string) => SECTIONS.find(s => SLUGS[s] === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, section } = await params;
  const key = find(section);
  if (!isLang(lang) || !key) return {};
  return pageMeta(lang, section, `${DICT[lang].nav[key]} · ${DICT[lang].name}`);
}

export default async function SectionPage({ params }: Props) {
  const { lang, section } = await params;
  const key = find(section);
  if (!isLang(lang) || !key) notFound();
  const View = VIEWS[key];
  const [title, lead] = heading(lang, key);

  return (
    <>
      {key !== 'pickup' && (
      <div className="banner">
        <img src={photo('building/night-tall').src} alt="" />
        <div className="wrap">
          <h1>{title}</h1>
          {lead && <p>{lead}</p>}
        </div>
      </div>
      )}
      <View lang={lang} />
    </>
  );
}
