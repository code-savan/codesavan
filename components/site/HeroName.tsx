'use client';

import { useEffect, useRef, useState } from 'react';

const WORD = 'Codesavan';

/**
 * The name as live type: each letter's weight and width follow the pointer,
 * like a variable font being edited on a canvas. A wave runs through it once on load.
 * The selection box hugs the word and shows its live size, as a design tool would.
 */
export function HeroName() {
  const wrap = useRef<HTMLDivElement>(null);
  const letters = useRef<HTMLSpanElement[]>([]);
  const [size, setSize] = useState<string | null>(null);

  useEffect(() => {
    const box = wrap.current;
    if (!box) return;

    const ro = new ResizeObserver(([e]) => {
      const r = e.contentRect;
      setSize(`${Math.round(r.width)} × ${Math.round(r.height)}`);
    });
    ro.observe(box);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return () => ro.disconnect();

    const n = WORD.length;
    // current and target "pull" per letter, 0 = resting, 1 = under the pointer
    const cur = new Float32Array(n);
    const tgt = new Float32Array(n);
    let raf = 0;
    let px = -9999;
    let py = -9999;
    let inside = false;
    let wave = -1; // wave position in letters, -1 when not running
    let waveStart = 0;

    const centres = () =>
      letters.current.map((el) => {
        const r = el.getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height / 2] as const;
      });
    let c = centres();

    const paint = () => {
      for (let i = 0; i < n; i++) {
        const k = cur[i];
        const el = letters.current[i];
        // heavy and condensed at rest, lighter and wider under the pointer
        el.style.fontVariationSettings = `'wght' ${Math.round(800 - k * 520)}, 'wdth' ${Math.round(78 + k * 22)}`;
        el.style.transform = `translateY(${(-k * 0.06).toFixed(3)}em)`;
      }
    };

    const tick = (t: number) => {
      if (wave >= 0) {
        wave = ((t - waveStart) / 1300) * (n + 4) - 2;
        if (wave > n + 2) wave = -1;
      }
      let moving = false;
      for (let i = 0; i < n; i++) {
        let goal = 0;
        if (inside) {
          const d = Math.hypot(px - c[i][0], (py - c[i][1]) * 0.6);
          const reach = (c[n - 1][0] - c[0][0]) / 3.2;
          goal = Math.max(0, 1 - d / reach);
          goal = goal * goal * (3 - 2 * goal);
        }
        if (wave >= 0) goal = Math.max(goal, Math.max(0, 1 - Math.abs(i - wave) / 1.6) * 0.75);
        tgt[i] = goal;
        cur[i] += (tgt[i] - cur[i]) * 0.14;
        if (Math.abs(tgt[i] - cur[i]) > 0.002) moving = true;
      }
      paint();
      raf = moving || wave >= 0 || inside ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const hero = box.closest('.hero') as HTMLElement | null;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      px = e.clientX;
      py = e.clientY;
      inside = true;
      kick();
    };
    const onLeave = () => {
      inside = false;
      kick();
    };
    const onResize = () => (c = centres());
    const onScroll = () => (c = centres());

    hero?.addEventListener('pointermove', onMove);
    hero?.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });

    // one wave through the letters after the entrance settles
    const start = window.setTimeout(() => {
      c = centres();
      waveStart = performance.now();
      wave = 0;
      kick();
    }, 900);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(start);
      hero?.removeEventListener('pointermove', onMove);
      hero?.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="sel">
      <span className="sel-name" aria-hidden>
        Text
        <b>Codesavan</b>
      </span>
      <h1 id="hero-title" className="name">
        <span className="name-in" ref={wrap} aria-hidden>
          {WORD.split('').map((ch, i) => (
            <span
              key={i}
              ref={(el) => {
                if (el) letters.current[i] = el;
              }}
              className="ltr"
            >
              {ch}
            </span>
          ))}
        </span>
        <span className="sr-only">Codesavan, Oseji Marvellous, a full stack engineer for web, mobile and Mac</span>
      </h1>
      <i className="h tl" aria-hidden />
      <i className="h tr" aria-hidden />
      <i className="h bl" aria-hidden />
      <i className="h br" aria-hidden />
      <span className="sel-size" aria-hidden suppressHydrationWarning>
        {size ?? 'Hug × Hug'}
      </span>
    </div>
  );
}
