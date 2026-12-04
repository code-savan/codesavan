import {
  siExpo,
  siFirebase,
  siGooglegemini,
  siNextdotjs,
  siPostgresql,
  siReact,
  siStripe,
  siSupabase,
  siSwift,
  siTypescript,
  siVercel,
} from 'simple-icons';

type Icon = { slug: string; title: string; hex: string; path: string };

function Tools({ list }: { list: Icon[] }) {
  return (
    <ul className="lt-tools" aria-label="Tools">
      {list.map((t) => (
        <li key={t.slug} title={t.title} style={{ ['--bc' as string]: `#${t.hex}` }}>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
            <path d={t.path} />
          </svg>
          {t.title}
        </li>
      ))}
    </ul>
  );
}

/**
 * What I work on, shown as the work itself: four small pieces of live interface,
 * each on a short loop that only plays while it is on screen.
 */
export function LiveTiles() {
  return (
    <div className="lt-grid">
      {/* Web: a dashboard drawing its chart, then a payment landing */}
      <article className="lt lt-web" data-loop>
        <div className="lt-visual" aria-hidden>
          <div className="lt-browser">
            <div className="lt-bar">
              <i />
              <i />
              <i />
              <span>app.yourproduct.com</span>
            </div>
            <div className="lt-dash">
              <div className="lt-kpis">
                <p>
                  <span>Revenue this week</span>
                  <b>₦2,418,000</b>
                </p>
                <p>
                  <span>New customers</span>
                  <b>184</b>
                </p>
              </div>
              <svg className="lt-chart" viewBox="0 0 300 90" preserveAspectRatio="none">
                <path className="lt-area" d="M0 78 C30 70 50 74 75 60 S120 44 150 50 S205 22 230 26 S280 8 300 6 V90 H0 Z" />
                <path className="lt-line" pathLength={1} d="M0 78 C30 70 50 74 75 60 S120 44 150 50 S205 22 230 26 S280 8 300 6" />
              </svg>
            </div>
            <div className="lt-toast">
              <span className="lt-ok">✓</span>
              <span>
                <b>Payment received</b> ₦45,000 from Ada
              </span>
            </div>
          </div>
        </div>
        <h3>Web apps and websites</h3>
        <p>Fast sites and full products with accounts, payments, dashboards and admin panels.</p>
        <Tools list={[siNextdotjs, siReact, siTypescript, siSupabase, siPostgresql]} />
      </article>

      {/* Mobile: a savings circle filling up */}
      <article className="lt lt-mobile" data-loop>
        <div className="lt-visual" aria-hidden>
          <div className="lt-phone">
            <div className="lt-notch" />
            <p className="lt-ph-title">Family circle</p>
            <div className="lt-ring">
              <svg viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" />
                <circle className="lt-ring-fill" cx="50" cy="50" r="40" pathLength={1} />
              </svg>
              <p>
                <b>₦600k</b>
                <span>of ₦900k</span>
              </p>
            </div>
            <ul className="lt-rows">
              <li>
                <i style={{ background: '#7fe0a8' }} />
                Tunde paid <b>₦50k</b>
              </li>
              <li>
                <i style={{ background: '#f0a35e' }} />
                Amaka paid <b>₦50k</b>
              </li>
              <li>
                <i style={{ background: '#60a5fa' }} />
                Payout on Friday
              </li>
            </ul>
          </div>
        </div>
        <h3>Mobile apps</h3>
        <p>iOS and Android from one codebase, talking to a real backend.</p>
        <Tools list={[siReact, siExpo, siStripe, siFirebase]} />
      </article>

      {/* Mac: the island morphing on a menu bar */}
      <article className="lt lt-mac" data-loop>
        <div className="lt-visual" aria-hidden>
          <div className="lt-desk">
            <div className="lt-menubar">
              <b>Veylit</b>
              <span>File</span>
              <span>Edit</span>
              <span className="lt-time">9:41</span>
            </div>
            <div className="lt-island">
              <span className="lt-art" />
              <span className="lt-eq">
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
          </div>
        </div>
        <h3>Mac software</h3>
        <p>Native macOS apps that feel at home on the system, down to the animation curves.</p>
        <Tools list={[siSwift]} />
      </article>

      {/* AI: a lead asks, the assistant answers in about a second */}
      <article className="lt lt-ai" data-loop>
        <div className="lt-visual" aria-hidden>
          <div className="lt-chat">
            <p className="lt-msg lt-in">Hi, how much for a roof inspection?</p>
            <div className="lt-reply">
              <p className="lt-typing">
                <i />
                <i />
                <i />
              </p>
              <p className="lt-msg lt-out">It’s free this week. Can I book you for Thursday at 10am?</p>
            </div>
            <p className="lt-speed">Replied in 1.1s</p>
          </div>
        </div>
        <h3>AI features</h3>
        <p>Assistants and automations wired into the product, answering the moment a customer asks.</p>
        <Tools list={[siGooglegemini, siVercel, siTypescript]} />
      </article>
    </div>
  );
}
