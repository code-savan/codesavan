'use client';

import { useEffect, useRef, useState } from 'react';

type Fact = { from: number; to: number; prefix?: string; suffix?: string; label: string; live?: boolean };

/** Four facts that count up once when they come into view. The repo count is read live from GitHub. */
export function Facts() {
  const [repos, setRepos] = useState(117);
  const [go, setGo] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('https://api.github.com/users/code-savan')
      .then((r) => (r.ok ? r.json() : null))
      .then((u) => u?.public_repos && setRepos(u.public_repos))
      .catch(() => {});
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setGo(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const facts: Fact[] = [
    { from: 0, to: 6, suffix: '+', label: 'years shipping products' },
    { from: 0, to: repos, label: 'public repositories on GitHub', live: true },
    { from: 33, to: 97, label: 'Morrnaire’s mobile speed score, up from 33' },
    { from: 0, to: 3, label: 'platforms: web, mobile and Mac' },
  ];

  return (
    <div className="facts" ref={box}>
      {facts.map((f) => (
        <div key={f.label} className="fact">
          <p className="fact-n">
            <Count from={f.from} to={f.to} go={go} />
            {f.suffix}
            {f.live && <i className="fact-live" title="Live from GitHub" />}
          </p>
          <p className="fact-l">{f.label}</p>
        </div>
      ))}
    </div>
  );
}

function Count({ from, to, go }: { from: number; to: number; go: boolean }) {
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!go) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setV(to);
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      const e = 1 - Math.pow(1 - p, 3);
      setV(Math.round(from + (to - from) * e));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [go, from, to]);
  return <span suppressHydrationWarning>{v}</span>;
}
