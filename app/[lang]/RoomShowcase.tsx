'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from 'react';

export type ShowRoom = { name: string; text: string; src: string; no: string; why: string; tags: string[]; note?: string };

/* rooms: the section's background is the room's own photo, blurred; in front a row of photos with the
 * chosen room in the middle and its neighbours showing at the sides, the
 * room's name and Book now, and a picker whose active thumbnail fills like a timer while the rooms
 * change by themselves. Any tap or swipe by the visitor stops the automatic change. */
export default function RoomShowcase({ rooms, total, perks, book, bookUrl }: {
  rooms: ShowRoom[]; total: string; perks: string; book: string; bookUrl: string
}) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const touch = useRef<[number, number] | null>(null);
  const count = rooms.length;
  const go = (n: number) => { setAuto(false); setI((n + count) % count); };
  const room = rooms[i];

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => setI(n => (n + 1) % count), 6000);
    return () => window.clearTimeout(timer);
  }, [auto, i, count]);

  return (
    <div className="rx" data-auto={auto ? '' : undefined}>
      {rooms.map((r, n) => (
        <img key={r.name} className="rx-bg" data-on={n === i ? '' : undefined} src={r.src} alt="" aria-hidden="true" loading="lazy" draggable={false} />
      ))}

      <div
        className="rx-photo"
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        onKeyDown={e => {
          if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
        }}
        onMouseDown={e => { touch.current = [e.clientX, e.clientY]; }}
        onMouseUp={e => {
          const from = touch.current;
          touch.current = null;
          if (from && Math.abs(e.clientX - from[0]) > 50 && Math.abs(e.clientX - from[0]) > Math.abs(e.clientY - from[1]) * 1.4) go(i + (e.clientX < from[0] ? 1 : -1));
        }}
        onTouchStart={e => { touch.current = [e.touches[0].clientX, e.touches[0].clientY]; }}
        onTouchEnd={e => {
          const from = touch.current;
          touch.current = null;
          if (!from) return;
          const dx = e.changedTouches[0].clientX - from[0];
          const dy = e.changedTouches[0].clientY - from[1];
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) go(i + (dx < 0 ? 1 : -1));
        }}
      >
        <div className="rx-frame">
          <div className="rx-track" style={{ transform: `translateX(calc(6.5% - ${i * 87}%))` }}>
            {rooms.map((r, n) => (
              <div key={r.name} className="rx-slide" data-on={n === i ? '' : undefined} onClick={() => { if (n !== i) go(n); }}>
                <img className="rx-img" src={r.src} alt={n === i ? r.name : ''} loading={n === 0 ? 'eager' : 'lazy'} draggable={false} />
                {n === i && <span className="rx-count rx-in-slide"><b>{r.no}</b> / {total}</span>}
                {n === i && r.note && <span className="rx-note rx-in-slide">{r.note}</span>}
                <span className="rx-name" aria-hidden="true"><b>{r.no}</b>{r.name}</span>
              </div>
            ))}
          </div>
          <span className="rx-count rx-fixed"><b>{room.no}</b> / {total}</span>
          {room.note && <span className="rx-note rx-fixed">{room.note}</span>}
        </div>
      </div>

      {/* phones: tappable arrows at the edges, nudging to show there are more rooms to slide to */}
      <button type="button" className="rx-hint rx-hint-prev" data-show={i > 0 ? '' : undefined} tabIndex={i > 0 ? 0 : -1} aria-label={rooms[(i + count - 1) % count].name} onClick={() => go(i - 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 6-6 6 6 6" /></svg></button>
      <button type="button" className="rx-hint rx-hint-next" data-show={i < count - 1 ? '' : undefined} tabIndex={i < count - 1 ? 0 : -1} aria-label={rooms[(i + 1) % count].name} onClick={() => go(i + 1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6" /></svg></button>

      <div className="rx-info" key={i} aria-live="polite">
        <span className="rx-ghost" aria-hidden="true">{room.no}</span>
        <h3>{room.name}</h3>
        <p>{room.text}</p>
        <p className="rx-why">{room.why}</p>
        <ul className="rx-tags">{room.tags.map(t => <li key={t}>{t}</li>)}</ul>
        <small className="rx-perks">{perks}</small>
        <a href={bookUrl}>{book} <span aria-hidden="true">→</span></a>
        <div className="rx-nav">
          <button type="button" className="rx-step" aria-label={rooms[(i + count - 1) % count].name} onClick={() => go(i - 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 6-6 6 6 6" /></svg>
          </button>
          <span className="rx-pos"><b>{room.no}</b> / {total}</span>
          <button type="button" className="rx-step" aria-label={rooms[(i + 1) % count].name} onClick={() => go(i + 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6" /></svg>
          </button>
          <small>{rooms[(i + 1) % count].name} →</small>
        </div>
      </div>
    </div>
  );
}
