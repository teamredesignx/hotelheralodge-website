/* eslint-disable @next/next/no-img-element */
import FacebookButton from './FacebookButton';
import Gallery from './Gallery';
import PickupVideo from './PickupVideo';
import RoomShowcase from './RoomShowcase';
import Slideshow from './Slideshow';
import { DICT, digits, type Lang, type Section } from '@/lib/content';
import { BOOKING_URL, EMAIL, MAP_DIRECTIONS, MAP_EMBED, PHONES, WHATSAPP_URL } from '@/lib/hotel';
import { FOOD_SLIDES, GALLERY, ROOM_PHOTOS, photo, type Category } from '@/lib/media';

type Props = { lang: Lang };

export function Rooms({ lang }: Props) {
  const d = DICT[lang];
  return (
    <section className="band rooms-home rooms-x rooms-glance" id="rooms">
      <div className="wrap">
        <h2>{d.roomsTitle}</h2>
        <p className="lead">{d.roomsLead}</p>
        <RoomShowcase
          total={digits(lang, `0${d.rooms.length}`)}
          perks={d.roomsPerks}
          book={d.book}
          bookUrl={BOOKING_URL}
          rooms={d.rooms.map((r, i) => {
            const key = ROOM_PHOTOS[i];
            return { name: r.name, text: r.text, no: digits(lang, `0${i + 1}`), why: r.why, tags: r.tags, src: key ? photo(key).src : '/media/rooms/standard-hall.svg', note: key ? undefined : d.illustration };
          })}
        />
        <dl className="stay">
          <div><dt>{d.checkInLabel}</dt><dd>{d.checkIn}</dd></div>
          <div><dt>{d.checkOutLabel}</dt><dd>{d.checkOut}</dd></div>
          <div><dt>{d.priceLabel}</dt><dd>{d.price}</dd></div>
        </dl>
        <p className="note">{d.availability}</p>
      </div>
    </section>
  );
}

export function Meals({ lang }: Props) {
  const d = DICT[lang];
  return (
    <section className="band" id="dining">
      <div className="wrap split">
        <Slideshow items={FOOD_SLIDES.map(photo)} alt={d.mealsTitle} play={d.play} pause={d.pause} />
        <div>
          <p className="lead">{d.mealsText}</p>
          <a className="btn outline" href={WHATSAPP_URL}>{d.whatsapp}</a>
        </div>
      </div>
    </section>
  );
}

const FACT_ICONS = [
  <path key="a" d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  <path key="b" d="M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" />,
  <path key="c" d="M4 7h16v12H4zM8 7V5h8v2M12 11v4" />,
  <path key="d" d="M3 9a14 14 0 0 1 18 0M6 12.5a9 9 0 0 1 12 0M9 16a4 4 0 0 1 6 0M12 19.5h.01" />,
];

