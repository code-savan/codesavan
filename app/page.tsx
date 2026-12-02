import Image from 'next/image';
import { Island } from '@/components/site/Island';
import { Motion } from '@/components/site/Motion';
import { NotchScene } from '@/components/site/NotchScene';
import { Reel } from '@/components/site/Reel';
import { FloatingChat } from '@/components/site/FloatingChat';
import { AuroraButton, WhatsAppButton } from '@/components/site/Buttons';
import { CopyText, LocalTime, LoopVideo } from '@/components/site/Bits';
import { ArrowUpRight, CapIcon, CursorArrow, MailIcon, PhoneIcon, WhatsAppIcon } from '@/components/site/Icons';
import {
  capabilities,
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

      <header className="topbar wrap">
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

            <div className="sel">
              <h1 id="hero-title" className="name">
                Codesavan
                <span className="sr-only">, Oseji Marvellous, a full stack engineer for web, mobile and Mac</span>
              </h1>
              <i className="h tl" aria-hidden />
              <i className="h tr" aria-hidden />
              <i className="h bl" aria-hidden />
              <i className="h br" aria-hidden />
              <span className="sel-tag" aria-hidden>
                Full stack engineer, 6 years
              </span>
            </div>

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
              I’m Oseji Marvellous. I design and build web apps, mobile apps and Mac software, from the first sketch to
              launch day and the fixes after. Open to full-time remote roles, contracts and collaborations.
            </p>
            <div className="hero-actions">
              <AuroraButton href={site.mailHref}>Tell me what you’re building</AuroraButton>
              <WhatsAppButton />
            </div>
          </div>
        </section>

        {/* ---------- Reel ---------- */}
        <section className="reel-band" aria-label="A reel of my work">
          <div className="wrap reel-head">
            <p className="hand">a few things I’ve shipped</p>
            <p className="reel-count">
              Web, mobile and Mac <sup>10+</sup>
            </p>
          </div>
          <Reel />
        </section>

        {/* ---------- Work ---------- */}
        <section id="work" className="work" aria-labelledby="work-title">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <h2 id="work-title" className="section-title">
                Selected work <sup>06</sup>
              </h2>
              <p className="section-note">Products I designed, built and shipped, for clients and for myself.</p>
            </div>
          </div>

          <article className="vbento" aria-labelledby="veylit-title">
            <div className="wrap vb-grid">
              <div className="vb-tile vb-video" data-reveal="shot">
                <LoopVideo src={veylit.video!} poster={veylit.image} label="Veylit product film" />
              </div>
              <div className="vb-tile vb-intro" data-reveal>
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
              <div className="vb-tile vb-scene" data-reveal>
                <p className="vb-label">Try it: pick a live activity</p>
                <NotchScene />
              </div>
              <div className="vb-tile vb-brew" data-reveal>
                <p className="vb-label">Install with Homebrew</p>
                <code>{BREW}</code>
                <CopyText text={BREW} label="Copy command" className="copy-btn copy-dark" />
              </div>
              <div className="vb-tile vb-stat" data-reveal>
                <p className="vb-big">~0%</p>
                <p className="vb-label">CPU at rest. Native Swift, no Electron.</p>
              </div>
              <div className="vb-tile vb-stat vb-stat2" data-reveal>
                <p className="vb-big">Mac → PC</p>
                <p className="vb-label">Sends files to Windows over Nearby Sharing.</p>
              </div>
            </div>
          </article>

          <div className="wrap">
            <ul className="projects">
              {featured.map((p, i) => (
                <li key={p.slug} className={`project${i % 2 ? ' flip' : ''}`}>
                  <Shot p={p} priority={i === 0} />
                  <div className="project-text" data-reveal>
                    <Badge status={p.status} />
                    <h3 className="project-name">{p.name}</h3>
                    <p className="project-kind">
                      {p.kind}, {p.year}
                    </p>
                    <p className="project-summary">{p.summary}</p>
                    <p className="project-detail">{p.detail}</p>
                    <ul className="chips" aria-label="Built with">
                      {p.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    {p.links.length > 0 ? (
                      <p className="project-links">
                        {p.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                            {l.label}
                            <ArrowUpRight />
                          </a>
                        ))}
                      </p>
                    ) : (
                      <p className="project-soon hand">not public yet, launching soon</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="more" data-reveal>
              <h3 className="more-title">More I’ve built</h3>
              <ul className="more-list">
                {more.map((m) => (
                  <li key={m.name}>
                    <a href={m.href} target="_blank" rel="noreferrer">
                      <span className="more-name">{m.name}</span>
                      <span className="more-what">{m.what}</span>
                      <span className="more-stack">{m.stack}</span>
                      <ArrowUpRight />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="more-note">
                And a hundred or so more repositories on{' '}
                <a href={site.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="about wrap" aria-labelledby="about-title">
          <div className="section-head" data-reveal>
            <h2 id="about-title" className="section-title">
              What I work on
            </h2>
            <p className="section-note">Four kinds of work, one person from design to deploy.</p>
          </div>
          <div className="caps">
            {capabilities.map((c, i) => (
              <div key={c.title} className="cap" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <CapIcon name={c.icon} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <p className="cap-tools">{c.tools}</p>
              </div>
            ))}
          </div>

          <div className="story">
            <div className="story-copy" data-reveal>
              <h3>How I work</h3>
              <p>
                I care about the parts people feel: how fast a page opens, how a button answers a tap, whether
                checkout works on a bad connection. I take a project from the first conversation to a deployed
                product, write the backend as carefully as the interface, and stay around to fix what real users
                find.
              </p>
              <p>
                I hold a BSc in Computer Science and Codecademy’s Full Stack Developer certificate. Most of my work
                is remote, with people across time zones.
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
            <h2 id="contact-title" className="contact-title" data-reveal>
              Have something to build? Let’s talk.
            </h2>
            <p className="contact-lede">Pick whatever’s easiest for you. Every message reaches me directly.</p>

            <div className="ways">
              <a className="way way-wa" href={site.whatsappHref} target="_blank" rel="noreferrer" data-reveal>
                <span className="way-icon">
                  <WhatsAppIcon size={26} />
                </span>
                <span className="way-title">Talk to Codesavan on WhatsApp</span>
                <span className="way-body">The quickest way to reach me. Voice notes welcome.</span>
                <span className="way-bubble" aria-hidden>
                  Hi Codesavan, I’d like to build…
                  <span className="typing">
                    <i />
                    <i />
                    <i />
                  </span>
                </span>
                <span className="way-meta">{site.whatsapp}</span>
              </a>

              <div className="way way-mail" data-reveal>
                <span className="way-icon">
                  <MailIcon size={24} />
                </span>
                <a className="way-title stretched" href={site.mailHref}>
                  Send me your brief
                </a>
                <span className="way-body">Opens your mail app with a short brief ready to fill in.</span>
                <span className="way-meta">{site.email}</span>
                <CopyText text={site.email} label="Copy email" className="copy-btn copy-dark way-copy" />
              </div>

              <a className="way way-call" href={site.phoneHref} data-reveal>
                <span className="way-icon">
                  <PhoneIcon size={24} />
                </span>
                <span className="way-title">Prefer to talk? Call me</span>
                <span className="way-body">Happy to talk a project through on a quick call.</span>
                <span className="way-meta">{site.phone}</span>
              </a>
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
          <nav aria-label="Elsewhere" className="footer-links">
            <a href={site.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={site.x} target="_blank" rel="noreferrer">
              X
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
