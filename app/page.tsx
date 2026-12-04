import Image from 'next/image';
import { Island } from '@/components/site/Island';
import { Motion } from '@/components/site/Motion';
import { NotchScene } from '@/components/site/NotchScene';
import { MoreRing } from '@/components/site/MoreRing';
import { LiveTiles } from '@/components/site/LiveTiles';
import { Facts } from '@/components/site/Facts';
import { BriefBuilder } from '@/components/site/BriefBuilder';
import { HeroName } from '@/components/site/HeroName';
import { RoleSwap } from '@/components/site/RoleSwap';
import { LiveStatus } from '@/components/site/LiveStatus';
import { StackMarquee } from '@/components/site/StackMarquee';
import { FloatingChat } from '@/components/site/FloatingChat';
import { AuroraButton, WhatsAppButton } from '@/components/site/Buttons';
import { CopyText, LocalTime, LoopVideo } from '@/components/site/Bits';
import { ArrowUpRight, CursorArrow, MailIcon, PhoneIcon, WhatsAppIcon } from '@/components/site/Icons';
import {
  featured,
  more,
  site,
  statusLabel,
  timeline,
  veylit,
  type Project,
  type Status,
} from '@/components/site/data';

function Badge({ status }: { status: Status }) {
  return (
    <span className={`badge b-${status}`}>
      <i aria-hidden />
      {statusLabel[status]}
    </span>
  );
}

function Shot({ p, priority }: { p: Project; priority?: boolean }) {
  const href = p.links[0]?.href;
  const img = (
    <Image
      src={p.image}
      alt={`${p.name}: ${p.summary}`}
      width={1100}
      height={p.long ? 2400 : 688}
      sizes="(min-width: 1100px) 720px, 100vw"
      className={p.long ? 'long' : undefined}
      priority={priority}
    />
  );
  return href ? (
    <a
      className={`shot${p.long ? ' shot-long' : ''}`}
      href={href}
      target="_blank"
      rel="noreferrer"
      data-cursor={p.long ? 'Hover to scroll, click to visit' : 'Visit'}
      aria-label={`${p.links[0].label} (opens in a new tab)`}
      data-reveal="shot"
    >
      {img}
    </a>
  ) : (
    <div className="shot" data-reveal="shot" data-cursor="In development">
      {img}
    </div>
  );
}

const HOW =
  'I care about the parts people feel: how fast a page opens, how a button answers a tap, whether checkout works on a bad connection. I take a project from the first conversation to a deployed product, write the backend as carefully as the interface, and stay around to fix what real users find.';

