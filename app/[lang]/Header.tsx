/* eslint-disable @next/next/no-img-element */
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { langPath, type Lang } from '@/lib/content';
import { FACEBOOK_URL, MAP_DIRECTIONS, WHATSAPP_URL } from '@/lib/hotel';

/* line icons for the menu, one per page, then the quick actions */
const ICONS: Record<string, string> = {
  rooms: 'M3 20V6m0 10h18v4M21 16v-4a3 3 0 0 0-3-3h-7v7M7 12.5a1.6 1.6 0 1 0 0-3.200 1.600 1.600 0 0 0 0 3.200Z',
  services: 'M3 18h18M5 18a7 7 0 0 1 14 0M12 11V8m-2 0h4',
  meals: 'M6 3v7a2 2 0 0 0 4 0V3M8 3v18M17 21V3c-2 1-3.500 4-3.500 8H17',
  'airport-pickup': 'M10.500 13.500 3 11v-2l8 1 5-5.500a2 2 0 0 1 3 3L14 13l1 8h-2l-2.500-7.500ZM8 16l-4 4',
  videos: 'M4 5h16v14H4zM10 9l5 3-5 3Z',
  gallery: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.500 9.500h.01',
  about: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-10v5m0-8h.01',
  contact: 'M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21Zm0-9a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z',
  call: 'M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z',
  chat: 'M4 20l1.300-4A8 8 0 1 1 8 18.700ZM9 10h6m-6 3h4',
  directions: 'M21 3 3 10.500l7.500 3 3 7.500Z',
  facebook: 'M14 21v-8h3l.500-4H14V7c0-1 .500-2 2-2h2V1.800A20 20 0 0 0 15.200 1.600C12.400 1.600 10 3.300 10 6.500V9H7v4h3v8Z',
};

const Icon = ({ name }: { name: string }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={ICONS[name]} />
  </svg>
);

type Props = {
  lang: Lang;
  brand: string;
  since: string;
  logo: string;
  nav: [slug: string, label: string][];
  langNames: [code: Lang, name: string][];
  phone: { label: string; tel: string };
  address: string;
  bookingUrl: string;
  text: { book: string; call: string; menu: string; close: string; language: string; directions: string };
};

export default function Header({ lang, brand, since, logo, nav, langNames, phone, address, bookingUrl, text }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  /* the page being viewed, without the language part: '' on the home page */
  const slug = usePathname().replace(/^\/(en|ne|hi)(?=\/|$)/, '').replace(/^\//, '');
  const contact = nav[nav.length - 1][0];

  /* shrinks the bar and fills the progress line */
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 30);
      header.current?.style.setProperty('--progress', String(max > 0 ? window.scrollY / max : 0));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [slug]);

  /* phone browsers grow the screen when their bars hide. --screen places the hero's words: it
     is only updated at the very top of the page, so they stay still while scrolling and settle
     just above the Call / Book buttons once the visitor is back at the top */
  useEffect(() => {
    let width = 0;
    const measure = () => {
      if (window.innerWidth === width && window.scrollY > 4) return;
      width = window.innerWidth;
      document.documentElement.style.setProperty('--screen', `${window.innerHeight}px`);
    };
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, { passive: true });
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure);
    };
  }, []);

  /* on phones the home hero has its own Call / Book buttons; the floating pair only appears
     once those have scrolled off the top */
  useEffect(() => {
    const root = document.documentElement;
    const onScroll = () => {
      const buttons = document.querySelector('.hero .actions');
      root.classList.toggle('past-hero', !!buttons && buttons.getBoundingClientRect().bottom < 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  /* the menu plays its closing animation first, then really closes */
  const close = () => {
    const menu = sheet.current;
    if (!menu?.open || menu.classList.contains('closing')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return menu.close();
    menu.classList.add('closing');
    window.setTimeout(() => {
      menu.close();
      menu.classList.remove('closing');
    }, 280);
  };

  /* the logo leads home; if already there, it glides back to the top */
  const goHome = (e: React.MouseEvent) => {
    close();
    if (slug !== '') return;
    e.preventDefault();
    window.scrollTo({ top: 0 });
  };

  /* the language can only be changed from the top of the home page */
  const onHome = slug === '';

  const languages = onHome && (
    <nav className="langs" aria-label={text.language}>
      {langNames.map(([code, name]) => (
        <a key={code} href={langPath(code, slug)} lang={code} aria-current={code === lang ? 'true' : undefined}>{name}</a>
      ))}
    </nav>
  );

  return (
    <>
      <header ref={header} className={`top${scrolled ? ' scrolled' : ''}${onHome ? '' : ' inner'}`}>
        <div className="strip">
          <div className="head-wrap strip-row">
            <a className="strip-address" href={MAP_DIRECTIONS} target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.200 7 13 7 13s7-7.800 7-13a7 7 0 0 0-7-7Zm0 9.500a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5Z" />
              </svg>
              <span>{address}</span>
            </a>
            <a className="strip-phone" href={`tel:${phone.tel}`}>{phone.label}</a>
            {languages}
          </div>
        </div>

        <div className="head-wrap head-row">
          <Link className="brand" href={langPath(lang)} onClick={goHome}>
            <img src={logo} alt={brand} width="92" height="92" />
          </Link>
          <div className="head-langs">{languages}</div>
          <div className="bar">
            <nav className="menu">
              {nav.map(([id, label]) => (
                <Link key={id} href={langPath(lang, id)} aria-current={slug === id ? 'page' : undefined}>{label}</Link>
              ))}
            </nav>
            <a className="book" href={bookingUrl}>
              {text.book} <span aria-hidden="true">→</span>
            </a>
            <button type="button" className="burger" aria-haspopup="dialog" aria-label={text.menu} onClick={() => { sheet.current?.showModal(); sheet.current?.focus(); }}>
              <b className="burger-text" aria-hidden="true">{text.menu}</b>
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog ref={sheet} tabIndex={-1} className="sheet" aria-label={text.menu} onCancel={e => { e.preventDefault(); close(); }}>
        <div className="sheet-head">
          <Link className="sheet-brand" href={langPath(lang)} onClick={goHome}>
            <img src={logo} alt="" width="52" height="55" />
            <strong>{brand}<small>{since}</small></strong>
          </Link>
          <button type="button" aria-label={text.close} onClick={close}>×</button>
        </div>
        <nav className="sheet-menu">
          {nav.map(([id, label]) => (
            <Link key={id} href={langPath(lang, id)} aria-current={slug === id ? 'page' : undefined} onClick={close}>
              <Icon name={id} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="sheet-foot">
          <div className="sheet-cta">
            <a className="btn outline" href={`tel:${phone.tel}`}><Icon name="call" />{text.call}</a>
            <a className="btn primary" href={bookingUrl}>{text.book}</a>
          </div>
          <div className="sheet-quick">
            <a href={WHATSAPP_URL}><Icon name="chat" />WhatsApp</a>
            <a href={MAP_DIRECTIONS} target="_blank" rel="noopener"><Icon name="directions" />{text.directions}</a>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener"><Icon name="facebook" />Facebook</a>
          </div>
          {!scrolled && languages}
        </div>
      </dialog>
    </>
  );
}
