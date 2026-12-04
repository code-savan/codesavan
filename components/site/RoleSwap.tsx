'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const ROLES = ['web apps', 'mobile apps', 'Mac software', 'AI features'];
const HOLD_MS = 2600;

/**
 * "…building [web apps]": the highlighted word swaps on a loop, and the highlight
 * resizes to fit each one, like a text selection moving through a list.
 */
export function RoleSwap() {
  const [i, setI] = useState(0);
  const [w, setW] = useState<number | null>(null);
  const measure = useRef<(HTMLSpanElement | null)[]>([]);
  const box = useRef<HTMLSpanElement>(null);

  const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;
  useIso(() => {
    const el = measure.current[i];
    if (el) setW(el.offsetWidth);
  }, [i]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let id = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (box.current) io.observe(box.current);
    const loop = () => {
      id = window.setTimeout(() => {
        if (visible && document.visibilityState === 'visible') setI((v) => (v + 1) % ROLES.length);
        loop();
      }, HOLD_MS);
    };
    loop();
    const onResize = () => {
      const el = measure.current[i];
      if (el) setW(el.offsetWidth);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(id);
      io.disconnect();
      window.removeEventListener('resize', onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span className="role" ref={box}>
      <span className="role-hl" style={w ? { width: w } : undefined}>
        {ROLES.map((r, k) => (
          <span key={r} className={`role-w${k === i ? ' on' : ''}`} aria-hidden={k !== i}>
            {r}
          </span>
        ))}
        <span className="role-caret" aria-hidden />
      </span>
      <span className="role-measure" aria-hidden>
        {ROLES.map((r, k) => (
          <span
            key={r}
            ref={(el) => {
              measure.current[k] = el;
            }}
          >
            {r}
          </span>
        ))}
      </span>
    </span>
  );
}
