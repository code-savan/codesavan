import { ArrowUpRight, WhatsAppIcon } from './Icons';
import { site } from './data';

/**
 * WhatsApp button. At rest: a green WhatsApp dot and a personal line.
 * On hover the dot floods the whole pill with WhatsApp green and a second line slides in.
 */
export function WhatsAppButton({
  label = 'Talk to Codesavan on WhatsApp',
  hover = 'Opens a chat with me',
  size = 'lg',
}: {
  label?: string;
  hover?: string;
  size?: 'lg' | 'sm';
}) {
  return (
    <a
      className={`wa-btn wa-${size}`}
      href={site.whatsappHref}
      target="_blank"
      rel="noreferrer"
      data-magnetic
      aria-label={`${label} (opens WhatsApp)`}
    >
      <span className="wa-dot" aria-hidden>
        <WhatsAppIcon size={size === 'lg' ? 18 : 15} />
      </span>
      <span className="wa-label" aria-hidden>
        {label}
      </span>
      <span className="wa-hover" aria-hidden>
        <WhatsAppIcon size={size === 'lg' ? 18 : 15} />
        {hover}
      </span>
    </a>
  );
}

/** Primary action: an ink pill with a slowly turning aurora border, paired with a round arrow. */
export function AuroraButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="aurora-btn" href={href} data-magnetic>
      <span className="ab-pill">
        <span className="ab-text">{children}</span>
      </span>
      <span className="ab-arrow" aria-hidden>
        <ArrowUpRight />
      </span>
    </a>
  );
}
