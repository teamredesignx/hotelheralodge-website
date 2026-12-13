'use client';
import { useEffect, useState } from 'react';

type Prompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
type Text = {
  install: string;
  done: string;
  title: string;
  lead: string;
  iosSteps: [string, string, string];
  menuSteps: [string, string, string];
  iosBottom: string;
  iosTop: string;
  menuWhere: string;
  insecure: string;
  close: string;
};

const TEXT: Record<string, Text> = {
  en: {
    install: 'Install this site as an app',
    done: 'Installed. Open it from your home screen.',
    title: 'Install Hotel Hera Lodge as an app',
    lead: 'Open it like an app, in full screen, in three taps.',
    iosSteps: ['Tap the Share button', 'Scroll down and tap “Add to Home Screen”', 'Tap “Add” in the top corner'],
    menuSteps: ['Open the browser menu (⋮ or ⋯)', 'Tap “Install app” or “Add to Home screen”', 'Tap “Install” or “Add” to confirm'],
    iosBottom: 'In Safari on iPhone, the Share button is in the bar at the bottom of the screen.',
    iosTop: 'In Chrome, Edge, Firefox and Safari on iPad, the Share button is at the top, next to the address bar.',
    menuWhere: 'The menu button is at the top right of the browser. In Samsung Internet it is in the bar at the bottom.',
    insecure: 'A full install needs the secure (https) address of the site. On this address, “Add to Home screen” adds a shortcut.',
    close: 'Close',
  },
  ne: {
    install: 'यो साइटलाई एपको रूपमा इन्स्टल गर्नुहोस्',
    done: 'इन्स्टल भयो। होम स्क्रिनबाट खोल्नुहोस्।',
    title: 'होटल हेरा लजलाई एपको रूपमा इन्स्टल गर्नुहोस्',
    lead: 'एपजस्तै, पूरा स्क्रिनमा, तीन ट्यापमा खोल्नुहोस्।',
    iosSteps: ['Share बटन थिच्नुहोस्', 'तल स्क्रोल गरी “Add to Home Screen” थिच्नुहोस्', 'माथिको कुनामा “Add” थिच्नुहोस्'],
    menuSteps: ['ब्राउजरको मेनु (⋮ वा ⋯) खोल्नुहोस्', '“Install app” वा “Add to Home screen” थिच्नुहोस्', 'पक्का गर्न “Install” वा “Add” थिच्नुहोस्'],
    iosBottom: 'आइफोनको Safari मा Share बटन स्क्रिनको तलको पट्टीमा हुन्छ।',
    iosTop: 'Chrome, Edge, Firefox र आइप्याडको Safari मा Share बटन माथि, ठेगाना पट्टीको छेउमा हुन्छ।',
    menuWhere: 'मेनु बटन ब्राउजरको माथि दायाँतिर हुन्छ। Samsung Internet मा तलको पट्टीमा हुन्छ।',
    insecure: 'पूर्ण इन्स्टलका लागि साइटको सुरक्षित (https) ठेगाना चाहिन्छ। यो ठेगानामा “Add to Home screen” ले सर्टकट मात्र थप्छ।',
    close: 'बन्द गर्नुहोस्',
  },
  hi: {
    install: 'इस साइट को ऐप के रूप में इंस्टॉल करें',
    done: 'इंस्टॉल हो गया। इसे होम स्क्रीन से खोलें।',
    title: 'होटल हेरा लॉज को ऐप के रूप में इंस्टॉल करें',
    lead: 'ऐप की तरह, पूरी स्क्रीन पर, तीन टैप में खोलें।',
    iosSteps: ['Share बटन दबाएँ', 'नीचे स्क्रॉल करें और “Add to Home Screen” दबाएँ', 'ऊपर कोने में “Add” दबाएँ'],
    menuSteps: ['ब्राउज़र का मेनू (⋮ या ⋯) खोलें', '“Install app” या “Add to Home screen” दबाएँ', 'पुष्टि के लिए “Install” या “Add” दबाएँ'],
    iosBottom: 'आईफ़ोन के Safari में Share बटन स्क्रीन की नीचे वाली पट्टी में होता है।',
    iosTop: 'Chrome, Edge, Firefox और आईपैड के Safari में Share बटन ऊपर, पता पट्टी के पास होता है।',
    menuWhere: 'मेनू बटन ब्राउज़र के ऊपर दाईं ओर होता है। Samsung Internet में यह नीचे वाली पट्टी में होता है।',
    insecure: 'पूरे इंस्टॉल के लिए साइट का सुरक्षित (https) पता चाहिए। इस पते पर “Add to Home screen” केवल शॉर्टकट जोड़ता है।',
    close: 'बंद करें',
  },
};

