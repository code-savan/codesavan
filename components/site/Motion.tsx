'use client';

import { useEffect, useRef } from 'react';

/**
 * All page-level motion in one small client island:
 * scroll reveals, smooth scrolling (desktop only, loaded after the page is idle),
 * the "Visit" cursor over project shots, and the timeline's progress line.
 */
export function Motion() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cleanups: (() => void)[] = [];

    // 1. Reveals
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (reduce) targets.forEach((t) => t.classList.add('in'));
    else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              io.unobserve(e.target);
            }
          }
        },
        { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
      );
      targets.forEach((t) => io.observe(t));
      cleanups.push(() => io.disconnect());
    }

    // 2. Smooth scroll, loaded lazily so it never blocks first paint
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let raf = 0;
    if (fine && !reduce) {
      const start = () =>
        import('lenis').then(({ default: Lenis }) => {
          lenis = new Lenis({ lerp: 0.11, anchors: { offset: -24 } } as never) as never;
          const loop = (t: number) => {
            lenis?.raf(t);
            raf = requestAnimationFrame(loop);
          };
          raf = requestAnimationFrame(loop);
        });
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
      if (idle) idle(start);
      else setTimeout(start, 400);
    }
    cleanups.push(() => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
    });

    // 3. Cursor label over project shots
    const c = cursor.current;
    if (c && fine && !reduce) {
      let x = 0, y = 0, cx = 0, cy = 0, active = false, loop = 0;
      const tick = () => {
        cx += (x - cx) * 0.22;
        cy += (y - cy) * 0.22;
        c.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        if (active || Math.abs(x - cx) + Math.abs(y - cy) > 0.5) loop = requestAnimationFrame(tick);
        else loop = 0;
      };
      const onMove = (e: PointerEvent) => {
        x = e.clientX;
        y = e.clientY;
        const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor]');
        const next = !!t;
        if (next) c.firstElementChild!.textContent = t!.dataset.cursor!;
        if (next !== active) {
          active = next;
          if (active) {
            cx = x;
            cy = y;
          }
          c.classList.toggle('on', active);
        }
        if (!loop) loop = requestAnimationFrame(tick);
      };
      window.addEventListener('pointermove', onMove, { passive: true });
      cleanups.push(() => window.removeEventListener('pointermove', onMove));
    }

    // 4. Magnetic buttons: they lean a few pixels toward the pointer
    if (fine && !reduce) {
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
          const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
          el.style.transform = `translate3d(${dx * 10}px, ${dy * 8}px, 0)`;
        };
        const leave = () => (el.style.transform = '');
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerleave', leave);
        });
      });
    }

    // 5. Timeline progress line
    const tl = document.querySelector<HTMLElement>('.timeline');
    if (tl) {
      let ticking = false;
      const update = () => {
        ticking = false;
        const r = tl.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight * 0.75 - r.top) / r.height));
        tl.style.setProperty('--p', reduce ? '1' : p.toFixed(3));
        tl.querySelectorAll<HTMLElement>('li').forEach((li) => {
          li.classList.toggle('lit', li.getBoundingClientRect().top < window.innerHeight * 0.75);
        });
      };
      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      };
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener('scroll', onScroll));
    }

    return () => cleanups.forEach((f) => f());
  }, []);

  return (
    <div ref={cursor} className="cursor" aria-hidden>
      <span>Visit</span>
    </div>
  );
}