export function Pickup({ lang }: Props) {
  const d = DICT[lang];
  const k = d.pickupPage;
  return (
    <>
      <section className="pk-hero">
        <img className="pk-poster" src="/media/pickup/plane.jpg?v=4" alt="" />
        <PickupVideo poster="/media/pickup/plane.jpg?v=4" webm="/media/pickup/plane.webm?v=4" mp4="/media/pickup/plane.mp4?v=4" />
        <div className="wrap pk-hero-in">
          <p className="pk-kicker">{k.kicker}</p>
          <h1>{d.pickupTitle}</h1>
        </div>
      </section>

      <section className="pk-intro">
        <div className="wrap">
          <p className="pk-lead">{d.pickupText}</p>
          <div className="pk-actions">
            <a className="pk-btn" href={WHATSAPP_URL}>{k.whatsapp}</a>
          </div>
        </div>
      </section>

      <section className="pk-facts" aria-label={d.pickupTitle}>
        <ul className="wrap">
          {k.facts.map((f, i) => (
            <li key={f.t}>
              <span className="pk-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{FACT_ICONS[i]}</svg></span>
              <strong>{f.t}</strong>
              <span>{f.d}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="band pk-steps">
        <div className="wrap">
          <h2>{k.stepsTitle}</h2>
          <p className="pk-sub">{k.stepsLead}</p>
          <ol>
            {k.steps.map((st, i) => (
              <li key={st.t} className="reveal">
                <span className="pk-no">{digits(lang, String(i + 1))}</span>
                <h3>{st.t}</h3>
                <p>{st.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band alt pk-van">
        <div className="wrap pk-van-grid">
          <figure className="pk-van-photo reveal">
            <img {...photo('pickup/van')} alt={k.vanTitle} loading="lazy" />
            <figcaption>{k.vanTitle}</figcaption>
          </figure>
          <div className="pk-van-text">
            <p className="pk-van-p">{k.vanText}</p>
            <div className="pk-back">
              <h3>{k.backTitle}</h3>
              <p>{k.backText}</p>
            </div>
            <h3 className="pk-know-h">{k.knowTitle}</h3>
            <ul className="pk-know">
              {k.know.map(t => <li key={t}>{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="band pk-faq">
        <div className="wrap">
          <h2>{k.faqTitle}</h2>
          <div className="pk-faq-list">
            {k.faq.map(f => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pk-cta">
        <div className="wrap">
          <h2>{k.ctaTitle}</h2>
          <p>{k.ctaText}</p>
          <div className="pk-actions">
            <a className="pk-btn" href={WHATSAPP_URL}>{k.whatsapp}</a>
          </div>
        </div>
      </section>
    </>
  );
}

export function Photos({ lang }: Props) {
  const d = DICT[lang];
  const alts: Record<Category, string> = { rooms: d.roomAlt, building: d.buildingAlt, dining: d.filters.dining, around: d.filters.around, events: d.filters.events };
  const caption = (key: string, cat: Category) => (key === 'events/memento' ? d.eventMemento : key.startsWith('events/') ? d.eventCeremony : alts[cat]);
  const gallery = GALLERY.map(g => ({ ...photo(g.key), cat: g.cat, alt: caption(g.key, g.cat) }));
  return (
    <section className="band gallery-band" id="gallery">
      <div className="wrap">
        <Gallery items={gallery} filters={d.filters} close={d.close} prev={d.prev} next={d.next} of={d.galleryOf} hero={{ eyebrow: d.galleryTitle, title: d.galleryHeroTitle, text: d.galleryHeroText, cta: d.galleryHeroCta, drag: d.galleryHeroDrag }} />
      </div>
    </section>
  );
}

export function About({ lang }: Props) {
  const d = DICT[lang];
  const [founder, ...others] = d.team;
  const initial = (name: string) => Array.from(name)[0];
  return (
    <section className="band about-band" id="about">
      <div className="wrap">
        <div className="founder">
          <figure className="founder-photo reveal">
            <div className="founder-frame">
              <div className="founder-arch">
                <img src="/assets/Aslam-Rain.jpeg" width="1354" height="1600" alt={founder.name} loading="lazy" />
              </div>
              <figcaption className="founder-plate">
                <strong>{founder.name}</strong>
                <span>{founder.role}</span>
              </figcaption>
            </div>
            <img className="leaves founder-leaves" src="/assets/hhl-leaves-unique.png" alt="" loading="lazy" />
          </figure>
          <div className="founder-words">
            <p className="eyebrow">{d.aboutNote}</p>
            <blockquote className="founder-quote">
              <span className="founder-mark" aria-hidden="true">“</span>
              {d.quote}
            </blockquote>
            <p className="founder-sign"><b>{founder.name}</b> · {founder.role}</p>
            <p className="founder-about">{d.aboutGoal}</p>
          </div>
        </div>

        <h2 className="about-team-title">{d.aboutTeamTitle}</h2>
        <ul className="about-team">
          {others.map(m => (
            <li key={m.name}>
              <span className="about-initial" aria-hidden="true">{initial(m.name)}</span>
              <strong>{m.name}</strong>
              <span>{m.role}</span>
            </li>
          ))}
        </ul>

        <dl className="about-facts">
          {d.aboutFacts.map(f => (
            <div key={f.l}><dt>{f.n}</dt><dd>{f.l}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* title and short line shown in each page banner */
export function heading(lang: Lang, section: Section): [title: string, lead?: string] {
  const d = DICT[lang];
  return {
    dining: [d.mealsTitle],
    pickup: [d.pickupTitle],
    gallery: [d.galleryTitle],
    about: [d.aboutTitle],
  }[section] as [string, string?];
}

export const VIEWS: Record<Section, (props: Props) => React.ReactNode> = { dining: Meals, pickup: Pickup, gallery: Photos, about: About };
