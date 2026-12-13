'use client';
import { useEffect, useRef } from 'react';

/* The looping plane clip behind the Airport pickup title. Phones sometimes pause or refuse to start a muted video
 * (power saving, tab switches, scrolling away and back), so this keeps asking it to play: on load, when it can
 * play, when it gets paused, when the tab or the clip comes back into view, and on the first touch or scroll. */
export default function PickupVideo({ poster, webm, mp4 }: { poster: string; webm: string; mp4: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('playsinline', '');
    const play = () => {
      if (document.hidden) return;
      v.muted = true;
      const p = v.play();
      if (p) p.catch(() => {});
    };
    play();

    const onPause = () => { if (!v.ended) window.setTimeout(play, 60); };
    const onVisible = () => { if (!document.hidden) play(); };
    const nudge = () => play();
    v.addEventListener('loadeddata', play);
    v.addEventListener('canplay', play);
    v.addEventListener('pause', onPause);
    v.addEventListener('stalled', play);
    v.addEventListener('suspend', play);
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('pageshow', nudge);
    ['touchstart', 'pointerdown', 'scroll', 'click', 'keydown'].forEach(e => window.addEventListener(e, nudge, { passive: true }));

    const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) play(); }) : null;
    io?.observe(v);
    const keep = window.setInterval(() => { if (v.paused && !document.hidden) play(); }, 2500);

    return () => {
      v.removeEventListener('loadeddata', play);
      v.removeEventListener('canplay', play);
      v.removeEventListener('pause', onPause);
      v.removeEventListener('stalled', play);
      v.removeEventListener('suspend', play);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('pageshow', nudge);
      ['touchstart', 'pointerdown', 'scroll', 'click', 'keydown'].forEach(e => window.removeEventListener(e, nudge));
      io?.disconnect();
      window.clearInterval(keep);
    };
  }, []);

  return (
    <video ref={ref} className="pk-video" autoPlay muted loop playsInline preload="auto" poster={poster} aria-hidden="true" disablePictureInPicture>
      <source src={webm} type="video/webm" />
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
