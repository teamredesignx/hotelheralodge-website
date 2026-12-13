/* eslint-disable @next/next/no-img-element */
import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import BackToTop from './BackToTop';
import FacebookButton from './FacebookButton';
import Header from './Header';
import InstallButton from './InstallButton';
import { DICT, LANGS, LANG_NAMES, SECTIONS, SLUGS, digits, isLang, langPath } from '@/lib/content';
import { BOOKING_URL, EMAIL, FACEBOOK_URL, GEO_POINT, MAP_DIRECTIONS, MAP_EMBED, PHONES, SITE_URL, WHATSAPP_URL } from '@/lib/hotel';
import { LEGAL, LEGAL_PATH } from '@/lib/legal';
import { photo } from '@/lib/media';
import '../globals.css';

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map(lang => ({ lang }));
export const viewport: Viewport = { themeColor: '#004e7a' };
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'Hotel Hera Lodge',
  appleWebApp: { capable: true, title: 'Hera Lodge', statusBarStyle: 'default' },
};

export default async function Layout({ children, params }: Props & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = DICT[lang];

  /* lets search engines show the name, address and phone */
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: 'Hotel Hera Lodge',
    url: SITE_URL,
    image: SITE_URL + photo('building/night-tall').src,
    logo: SITE_URL + '/assets/hhl-logo-pdf.png',
    telephone: PHONES.map(p => p.tel),
    email: EMAIL,
    foundingDate: '2010',
    address: { '@type': 'PostalAddress', streetAddress: 'Sambhu Marg, Road No. 5, Tilganga', addressLocality: 'Kathmandu', postalCode: '44600', addressCountry: 'NP' },
    geo: { '@type': 'GeoCoordinates', latitude: GEO_POINT.lat, longitude: GEO_POINT.lng },
    sameAs: [FACEBOOK_URL],
  };

  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/fonts/montserrat-var.woff2" as="font" type="font/woff2" crossOrigin="" />
        {/* keeps the browser's install prompt until the Install button is ready for it */}
        <script dangerouslySetInnerHTML={{ __html: "window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__pwaPrompt=e;window.dispatchEvent(new Event('pwa-ready'))});window.addEventListener('appinstalled',function(){window.__pwaPrompt=null})" }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <a className="skip" href="#main">{d.skip}</a>

        <Header
          lang={lang}
          brand={d.name}
          since={d.since}
          logo={`/assets/${d.logo}`}
          nav={SECTIONS.map(s => [SLUGS[s], d.nav[s]])}
          langNames={LANGS.map(l => [l, LANG_NAMES[l]])}
          phone={{ tel: PHONES[0].tel, label: digits(lang, PHONES[0].label) }}
          address={d.address}
          bookingUrl={BOOKING_URL}
          text={{ book: d.book, call: d.call, menu: d.menu, close: d.close, language: d.language, directions: d.directions }}
        />

        <main id="main">{children}</main>

      <footer>
        <div className="wrap ft">
          <div className="ft-col">
            <h2>{d.servicesTitle}</h2>
            <ul className="ft-list">
              {d.services.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>

          <div className="ft-col">
            <h2>{d.footContact}</h2>
            <ul className="ft-contact">
              <li>
                <span className="ft-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" /></svg></span>
                <address>{d.address}</address>
              </li>
              {PHONES.map(ph => (
                <li key={ph.tel}>
                  <span className="ft-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z" /></svg></span>
                  <a href={`tel:${ph.tel}`}>{digits(lang, ph.label)}</a>
                </li>
              ))}
              <li>
                <span className="ft-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></svg></span>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <span className="ft-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M4 20l1.3-4.2A8 8 0 1 1 8.2 18.7L4 20Z" /></svg></span>
                <a href={WHATSAPP_URL}>{d.whatsapp}</a>
              </li>
            </ul>
          </div>

          <div className="ft-col ft-map">
            <iframe src={MAP_EMBED.replace('z=17', 'z=18')} title={d.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a href={MAP_DIRECTIONS} target="_blank" rel="noopener">{d.directions} <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div className="wrap foot-top">
          <img className="foot-mark" src={`/assets/${d.cover.replace('.svg', '-light.svg')}`} alt={d.name} width="712" height="362" loading="lazy" />
          <p>{d.aboutText}</p>
        </div>
        <div className="wrap foot-fb">
          <FacebookButton label={d.facebook} />
          <InstallButton lang={lang} />
        </div>
        <nav className="wrap foot-legal" aria-label="Legal">
          {LEGAL.map(doc => (
            <Link key={doc.slug} href={langPath(lang, LEGAL_PATH(doc.slug))}>{doc.label[lang]}</Link>
          ))}
        </nav>
        <div className="wrap foot">
          <p>©{digits(lang, String(new Date().getFullYear()))} {d.name}. {d.rights}</p>
          <p className="made">
            {d.designBy}
            <svg viewBox="0 0 24 24" width="18" height="18" role="img" aria-label="love">
              <path fill="currentColor" d="M12 21s-8.5-5.3-8.5-11.4A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 8.5 3.2C20.5 15.7 12 21 12 21Z" />
            </svg>
            {lang === 'en' && <span>by</span>}
            <a href="https://teamredesign.com" target="_blank" rel="noopener">Team Redesign <span aria-hidden="true">↗</span></a>
          </p>
        </div>
      </footer>

      <BackToTop label={d.toTop} />

      </body>
    </html>
  );
}
