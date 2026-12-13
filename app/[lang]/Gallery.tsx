'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from 'react';
import Dome from './Dome';
import type { Category } from '@/lib/media';

type Item = { src: string; width: number; height: number; alt: string; cat: Category };
type Props = {
  items: Item[];
  filters: Record<'all' | Category, string>;
  close: string;
  prev: string;
  next: string;
  of: string;
  hero: { eyebrow: string; title: string; text: string; cta: string; drag: string };
};

/* the order of the "chapters" down the page */
const CHAPTERS: Category[] = ['rooms', 'building', 'dining', 'around', 'events'];
const ORDER: ('all' | Category)[] = ['all', ...CHAPTERS];

/* Gallery as photo chapters: a big number and title for each category and a different layout for each
 * (staggered rooms, a masonry for the building and meals, tilted polaroids for events), with a full-screen
 * viewer (arrow keys, swipe, caption and counter). The category chips narrow it to one chapter. */
export default function Gallery({ items, filters, close, prev, next, of, hero }: Props) {
  const [filter, setFilter] = useState<'all' | Category>('all');
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);

  const chapters = CHAPTERS.filter(c => filter === 'all' || filter === c)
    .map(cat => ({ cat, items: items.filter(i => i.cat === cat) }))
    .filter(c => c.items.length > 0);
  const flat = chapters.flatMap(c => c.items);
  const current = flat[index] ?? flat[0];
  const step = (by: number) => setIndex(i => (i + by + flat.length) % flat.length);
  const count = (f: 'all' | Category) => (f === 'all' ? items.length : items.filter(i => i.cat === f).length);
  const chips = ORDER.filter(f => count(f) > 0);
  const neighbour = (by: number) => flat[(index + by + flat.length) % flat.length];

  /* photos fade up as they scroll into view */
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const cards = [...el.querySelectorAll<HTMLElement>('.gc-card')];
    cards.forEach(c => c.classList.add('gc-wait'));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('gc-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    cards.forEach(c => io.observe(c));
    return () => io.disconnect();
  }, [filter]);

  /* the sphere uses small square thumbnails; a tap finds the full photo and opens the viewer on it */
  const domePhotos = items.map(i => ({ thumb: i.src.replace('/media/', '/media/thumbs/'), full: i.src, alt: i.alt }));
  const openFromDome = (full: string) => {
    const at = CHAPTERS.flatMap(c => items.filter(i => i.cat === c)).findIndex(i => i.src === full);
    setFilter('all');
    setIndex(Math.max(0, at));
    requestAnimationFrame(() => requestAnimationFrame(() => dialog.current?.showModal()));
  };

  /* the pinned category chips sit just under the fixed page header, whatever height it has on this screen */
  useEffect(() => {
    const header = document.querySelector<HTMLElement>('header.top');
    const el = root.current;
    if (!header || !el) return;
    const set = () => el.style.setProperty('--hdr', Math.round(header.getBoundingClientRect().bottom) + 'px');
    set();
    const ro = new ResizeObserver(set);
    ro.observe(header);
    window.addEventListener('resize', set);
    window.addEventListener('scroll', set, { passive: true });
    return () => { ro.disconnect(); window.removeEventListener('resize', set); window.removeEventListener('scroll', set); };
  }, []);

  /* after a tab is picked, bring the tabs to the top of the screen so that category's photos sit right under them */
  const showTabs = () => {
    requestAnimationFrame(() => {
      const top = document.getElementById('chapters');
      const header = document.querySelector<HTMLElement>('header.top');
      if (!top) return;
      const y = top.getBoundingClientRect().top + window.scrollY - (header ? header.getBoundingClientRect().height : 0) - 6;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    });
  };

  let n = -1;
  return (
    <div ref={root}>
      <section className="g-hero">
        <div className="g-hero-text">
          <p className="g-eyebrow">{hero.eyebrow}</p>
          <h2>{hero.title}</h2>
          <p className="g-hero-p">{hero.text}</p>
          <a className="g-cta" href="#chapters">{hero.cta}</a>
          <p className="g-drag"><span aria-hidden="true">↔</span> {hero.drag}</p>
        </div>
        <Dome photos={domePhotos} onOpen={openFromDome} label={hero.eyebrow} />
      </section>

      <div id="chapters" className="g-chapters">
      <div className="chips g-chips">
        {chips.map(f => (
          <button key={f} type="button" aria-pressed={f === filter} onClick={() => { setFilter(f); setIndex(0); showTabs(); }}>
            {filters[f]}<span className="g-count">{count(f)}</span>
          </button>
        ))}
      </div>

      {chapters.map((ch, ci) => (
        <section key={ch.cat + filter} className={`gc gc-${ch.cat}`} aria-label={filters[ch.cat]}>
          <header className="gc-head">
            <span className="gc-no" aria-hidden="true">{String(CHAPTERS.indexOf(ch.cat) + 1).padStart(2, '0')}</span>
            <h3>{filters[ch.cat]}</h3>
            <span className="gc-n">{ch.items.length}</span>
          </header>
          <ul className="gc-list">
            {ch.items.map(p => {
              n += 1;
              const at = n;
              return (
                <li key={p.src} className="gc-card" style={{ ['--k' as string]: at % 4 }}>
                  <button type="button" onClick={() => { setIndex(at); dialog.current?.showModal(); }} aria-label={p.alt}>
                    <span className="gc-frame">
                      <img src={p.src} width={p.width} height={p.height} alt={p.alt} loading={at < 4 ? 'eager' : 'lazy'} />
                      <span className="g-shade" aria-hidden="true" />
                      <span className="g-zoom" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg>
                      </span>
                    </span>
                    {ch.cat === 'events' && <span className="gc-cap">{p.alt}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      </div>

      <dialog
        ref={dialog}
        className="viewer"
        onKeyDown={e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }}
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onTouchStart={e => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (touch.current === null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          touch.current = null;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        }}
      >
        <figure className="v-fig">
          <img key={current.src} src={current.src} width={current.width} height={current.height} alt={current.alt} />
          <figcaption className="v-cap">
            <span className="v-no">{index + 1} <i>{of}</i> {flat.length}</span>
            <span className="v-text">{current.alt}</span>
          </figcaption>
        </figure>
        <img className="v-pre" src={neighbour(1).src} alt="" aria-hidden="true" />
        <img className="v-pre" src={neighbour(-1).src} alt="" aria-hidden="true" />
        <button type="button" className="v-close" aria-label={close} onClick={() => dialog.current?.close()}>✕</button>
        <button type="button" className="v-prev" aria-label={prev} onClick={() => step(-1)}>‹</button>
        <button type="button" className="v-next" aria-label={next} onClick={() => step(1)}>›</button>
      </dialog>
    </div>
  );
}
