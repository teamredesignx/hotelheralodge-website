'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useRef, useState } from 'react';

type Photo = { thumb: string; full: string; alt: string };
type Props = { photos: Photo[]; onOpen: (full: string) => void; label: string };

/* latitudes of the rings of photos, in degrees: every 18 degrees from pole to pole, with one photo capping each pole */
const ROWS = [-90, -72, -54, -36, -18, 0, 18, 36, 54, 72, 90];
const AROUND = 16; /* photos around the middle ring */
const EVERY = 3600; /* ms each photo stays in the preview before the next one is picked */

const wrap = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;

/* a draggable 3D sphere of photos. On its own it turns to a photo, shows it as a preview card, and moves on to
 * the next one in a loop, with a soft blurred glow of the current photo behind the sphere. Touching it pauses
 * the loop; a tap on a photo or on the preview opens it. */
export default function Dome({ photos, onOpen, label }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const globe = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(520);
  const [active, setActive] = useState(0);
  const spin = useRef({ rx: -6, ry: 0, vx: 0, vy: 0, down: false, moved: 0, x: 0, y: 0, hover: false, target: null as null | { rx: number; ry: number }, pause: 0 });
  const pick = useRef<{ yaw: number; lat: number } | null>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize(Math.min(el.clientWidth, el.clientHeight)));
    ro.observe(el);
    setSize(Math.min(el.clientWidth, el.clientHeight));
    return () => ro.disconnect();
  }, []);

  const R = size * 0.56;

  const { tiles, where } = useMemo(() => {
    const out: { key: string; style: React.CSSProperties; photo: Photo; idx: number; yaw: number; lat: number }[] = [];
    const at: { yaw: number; lat: number }[][] = photos.map(() => []);
    let n = 0;
    ROWS.forEach((lat, r) => {
      const cos = Math.cos((lat * Math.PI) / 180);
      const pole = Math.abs(lat) === 90;
      const count = pole ? 1 : Math.max(6, Math.round(AROUND * cos));
      const step = 360 / count;
      const w = pole ? R * 0.2 : Math.min(R * 0.31, (2 * Math.PI * R * cos / count) * 0.86);
      const h = pole ? R * 0.2 : Math.min(R * 0.31, ((Math.PI * R * 18) / 180) * 0.86);
      for (let c = 0; c < count; c++) {
        const yaw = c * step + (r % 2 ? step / 2 : 0);
        const idx = (c * 3 + r * 5 + n) % photos.length;
        at[idx].push({ yaw, lat });
        out.push({
          key: `${r}-${c}`,
          photo: photos[idx],
          idx,
          yaw,
          lat,
          style: { width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2, transform: `rotateY(${yaw}deg) rotateX(${-lat}deg) translateZ(${R}px)` },
        });
        n += 1;
      }
    });
    return { tiles: out, where: at };
  }, [R, photos]);

  /* turn the sphere so the chosen photo's tile faces front (prefer a tile near the middle rings) */
  useEffect(() => {
    const spots = where[active];
    if (!spots || spots.length === 0) return;
    /* a tapped tile wins; otherwise the tile nearest the middle rings */
    const best = pick.current ?? [...spots].sort((a, b) => Math.abs(a.lat) - Math.abs(b.lat))[0];
    pick.current = null;
    const s = spin.current;
    s.target = { rx: Math.max(-30, Math.min(30, best.lat)), ry: -best.yaw };
  }, [active, where]);

  /* pick the next photo every few seconds, unless someone is touching the sphere */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      const s = spin.current;
      if (s.down || s.hover || Date.now() < s.pause) return;
      setActive(a => (a + 1) % photos.length);
    }, EVERY);
    return () => window.clearInterval(id);
  }, [photos.length]);

  useEffect(() => {
    let raf = 0;
    const frame = () => {
      const s = spin.current;
      if (!s.down) {
        if (Math.abs(s.vx) > 0.05 || Math.abs(s.vy) > 0.05) {
          s.ry += s.vx; s.rx += s.vy; s.vx *= 0.95; s.vy *= 0.95;
        } else if (s.target) {
          s.ry += wrap(s.target.ry - s.ry) * 0.07;
          s.rx += (s.target.rx - s.rx) * 0.07;
        }
      }
      s.rx = Math.max(-40, Math.min(40, s.rx));
      if (globe.current) globe.current.style.transform = `translateZ(${-R}px) rotateX(${s.rx}deg) rotateY(${s.ry}deg)`;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [R]);

  const down = (e: React.PointerEvent) => {
    const s = spin.current;
    s.down = true; s.moved = 0; s.x = e.clientX; s.y = e.clientY; s.vx = 0; s.vy = 0;
  };
  const move = (e: React.PointerEvent) => {
    const s = spin.current;
    if (!s.down) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    s.x = e.clientX; s.y = e.clientY;
    s.moved += Math.abs(dx) + Math.abs(dy);
    if (s.moved > 8) {
      /* only capture the pointer once it is really a drag, so a plain tap still reaches the photo */
      if (!(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      s.target = null;
      s.ry += dx * 0.32;
      s.rx -= dy * 0.28;
      s.vx = dx * 0.32;
      s.vy = -dy * 0.28;
    }
  };
  const up = () => { spin.current.down = false; };

  const current = photos[active];

  return (
    <div
      className="dome-wrap"
      role="group"
      aria-label={label}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerEnter={() => { spin.current.hover = true; }}
      onPointerLeave={() => { spin.current.hover = false; up(); }}
    >
      <button
        type="button"
        className="dome-preview"
        key={current.full}
        aria-label={current.alt}
        onClick={() => { if (spin.current.moved < 8) onOpen(current.full); }}
      >
        <img src={current.full} alt="" draggable={false} />
        <span>{current.alt}</span>
      </button>
      <div ref={stage} className="dome">
      <div className="dome-glow" aria-hidden="true">
        <img key={current.full} src={current.thumb} alt="" />
      </div>
      <div className="dome-globe" ref={globe}>
        {tiles.map(t => (
          <button
            key={t.key}
            type="button"
            className="dome-tile"
            style={t.style}
            tabIndex={-1}
            aria-label={t.photo.alt}
            onClick={() => {
              const s = spin.current;
              if (s.moved >= 8) return;
              /* a tap does what the loop does: turn to this photo and show it in the preview */
              s.pause = Date.now() + 7000;
              s.vx = 0; s.vy = 0;
              pick.current = { yaw: t.yaw, lat: t.lat };
              setActive(t.idx);
              s.target = { rx: Math.max(-30, Math.min(30, t.lat)), ry: -t.yaw };
            }}
          >
            <img src={t.photo.thumb} alt="" draggable={false} loading="eager" />
          </button>
        ))}
      </div>
      </div>
    </div>
  );
}
