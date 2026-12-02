/** Line icons drawn by hand for the capabilities. Strokes draw themselves when revealed. */
const common = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  pathLength: 1,
};

export function CapIcon({ name }: { name: 'web' | 'mobile' | 'mac' | 'ai' }) {
  return (
    <svg className="cap-icon" viewBox="0 0 64 64" width="64" height="64" aria-hidden>
      {name === 'web' && (
        <>
          <rect x="6" y="11" width="52" height="40" rx="6" {...common} />
          <path d="M6 21h52" {...common} />
          <path d="M12 16h.01M17 16h.01M22 16h.01" {...common} strokeWidth={3} />
          <path d="M14 30h18M14 37h26M14 44h12" {...common} />
          <rect x="40" y="28" width="12" height="17" rx="2.5" {...common} />
        </>
      )}
      {name === 'mobile' && (
        <>
          <rect x="18" y="5" width="28" height="54" rx="7" {...common} />
          <path d="M28 10h8" {...common} />
          <path d="M24 22h16M24 29h11" {...common} />
          <rect x="24" y="36" width="16" height="11" rx="2.5" {...common} />
          <path d="M29 53h6" {...common} />
        </>
      )}
      {name === 'mac' && (
        <>
          <path d="M10 14a4 4 0 0 1 4-4h36a4 4 0 0 1 4 4v28H10z" {...common} />
          <path d="M4 42h56l-3 7a4 4 0 0 1-3.7 2.5H10.7A4 4 0 0 1 7 49z" {...common} />
          <path d="M25 10v2.5a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V10" {...common} />
          <path d="M18 24h12M18 30h20" {...common} />
        </>
      )}
      {name === 'ai' && (
        <>
          <path d="M8 16a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H22l-9 7v-7h1a6 6 0 0 1-6-6z" {...common} />
          <path d="M17 21h20M17 27h13" {...common} />
          <path d="M50 34l2.2 5.3L57.5 41.5l-5.3 2.2L50 49l-2.2-5.3L42.5 41.5l5.3-2.2z" {...common} />
        </>
      )}
    </svg>
  );
}

export function ArrowUpRight() {
  return (
    <svg className="arrow" viewBox="0 0 20 20" width="18" height="18" aria-hidden>
      <path d="M6 14L14 6M7.5 6H14v6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Official WhatsApp glyph, from Simple Icons (CC0-1.0).
const WA =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z';

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg className="wa-icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <path d={WA} fill="currentColor" />
    </svg>
  );
}

export function MailIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 7.5l8 5.5 8-5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PhoneIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <path
        d="M6.6 3.5h2.6l1.4 4-2 1.3a11 11 0 0 0 6.6 6.6l1.3-2 4 1.4v2.6a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A collaborator cursor, like the ones in design tools. */
export function CursorArrow() {
  return (
    <svg viewBox="0 0 16 20" width="16" height="20" aria-hidden>
      <path d="M1.5 1.5l12 7.2-5.3 1.4-2.6 5z" fill="currentColor" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
