'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from 'react';

type Props = {
  items: { src: string; width: number; height: number }[];
  alt: string;
  play: string;
  pause: string;
};

/* pictures that change by themselves; stays still if the visitor prefers less motion */
export default function Slideshow({ items, alt, play, pause }: Props) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex(i => (i + 1) % items.length), 3500);
    return () => clearTimeout(timer);
  }, [index, playing, items.length]);

  return (
    <div className="slides reveal">
      {items.map((p, i) => (
        <img key={p.src} src={p.src} width={p.width} height={p.height} alt={i === index ? alt : ''} aria-hidden={i !== index} className={i === index ? 'on' : undefined} loading="lazy" />
      ))}
      <div className="slide-bar">
        <button type="button" className="slide-play" aria-label={playing ? pause : play} onClick={() => setPlaying(v => !v)}>{playing ? '❚❚' : '▶'}</button>
        {items.map((p, i) => (
          <button key={p.src} type="button" className="slide-dot" aria-label={`${i + 1} / ${items.length}`} aria-current={i === index} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  );
}
