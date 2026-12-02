/** A slowly turning 3D ring of project screenshots. Pure CSS; pauses on hover. */
const CARDS = [
  { src: '/reel/veylit.webp', name: 'Veylit' },
  { src: '/reel/morrnaire.webp', name: 'Morrnaire' },
  { src: '/reel/swiftvult.webp', name: 'SwiftVult' },
  { src: '/reel/ajopay.webp', name: 'AjoPay' },
  { src: '/reel/leadlabs.webp', name: 'Instant LeadLabs' },
  { src: '/reel/redline.webp', name: 'Redline' },
  { src: '/reel/gfilled.webp', name: 'G-Filled Group' },
  { src: '/reel/shakara.webp', name: 'Shakara' },
  { src: '/reel/isoh.webp', name: 'Isoh Legal' },
  { src: '/reel/collins.webp', name: 'Collins Foundation' },
];

export function Reel() {
  const n = CARDS.length;
  return (
    <div className="reel" aria-hidden>
      <div className="reel-stage">
        <div className="reel-ring" style={{ ['--n' as string]: n }}>
          {CARDS.map((c, i) => (
            <figure key={c.name} className="reel-card" style={{ ['--i' as string]: i }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.src} alt="" width={480} height={300} loading="lazy" decoding="async" />
              <figcaption>
                <span>{String(i + 1).padStart(3, '0')}</span>
                {c.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
