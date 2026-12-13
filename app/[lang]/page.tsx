/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Rooms } from './sections';
import { DICT, isLang } from '@/lib/content';
import { BOOKING_URL, PHONES } from '@/lib/hotel';
import { photo } from '@/lib/media';
import { pageMeta } from '@/lib/meta';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? pageMeta(lang, '', DICT[lang].metaTitle) : {};
}

export default async function Home({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = DICT[lang];
  const [road, number, ...town] = d.address.split(', ');
  const street = `${road}, ${number},`;
  /* on phones the English headline breaks after "guest house" */
  const [lineStart, lineEnd] = d.heroLine.split(/(?<=guest house) /);

  return (
    <>
        <section className="hero" id="top">
          <img className="hero-bg" src={photo('building/night-tall').src} alt="" />
          <img className="hero-side" src="/media/building/night-hero.jpg" alt={d.buildingAlt} fetchPriority="high" />
          {/* phones only: computers show it in the header strip */}
          <p className="hero-address">
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
            </svg>
            <span>{street}<br />{town.join(', ')}</span>
          </p>
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1>
                <img src={`/assets/${d.cover.replace('.svg', '-light.svg')}`} alt={d.name} width="712" height="386" fetchPriority="high" />
                <span className="hero-name" aria-hidden="true">{d.name}</span>
                <span className="hero-since">{d.since}</span>
              </h1>
              <p className="hero-line">{lineStart}{lineEnd && <> <br className="line-br" />{lineEnd}</>}</p>
              <p className="hero-sub">{d.heroSub}</p>
              <div className="actions">
                <a className="btn primary" href={BOOKING_URL}>{d.book}</a>
                <a className="btn glass" href={`tel:${PHONES[0].tel}`}>{d.call}</a>
              </div>
            </div>
          </div>
        </section>

        <Rooms lang={lang} />
    </>
  );
}
