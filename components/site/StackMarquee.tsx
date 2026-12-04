import {
  siClerk,
  siDocker,
  siExpo,
  siFigma,
  siFirebase,
  siFramer,
  siGooglegemini,
  siGreensock,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siStripe,
  siSupabase,
  siSwift,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
} from 'simple-icons';

// Real logos from Simple Icons (CC0), each in its own brand colour.
const TOOLS = [
  siNextdotjs,
  siReact,
  siTypescript,
  siSwift,
  siNodedotjs,
  siSupabase,
  siPostgresql,
  siTailwindcss,
  siExpo,
  siStripe,
  siThreedotjs,
  siGreensock,
  siFirebase,
  siClerk,
  siGooglegemini,
  siDocker,
  siVercel,
  siFigma,
  siFramer,
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="mq-row" aria-hidden={hidden || undefined}>
      {TOOLS.map((t) => (
        <li key={t.slug} className="mq-item" style={{ ['--bc' as string]: `#${t.hex}` }}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
            <path d={t.path} />
          </svg>
          {t.title}
        </li>
      ))}
    </ul>
  );
}

/** The tools I build with, sliding by. Pauses on hover. */
export function StackMarquee() {
  return (
    <section className="mq" aria-label="Tools I build with">
      <div className="mq-track">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
