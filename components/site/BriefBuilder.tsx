'use client';

import { useMemo, useState, type Dispatch, type SetStateAction } from 'react';
import { MailIcon, WhatsAppIcon } from './Icons';

const NEEDS = ['A website', 'A web app', 'A mobile app', 'A Mac app', 'An AI feature', 'Help on my team'];
const WHEN = ['As soon as possible', 'This month', 'In the next few months', 'Just exploring'];
const BUDGET = ['Under $1,000', '$1,000 to $5,000', 'Over $5,000', 'Let’s talk about it'];

const WA = '2349046143330';
const EMAIL = 'iamcodesavan@gmail.com';

function Chips({
  options,
  value,
  onChange,
  multi,
  label,
}: {
  options: string[];
  value: string[];
  onChange: Dispatch<SetStateAction<string[]>>;
  multi?: boolean;
  label: string;
}) {
  return (
    <div className="bb-chips" role="group" aria-label={label}>
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button
            key={o}
            type="button"
            className={on ? 'on' : undefined}
            aria-pressed={on}
            onClick={() =>
              onChange((prev) => {
                const has = prev.includes(o);
                if (multi) return has ? prev.filter((x) => x !== o) : [...prev, o];
                return has ? [] : [o];
              })
            }
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Tap what you need and it writes the first message for you, ready to send
 * on WhatsApp or by email. Nothing is stored or sent from this page.
 */
export function BriefBuilder() {
  const [need, setNeed] = useState<string[]>([]);
  const [when, setWhen] = useState<string[]>([]);
  const [budget, setBudget] = useState<string[]>([]);
  const [note, setNote] = useState('');

  const message = useMemo(() => {
    const parts = ['Hi Codesavan,'];
    parts.push(need.length ? `I need ${need.map((n) => n.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' and $1')}.` : 'I’d like to talk about a project.');
    if (when[0]) parts.push(`Timing: ${when[0].toLowerCase()}.`);
    if (budget[0]) parts.push(`Budget: ${budget[0]}.`);
    if (note.trim()) parts.push(note.trim());
    return parts.join(' ');
  }, [need, when, budget, note]);

  const waHref = `https://wa.me/${WA}?text=${encodeURIComponent(message)}`;
  const mailHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    need.length ? `${need[0]} for Codesavan` : 'A project for Codesavan'
  )}&body=${encodeURIComponent(message)}`;

  return (
    <div className="bb">
      <p className="bb-step">What do you need?</p>
      <Chips options={NEEDS} value={need} onChange={setNeed} multi label="What you need" />
      <p className="bb-step">When?</p>
      <Chips options={WHEN} value={when} onChange={setWhen} label="When you need it" />
      <p className="bb-step">Budget</p>
      <Chips options={BUDGET} value={budget} onChange={setBudget} label="Budget" />
      <label className="bb-step" htmlFor="bb-note">
        Anything else? <span>(optional)</span>
      </label>
      <textarea
        id="bb-note"
        className="bb-note"
        rows={2}
        placeholder="A link, the problem, or the idea in one line"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <div className="bb-preview" aria-live="polite">
        <span className="bb-preview-label">Your message</span>
        <p>{message}</p>
      </div>

      <div className="bb-send">
        <a className="bb-wa" href={waHref} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={20} />
          Send on WhatsApp
        </a>
        <a className="bb-mail" href={mailHref}>
          <MailIcon size={19} />
          Send by email
        </a>
      </div>
    </div>
  );
}