const BREW = 'brew install --cask code-savan/tap/veylit';

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Island />
      <Motion />
      <FloatingChat />

      <header className="topbar wrap" id="top">
        <a href="/" className="wordmark" aria-label="Codesavan, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/avatar.webp" alt="" width={30} height={30} />
          Codesavan
        </a>
        <nav aria-label="Main" className="topnav">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        {/* ---------- Hero: a design canvas ---------- */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="canvas wrap">
            <p className="hello hand" aria-hidden>
              hey there, I’m
              <svg viewBox="0 0 60 40" width="60" height="40">
                <path d="M4 6c18 2 34 10 44 28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" pathLength={1} />
                <path d="M40 30l8 5 2-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
              </svg>
            </p>

            <HeroName />

            <p className="role-line">
              Full stack engineer building <RoleSwap />
            </p>

            <div className="notes" aria-hidden>
              <p className="note n1">
                Currently building <b>AjoPay</b>
              </p>
              <p className="note n2">
                Founder of <b>Morrnaire</b>
              </p>
              <p className="note n3">
                Shipping <b>Veylit 2.2</b> for Mac
              </p>
              <p className="notes-hint hand">psst, you can move these</p>
            </div>

            <div className="cursors" aria-hidden>
              <span className="cur c1">
                <CursorArrow />
                <em>Next.js</em>
              </span>
              <span className="cur c2">
                <CursorArrow />
                <em>Swift</em>
              </span>
              <span className="cur c3">
                <CursorArrow />
                <em>React Native</em>
              </span>
              <span className="cur c4">
                <CursorArrow />
                <em>AI features</em>
              </span>
            </div>

            <p className="hero-lede">
              I’m Oseji Marvellous. For six years I’ve taken products from the first sketch to launch day and the
              fixes after. Open to full-time remote roles, contracts and collaborations.
            </p>
            <div className="hero-actions">
              <AuroraButton href={site.mailHref}>Tell me what you’re building</AuroraButton>
              <WhatsAppButton />
            </div>
            <LiveStatus />
          </div>
        </section>

        <StackMarquee />

        {/* ---------- Work: stacking cards ---------- */}
        <section id="work" className="work" aria-labelledby="work-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="work-title" className="section-title">
                Selected work <sup>0{featured.length + 1}</sup>
              </h2>
              <p className="section-note">Products I designed, built and shipped, for clients and for myself.</p>
            </div>
            <div className="stack">
              {featured.map((p, i) => (
                <article
                  key={p.slug}
                  className="pcard"
                  data-stack
                  style={{ ['--tone' as string]: p.tone, ['--accent' as string]: p.accent, ['--k' as string]: i }}
                  aria-labelledby={`p-${p.slug}`}
                >
                  <div className="pcard-text">
                    <div className="pcard-top">
                      <Badge status={p.status} />
                      <span className="pcard-index">
                        {String(i + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 id={`p-${p.slug}`} className="pcard-name">
                      {p.name}
                    </h3>
                    <p className="pcard-kind">
                      {p.kind}, {p.year}
                    </p>
                    <p className="pcard-summary">{p.summary}</p>
                    <p className="pcard-detail">{p.detail}</p>
                    <ul className="chips chips-dark" aria-label="Built with">
                      {p.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    {p.links.length > 0 ? (
                      <p className="pcard-links">
                        {p.links.map((l, k) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={k === 0 ? 'pl-main' : 'pl-sub'}>
                            {l.label}
                            <ArrowUpRight />
                          </a>
                        ))}
                      </p>
                    ) : (
                      <p className="project-soon hand">not public yet, launching soon</p>
                    )}
                  </div>
                  <Shot p={p} priority={i === 0} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Veylit spotlight ---------- */}
        <article className="vbento" aria-labelledby="veylit-title">
          <div className="wrap">
            <p className="vb-eyebrow hand">and the thing I build for myself</p>
          </div>
          <div className="wrap vb-grid">
            <div className="vb-tile vb-video" data-reveal="shot">
              <LoopVideo src={veylit.video!} poster={veylit.image} label="Veylit product film" />
            </div>
            <div className="vb-tile vb-intro">
              <Badge status={veylit.status} />
              <h3 id="veylit-title" className="vb-name">
                Veylit
              </h3>
              <p className="vb-summary">{veylit.summary}</p>
              <p className="vb-detail">{veylit.detail}</p>
              <div className="vb-links">
                <a className="pill-light" href={veylit.links[0].href} target="_blank" rel="noreferrer">
                  Get Veylit, it’s free
                </a>
                <a className="pill-ghost" href={veylit.links[1].href} target="_blank" rel="noreferrer">
                  Read the Swift source
                </a>
              </div>
            </div>
            <div className="vb-tile vb-scene">
              <p className="vb-label">Try it: pick a live activity</p>
              <NotchScene />
            </div>
            <div className="vb-tile vb-brew">
              <p className="vb-label">Install with Homebrew</p>
              <code>{BREW}</code>
              <CopyText text={BREW} label="Copy command" className="copy-btn copy-dark" />
            </div>
            <div className="vb-tile vb-stat">
              <p className="vb-big">~0%</p>
              <p className="vb-label">CPU at rest. Native Swift, no Electron.</p>
            </div>
            <div className="vb-tile vb-stat vb-stat2">
              <p className="vb-big">Mac → PC</p>
              <p className="vb-label">Sends files to Windows over Nearby Sharing.</p>
            </div>
          </div>
        </article>

        {/* ---------- More I've built ---------- */}
        <section className="more wrap" aria-labelledby="more-title">
          <div className="section-head">
            <h2 id="more-title" className="section-title">
              More I’ve built <sup>{more.length}</sup>
            </h2>
            <p className="section-note">
              Client sites, tools and experiments. And a hundred or so more repositories on{' '}
              <a href={site.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              .
            </p>
          </div>
          <MoreRing items={more} />
        </section>

        {/* ---------- What I work on ---------- */}
        <section id="about" className="about wrap" aria-labelledby="about-title">
          <div className="section-head">
            <h2 id="about-title" className="section-title">
              What I work on
            </h2>
            <p className="section-note">Four kinds of work, one person from the first sketch to the deploy.</p>
          </div>
          <LiveTiles />
        </section>

        {/* ---------- How I work ---------- */}
        <section className="how wrap" aria-labelledby="how-title">
          <Facts />
          <div className="story">
            <div className="story-copy">
              <h2 id="how-title" className="story-title">
                How I work
              </h2>
              <p className="wordlight" data-wordlight>
                {HOW.split(' ').map((w, i) => (
                  <span key={i} className="wl">
                    {w}{' '}
                  </span>
                ))}
              </p>
              <p className="story-small">
                I hold a BSc in Computer Science and Codecademy’s Full Stack Developer certificate. Most of my work is
                remote, with people across time zones.
              </p>
              <div className="story-cta">
                <WhatsAppButton label="Ask me anything on WhatsApp" hover="I read every message" size="sm" />
              </div>
            </div>
            <ol className="timeline" aria-label="Experience">
              {timeline.map((t) => (
                <li key={t.what}>
                  <p className="tl-when">{t.when}</p>
                  <p className="tl-what">
                    {t.what}, <span>{t.where}</span>
                  </p>
                  <p className="tl-note">{t.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div className="aurora" aria-hidden>
            <span className="glow g1" />
            <span className="glow g2" />
            <span className="glow g3" />
          </div>
          <div className="wrap contact-in">
            <p className="contact-status">
              <i aria-hidden /> Available for work. It’s <LocalTime /> here (GMT+1).
            </p>
            <h2 id="contact-title" className="contact-title">
              Have something to build? Let’s talk.
            </h2>
            <div className="contact-grid">
              <div className="contact-brief">
                <p className="contact-lede">
                  Tap what you need and I’ll get a message that already says it. You send it, on WhatsApp or by email.
                </p>
                <BriefBuilder />
              </div>
              <div className="ways">
                <a className="way way-wa" href={site.whatsappHref} target="_blank" rel="noreferrer">
                  <span className="way-icon">
                    <WhatsAppIcon size={24} />
                  </span>
                  <span className="way-text">
                    <span className="way-title">Talk to Codesavan on WhatsApp</span>
                    <span className="way-meta">{site.whatsapp}</span>
                  </span>
                </a>
                <div className="way way-mail">
                  <span className="way-icon">
                    <MailIcon size={22} />
                  </span>
                  <span className="way-text">
                    <a className="way-title stretched" href={site.mailHref}>
                      Email me
                    </a>
                    <span className="way-meta">{site.email}</span>
                  </span>
                  <CopyText text={site.email} label="Copy" className="copy-btn copy-dark way-copy" />
                </div>
                <a className="way way-call" href={site.phoneHref}>
                  <span className="way-icon">
                    <PhoneIcon size={22} />
                  </span>
                  <span className="way-text">
                    <span className="way-title">Call me</span>
                    <span className="way-meta">{site.phone}</span>
                  </span>
                </a>
                <div className="way way-links">
                  <a href={site.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a href={site.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                  <a href={site.x} target="_blank" rel="noreferrer">
                    X
                  </a>
                </div>
              </div>
            </div>
          </div>
          <p className="watermark" aria-hidden>
            Codesavan
          </p>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-in">
          <p>© {new Date().getFullYear()} Oseji Marvellous</p>
          <a href="#top" className="to-top">
            Back to the top
          </a>
        </div>
      </footer>
    </>
  );
}
