'use client';

import { useEffect, useState } from 'react';
import { LocalTime } from './Bits';

type Push = { repo: string; at: number };

function ago(t: number) {
  const s = Math.max(1, Math.round((Date.now() - t) / 1000));
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hour${h > 1 ? 's' : ''} ago`;
  const d = Math.round(h / 24);
  return `${d} day${d > 1 ? 's' : ''} ago`;
}

/**
 * A row of live facts under the hero: availability, the latest public push on GitHub
 * (fetched in the browser, cached for the visit) and the local time.
 */
export function LiveStatus() {
  const [push, setPush] = useState<Push | null>(null);
  const [, tick] = useState(0);

  useEffect(() => {
    const KEY = 'cs-last-push';
    const cached = sessionStorage.getItem(KEY);
    if (cached) {
      try {
        setPush(JSON.parse(cached));
      } catch {}
    } else {
      fetch('https://api.github.com/users/code-savan/events/public?per_page=30', {
        headers: { Accept: 'application/vnd.github+json' },
      })
        .then((r) => (r.ok ? r.json() : []))
        .then((events: { type: string; repo: { name: string }; created_at: string }[]) => {
          const e = events.find((x) => x.type === 'PushEvent');
          if (!e) return;
          const p = { repo: e.repo.name.split('/')[1], at: Date.parse(e.created_at) };
          sessionStorage.setItem(KEY, JSON.stringify(p));
          setPush(p);
        })
        .catch(() => {});
    }
    const id = window.setInterval(() => tick((v) => v + 1), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <ul className="live" aria-label="Right now">
      <li>
        <i className="live-dot" aria-hidden />
        Available for work
      </li>
      {push && (
        <li className="live-push">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
            <circle cx="8" cy="8" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M1 8h4.4M10.6 8H15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <span>
            Pushed to{' '}
            <a href={`https://github.com/code-savan/${push.repo}`} target="_blank" rel="noreferrer">
              {push.repo}
            </a>{' '}
            {ago(push.at)}
          </span>
        </li>
      )}
      <li>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
          <circle cx="8" cy="8" r="6.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 4.6V8l2.4 1.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span>
          <LocalTime /> where I am (GMT+1)
        </span>
      </li>
    </ul>
  );
}
