'use client';

import { useEffect, useRef, useState } from 'react';

type Activity = { id: string; label: string; w: number; h: number };

const ACTIVITIES: Activity[] = [
  { id: 'deploy', label: 'Deploy', w: 292, h: 42 },
  { id: 'music', label: 'Music', w: 352, h: 96 },
  { id: 'message', label: 'Message', w: 340, h: 92 },
  { id: 'build', label: 'Build', w: 262, h: 42 },
];

const CYCLE_MS = 3400;

function Check() {
  return (
    <svg className="na-check" viewBox="0 0 24 24" width="22" height="22" aria-hidden>
      <circle cx="12" cy="12" r="11" fill="#2bd46a" />
      <path d="M7 12.4l3.2 3.1L17.2 8.6" fill="none" stroke="#04140a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Ring() {
  return (
    <svg className="na-ring" viewBox="0 0 24 24" width="22" height="22" aria-hidden>
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="#2a2c31" strokeWidth="3" />
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="#8b7cf6" strokeWidth="3" strokeLinecap="round" pathLength="100" />
    </svg>
  );
}

function Wave() {
  return (
    <span className="na-wave" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <i key={i} style={{ animationDelay: `${i * -0.18}s` }} />
      ))}
    </span>
  );
}

export function NotchScene() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % ACTIVITIES.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [i, paused, visible]);

  const a = ACTIVITIES[i];

  return (
    <div
      ref={ref}
      className="scene"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setPaused(false)}
    >
      <div className="screen">
        <div className="wall" aria-hidden>
          <span className="glow g1" />
          <span className="glow g2" />
          <span className="glow g3" />
        </div>

        <div className="menubar" aria-hidden>
          <span className="mb-left">
            <b>Veylit</b>
            <span>File</span>
            <span>Edit</span>
            <span>View</span>
          </span>
          <span className="mb-right">
            <svg viewBox="0 0 24 14" width="22" height="13">
              <rect x="0.75" y="0.75" width="19.5" height="12.5" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.3" opacity=".7" />
              <rect x="2.6" y="2.6" width="12" height="8.8" rx="2" fill="currentColor" />
              <rect x="21.5" y="4.5" width="1.6" height="5" rx=".8" fill="currentColor" opacity=".7" />
            </svg>
            <span>9:41</span>
          </span>
        </div>

        <div
          className="nisland"
          data-act={a.id}
          style={{ ['--w' as string]: `${a.w}px`, ['--h' as string]: `${a.h}px` }}
          role="status"
          aria-live="polite"
        >
          <div className={`na na-deploy${a.id === 'deploy' ? ' on' : ''}`}>
            <Check />
            <span className="na-title">codesavan.com is live</span>
            <span className="na-meta">12s</span>
          </div>

          <div className={`na na-music${a.id === 'music' ? ' on' : ''}`}>
            <span className="na-art" aria-hidden />
            <span className="na-text">
              <span className="na-title">Golden Hour</span>
              <span className="na-sub">Lumen Coast</span>
            </span>
            <Wave />
            <span className="na-bar" aria-hidden>
              <i />
            </span>
          </div>

          <div className={`na na-message${a.id === 'message' ? ' on' : ''}`}>
            <span className="na-avatar" aria-hidden>
              AO
            </span>
            <span className="na-text">
              <span className="na-title">New project enquiry</span>
              <span className="na-sub">“Loved the demo. Can we start Monday?”</span>
            </span>
          </div>

          <div className={`na na-build${a.id === 'build' ? ' on' : ''}`}>
            <Ring />
            <span className="na-title">Building Veylit 2.2</span>
          </div>
        </div>

        <div className="win" aria-hidden>
          <div className="win-bar">
            <i />
            <i />
            <i />
            <span>Island.swift</span>
          </div>
          <div className="code">
            {[
              [14, 30, 22],
              [6, 18, 36],
              [6, 10, 26, 12],
              [12, 40],
              [6, 22, 16],
              [6, 14, 30],
              [14, 8],
              [],
              [14, 26, 18],
              [6, 32, 12],
            ].map((row, r) => (
              <div key={r} className="line">
                <em>{r + 1}</em>
                {row.map((w, c) => (
                  <b key={c} className={`t${(r + c) % 4}`} style={{ width: `${w}%` }} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="scene-foot">
        <p>Live activities from Veylit, my Mac app.</p>
        <div className="scene-tabs" role="tablist" aria-label="Show an activity">
          {ACTIVITIES.map((x, k) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={k === i}
              className={k === i ? 'on' : ''}
              onClick={() => {
                setI(k);
                setPaused(true);
              }}
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
