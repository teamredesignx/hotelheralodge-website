/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DICT, isLang } from '@/lib/content';
import { LEGAL, LEGAL_PATH, LEGAL_TEXT, LEGAL_UPDATED, findLegal } from '@/lib/legal';
import { photo } from '@/lib/media';
import { pageMeta } from '@/lib/meta';

type Props = { params: Promise<{ lang: string; doc: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LEGAL.map(d => ({ doc: d.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, doc } = await params;
  const page = findLegal(doc);
  if (!isLang(lang) || !page) return {};
  return pageMeta(lang, LEGAL_PATH(doc), `${page.label[lang]} · ${DICT[lang].name}`);
}

export default async function LegalPage({ params }: Props) {
  const { lang, doc } = await params;
  const page = findLegal(doc);
  if (!isLang(lang) || !page) notFound();
  const t = LEGAL_TEXT[lang];

  return (
    <>
      <div className="banner">
        <img src={photo('building/night-tall').src} alt="" />
        <div className="wrap">
          <h1>{page.label[lang] === page.title ? page.title : `${page.label[lang]}`}</h1>
          <p>{lang === 'en' ? page.lead : t.note}</p>
        </div>
      </div>
      <section className="band">
        <article className="wrap legal" lang="en">
          <p className="legal-date">{t.updated}: {LEGAL_UPDATED}</p>
          {lang !== 'en' && <p className="legal-note" lang={lang}>{t.note}</p>}
          <h2 className="legal-title">{page.title}</h2>
          <p className="legal-lead">{page.lead}</p>
          {page.sections.map(s => (
            <section key={s.h} className="legal-sec">
              <h3>{s.h}</h3>
              {s.p?.map((text, i) => <p key={i}>{text}</p>)}
              {s.ul && <ul>{s.ul.map(item => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
        </article>
      </section>
    </>
  );
}
