'use client';

import { useEffect, useRef } from 'react';

/**
 * All page-level motion in one small client island:
 * scroll reveals, smooth scrolling (desktop only, loaded after the page is idle),
 * the "Visit" cursor over project shots, and the timeline's progress line.
 */
export function Motion() {
  const cursor = useRef<HTMLDivElement>(null);
  const youRef = useRef<HTMLDivElement>(null);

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

    // 6. The visitor joins the canvas: a "You" cursor tag follows the pointer inside the hero
    const you = youRef.current;
    const hero = document.querySelector<HTMLElement>('.hero');
    if (you && hero && fine && !reduce) {
      document.documentElement.classList.add('you-on');
      cleanups.push(() => document.documentElement.classList.remove('you-on'));
      let x = 0, y = 0, cx = 0, cy = 0, loop = 0, on = false;
      const tick = () => {
        // follows the pointer exactly: it stands in for the system cursor here
        cx = x;
        cy = y;
        you.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        loop = on || Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(tick) : 0;
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        x = e.clientX;
        y = e.clientY;
        const overControl = !!(e.target as HTMLElement).closest('a, button, .note');
        const next = !overControl;
        if (next && !on) {
          cx = x;
          cy = y;
        }
        on = next;
        you.classList.toggle('on', on);
        if (!loop) loop = requestAnimationFrame(tick);
      };
      const leave = () => {
        on = false;
        you.classList.remove('on');
      };
      // Scrolling moves the hero out from under a still pointer without a pointerleave
      const scrolled = () => {
        if (!on) return;
        const r = hero.getBoundingClientRect();
        if (y < r.top || y > r.bottom) leave();
      };
      hero.addEventListener('pointermove', move);
      hero.addEventListener('pointerleave', leave);
      window.addEventListener('scroll', scrolled, { passive: true });
      cleanups.push(() => {
        hero.removeEventListener('pointermove', move);
        hero.removeEventListener('pointerleave', leave);
        window.removeEventListener('scroll', scrolled);
        cancelAnimationFrame(loop);
      });
    }

    // 7. Sticky notes can be picked up and moved, then settle with a little spring
    document.querySelectorAll<HTMLElement>('.note').forEach((note) => {
      let sx = 0, sy = 0, ox = 0, oy = 0, dx = 0, dy = 0, id = -1;
      const down = (e: PointerEvent) => {
        if (e.button !== 0) return;
        id = e.pointerId;
        note.setPointerCapture(id);
        sx = e.clientX;
        sy = e.clientY;
        ox = dx;
        oy = dy;
        note.classList.add('lifted');
      };
      const move = (e: PointerEvent) => {
        if (e.pointerId !== id) return;
        dx = ox + e.clientX - sx;
        dy = oy + e.clientY - sy;
        note.style.setProperty('--dx', `${dx}px`);
        note.style.setProperty('--dy', `${dy}px`);
      };
      const up = (e: PointerEvent) => {
        if (e.pointerId !== id) return;
        id = -1;
        note.classList.remove('lifted');
      };
      note.addEventListener('pointerdown', down);
      note.addEventListener('pointermove', move);
      note.addEventListener('pointerup', up);
      note.addEventListener('pointercancel', up);
      cleanups.push(() => {
        note.removeEventListener('pointerdown', down);
        note.removeEventListener('pointermove', move);
        note.removeEventListener('pointerup', up);
        note.removeEventListener('pointercancel', up);
      });
    });

    // 8. The page's scroll moment: "How I work" lights up word by word as it passes
    const lit = document.querySelector<HTMLElement>('[data-wordlight]');
    if (lit) {
      const words = Array.from(lit.querySelectorAll<HTMLElement>('.wl'));
      if (reduce) words.forEach((w) => w.classList.add('lit'));
      else {
        let ticking = false;
        const update = () => {
          ticking = false;
          const r = lit.getBoundingClientRect();
          const vh = window.innerHeight;
          // from the paragraph's top at 85% of the screen to its bottom at 45%
          const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.4)));
          const n = Math.round(p * words.length);
          words.forEach((w, i) => w.classList.toggle('lit', i < n));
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
    }

    // 9. Stacking project cards: as the next card slides up, the one under it settles back
    const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-stack]'));
    const stackable = () => window.matchMedia('(min-width: 901px)').matches && !reduce;
    if (cards.length) {
      let ticking = false;
      const update = () => {
        ticking = false;
        if (!stackable()) {
          cards.forEach((c) => {
            c.style.removeProperty('--settle');
          });
          return;
        }
        const vh = window.innerHeight;
        cards.forEach((c, i) => {
          const next = cards[i + 1];
          if (!next) return c.style.setProperty('--settle', '0');
          const top = parseFloat(getComputedStyle(c).top) || 0;
          const nt = next.getBoundingClientRect().top;
          const p = Math.min(1, Math.max(0, (vh - nt) / (vh - top)));
          c.style.setProperty('--settle', p.toFixed(3));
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
      window.addEventListener('resize', onScroll);
      cleanups.push(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      });
    }

    // 10. Interface loops play only while their tile is on screen
    const loops = document.querySelectorAll<HTMLElement>('[data-loop]');
    if (!reduce && loops.length) {
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.target.classList.toggle('play', e.isIntersecting)),
        { threshold: 0.25 }
      );
      loops.forEach((l) => io.observe(l));
      cleanups.push(() => io.disconnect());
    }

    return () => cleanups.forEach((f) => f());
  }, []);

  return (
    <>
      <div ref={cursor} className="cursor" aria-hidden>
        <span>Visit</span>
      </div>
      <div ref={youRef} className="you" aria-hidden>
        <svg viewBox="0 0 16 20" width="16" height="20">
          <path d="M1.5 1.5l12 7.2-5.3 1.4-2.6 5z" fill="currentColor" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
        <em>You</em>
      </div>
    </>
  );
}
