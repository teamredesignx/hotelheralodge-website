'use client';

import { useEffect, useRef, useState } from 'react';

/* appears when the visitor, scrolling down, nears the rooms title (home page) or has scrolled a screen (other pages), and hides as soon as they scroll up; on phones it is a round
 * button whose gold ring shows how far down the page they are */
export default function BackToTop({ label }: { label: string }) {
  const [show, setShow] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    /* slow, smooth scrolling moves only a pixel or two per event, so direction is judged from the
     * last turning point rather than from one event to the next */
    let turn = window.scrollY;
    let up = false;
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (up) {
        if (y > turn + 8) { up = false; turn = y; } else if (y < turn) turn = y;
      } else if (y < turn - 8) { up = true; turn = y; } else if (y > turn) turn = y;
      const rooms = document.getElementById('rooms');
      /* home page: as soon as the "Our rooms" title is about to come into view; other pages: after a screen */
      const past = rooms ? rooms.getBoundingClientRect().top < window.innerHeight * 0.75 : y > 600;
      setShow(past && !up);
      button.current?.style.setProperty('--read', String(max > 0 ? Math.min(1, y / max) : 0));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button ref={button} type="button" className={show ? 'to-top show' : 'to-top'} aria-label={label} title={label} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <span className="to-top-arrow" aria-hidden="true">↑</span>
      <svg className="to-top-summit" viewBox="0 0 60 60" aria-hidden="true">
        <circle className="track" cx="30" cy="30" r="27" />
        <circle className="ring" cx="30" cy="30" r="27" pathLength="1" />
        <path className="arrow" d="M21 37l9-9 9 9M22 21h16" />
      </svg>
    </button>
  );
}