const isApple = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
/* iOS "Share": a box with an arrow leaving the top */
const ShareIcon = () => <Svg><path d="M12 15V3m0 0L8 7m4-4 4 4M7 10H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1" /></Svg>;
/* browser menu: three dots */
const MenuIcon = () => <Svg><circle cx="12" cy="5" r="1.4" fill="currentColor" /><circle cx="12" cy="12" r="1.4" fill="currentColor" /><circle cx="12" cy="19" r="1.4" fill="currentColor" /></Svg>;
const AddIcon = () => <Svg><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><path d="M12 8v8M8 12h8" /></Svg>;
const OkIcon = () => <Svg><path d="m5 12.5 4.5 4.5L19 7.5" /></Svg>;

/* "Install this site as an app" button.
 * Where the browser offers its own install prompt (Chrome, Edge, Samsung Internet on https or localhost) it opens that prompt.
 * On every other phone or browser (iPhone and iPad, Android without a prompt, Firefox, a page that is not on https) it opens a
 * step-by-step sheet with the right steps for that device. The button hides once the site is installed. */
export default function InstallButton({ lang }: { lang: string }) {
  const t = TEXT[lang] ?? TEXT.en;
  const [prompt, setPrompt] = useState<Prompt | null>(null);
  const [note, setNote] = useState('');
  const [sheet, setSheet] = useState<null | { apple: boolean; top: boolean; secure: boolean }>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone) { setInstalled(true); return; }

    if (window.isSecureContext && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});

    const w = window as Window & { __pwaPrompt?: Prompt | null };
    if (w.__pwaPrompt) setPrompt(w.__pwaPrompt);
    const onPrompt = () => setPrompt(w.__pwaPrompt ?? null);
    const onInstalled = () => { setPrompt(null); setNote(t.done); window.setTimeout(() => setInstalled(true), 4000); };
    window.addEventListener('pwa-ready', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('pwa-ready', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, [t.done]);

  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSheet(null); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [sheet]);

  if (installed) return null;

  const openSheet = () => {
    const ua = navigator.userAgent;
    const apple = isApple();
    /* Chrome, Edge and Firefox on iOS, and Safari on iPad, keep Share beside the address bar; Safari on iPhone keeps it at the bottom.
     * Elsewhere the browser menu is at the top right, except Samsung Internet, which keeps it at the bottom. */
    const top = apple ? /CriOS|EdgiOS|FxiOS|OPiOS/.test(ua) || /iPad/.test(ua) || !/iPhone|iPod/.test(ua) : !/SamsungBrowser/.test(ua);
    setNote('');
    setSheet({ apple, top, secure: window.isSecureContext });
  };

  const click = async () => {
    if (prompt) {
      setNote('');
      try {
        await prompt.prompt();
        const choice = await prompt.userChoice;
        if (choice.outcome === 'accepted') setNote(t.done);
        setPrompt(null);
        return;
      } catch {
        setPrompt(null);
      }
    }
    openSheet();
  };

  const icons = sheet?.apple ? [<ShareIcon key="a" />, <AddIcon key="b" />, <OkIcon key="c" />] : [<MenuIcon key="a" />, <AddIcon key="b" />, <OkIcon key="c" />];
  const steps = sheet?.apple ? t.iosSteps : t.menuSteps;
  const where = sheet ? (sheet.apple ? (sheet.top ? t.iosTop : t.iosBottom) : t.menuWhere) : '';

  return (
    <span className="pwa">
      <button type="button" className="pwa-btn" onClick={click} aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14" />
        </svg>
        {t.install}
      </button>
      {note && <span className="pwa-hint" role="status">{note}</span>}
      {sheet && (
        <div className="pwa-sheet-wrap" onClick={() => setSheet(null)}>
          <div className="pwa-sheet" role="dialog" aria-modal="true" aria-labelledby="pwa-title" onClick={e => e.stopPropagation()}>
            <button type="button" className="pwa-x" onClick={() => setSheet(null)} aria-label={t.close}>×</button>
            <img className="pwa-app" src="/icons/icon-192.png" alt="" width="64" height="64" />
            <h2 id="pwa-title">{t.title}</h2>
            <p className="pwa-lead">{t.lead}</p>
            <ol className="pwa-steps">
              {steps.map((s, i) => (
                <li key={i}>
                  <span className="pwa-no">{i + 1}</span>
                  <span className="pwa-ic">{icons[i]}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <p className="pwa-find">{where}</p>
            {!sheet.secure && <p className="pwa-find pwa-warn">{t.insecure}</p>}
            <span className="pwa-arrow" aria-hidden="true">{sheet.top ? '↑' : '↓'}</span>
          </div>
        </div>
      )}
    </span>
  );
}
