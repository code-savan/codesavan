'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from './Icons';

type Item = { name: string; what: string; stack: string; href: string; thumb?: string; kind: string };

/**
 * "More I've built": a list beside a 3D ring of the same projects.
 * Hovering or focusing a row turns the ring to that project; left alone, it turns by itself.
 */
export function MoreRing({ items }: { items: Item[] }) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const [turn, setTurn] = useState(0); // unbounded, so the ring always takes the short way round
  const hovering = useRef(false);
  const box = useRef<HTMLDivElement>(null);

  const cur = useRef(0);
  const go = (k: number) => {
    let d = (((k - cur.current) % n) + n) % n;
    if (d > n / 2) d -= n;
    cur.current = k;
    setActive(k);
    setTurn((t) => t + d);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.3 });
    if (box.current) io.observe(box.current);
    const id = window.setInterval(() => {
      if (visible && !hovering.current && document.visibilityState === 'visible') {
        go((cur.current + 1) % n);
      }
    }, 2800);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  return (
    <div className="mr" ref={box}>
      <ul
        className="mr-list"
        onPointerEnter={() => (hovering.current = true)}
        onPointerLeave={() => (hovering.current = false)}
      >
        {items.map((m, i) => (
          <li key={m.name} className={i === active ? 'on' : undefined}>
            <a
              href={m.href}
              target="_blank"
              rel="noreferrer"
              onPointerEnter={() => go(i)}
              onFocus={() => {
                hovering.current = true;
                go(i);
              }}
              onBlur={() => (hovering.current = false)}
            >
              <span className="mr-kind">{m.kind}</span>
              <span className="mr-name">{m.name}</span>
              <span className="mr-what">{m.what}</span>
              <ArrowUpRight />
            </a>
          </li>
        ))}
      </ul>

      <div className="mr-stage" aria-hidden>
        <div className="mr-ring" style={{ ['--n' as string]: n, ['--turn' as string]: turn }}>
          {items.map((m, i) => (
            <figure key={m.name} className={`mr-card${i === active ? ' on' : ''}`} style={{ ['--i' as string]: i }}>
              {m.thumb ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={m.thumb} alt="" width={480} height={300} loading="lazy" decoding="async" />
              ) : (
                <div className="mr-repo">
                  <svg viewBox="0 0 24 24" width="26" height="26">
                    <path
                      fill="currentColor"
                      d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"
                    />
                  </svg>
                  <b>{m.name}</b>
                  <span>{m.stack}</span>
                  <em>Open source on GitHub</em>
                </div>
              )}
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
