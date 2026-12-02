'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from './data';
import { WhatsAppIcon } from './Icons';

function useClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Africa/Lagos',
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/**
 * The page's signature: a Dynamic Island, like the one in Veylit.
 * Collapsed it shows availability and local time; hover, focus or tap opens it.
 */
export function Island() {
  const time = useClock();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const startY = window.scrollY;
    const onScroll = () => Math.abs(window.scrollY - startY) > 120 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, [open]);

  return (
    <div className="island-wrap">
      <div
        ref={ref}
        className="island"
        data-open={open}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
        onFocus={(e) => {
          // Keyboard focus opens it; a mouse click is handled by onClick.
          if ((e.target as HTMLElement).matches(':focus-visible')) setOpen(true);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
        }}
      >
        <button
          type="button"
          className="island-bar"
          aria-expanded={open}
          aria-controls="island-panel"
          onClick={(e) => {
            // With a mouse the island is already open from hovering; don't snap it shut.
            if ((e.nativeEvent as PointerEvent).pointerType === 'mouse') return setOpen(true);
            setOpen((v) => !v);
          }}
        >
          <span className="island-dot" aria-hidden />
          <span className="island-status">Available for work</span>
          <span className="island-time" suppressHydrationWarning>
            {time ? `${time} GMT+1` : 'GMT+1'}
          </span>
        </button>

        <div id="island-panel" className="island-panel" aria-hidden={!open}>
          <div className="island-panel-inner">
            <div className="island-who">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/avatar.webp" alt="" width={40} height={40} />
              <div>
                <p className="island-name">{site.handle}</p>
                <p className="island-sub">Open to remote roles, contracts and collaborations</p>
              </div>
            </div>
            <div className="island-actions">
              <a href={site.whatsappHref} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="ia-wa">
                <WhatsAppIcon size={15} />
                WhatsApp
              </a>
              <a href={site.mailHref} tabIndex={open ? 0 : -1}>
                Email
              </a>
              <a href="#work" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
                See work
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
