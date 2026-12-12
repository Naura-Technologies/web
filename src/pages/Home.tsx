import { useState } from 'react';
import { Link } from 'react-router-dom';

import { Icon } from '../components/Icons';
import { StoreButtons } from '../components/Layout';
import { VibeDemo } from '../components/VibeDemo';
import { HERO_CHIP } from '../content/vibes';
import { usePageTitle } from '../lib/usePageTitle';
import { SITE, bankLine } from '../site';

const FAQ = [
  {
    q: 'Is Naura a bank?',
    a: `No. Naura is a financial technology company. Your account and money will be held by ${bankLine}. We'll name our banking partner here before launch.`,
  },
  {
    q: 'When can I use Naura?',
    a: "We're preparing to launch, starting with a small group of users in Lagos. The app will be available on the App Store and Google Play.",
  },
  {
    q: 'What do I need to sign up?',
    a: 'A Nigerian phone number, your BVN or NIN, and a smartphone with a camera for a quick selfie. You need to be 18 or older.',
  },
  {
    q: 'Will Naura roast me?',
    a: 'Only if you ask it to. Pick Plain, Playful or Full Wahala, and change it any time. Naura teases the spending, never the person, and anything serious, like a failed payment or a scam warning, is always said plainly.',
  },
  {
    q: 'How much does it cost?',
    a: 'Opening an account will be free. Any fee for a payment is always shown to you before you confirm it. Our full pricing will be published before launch.',
  },
];

const TRUST = [
  { icon: <Icon.Shield />, text: `Accounts held by ${bankLine}` },
  { icon: <Icon.Fingerprint />, text: 'Every account verified with BVN or NIN' },
  { icon: <Icon.Lock />, text: 'PIN or Face ID on every payment' },
  { icon: <Icon.Check />, text: 'Every fee shown before you pay' },
];

const STEPS = [
  { title: 'Sign up with your number', body: 'Download Naura, enter your phone number and confirm it with a one-time code.' },
  {
    title: 'Verify who you are',
    body: 'Confirm your BVN or NIN and take a quick selfie. It keeps your account safe and in your name only.',
  },
  {
    title: 'Get your account number',
    body: 'Your account number arrives right away. Add money from any bank and start sending and paying.',
  },
];

/** The hero's "Money in" notification. Tap it and it talks back. */
function HeroNotification() {
  const [i, setI] = useState(0);
  const line = HERO_CHIP[i % HERO_CHIP.length];
  return (
    <button
      type="button"
      className="float-card float-notif"
      onClick={() => setI((n) => n + 1)}
      aria-label={`${line.small}: ${line.big}. Tap for another.`}>
      <img src="/logo.svg" alt="" width={34} height={34} />
      <span key={i} className="float-notif-text" aria-live="polite">
        <small>{line.small}</small>
        <b>{line.big}</b>
      </span>
    </button>
  );
}

/** The app's Home screen, drawn in HTML so it stays sharp and on-brand. Decorative. */
function PhoneHome() {
  return (
    <div className="device" aria-hidden="true">
      <div className="device-screen">
        <div className="device-notch" />
        <div className="app-top">
          <div>
            <small>Good evening</small>
            <b>Ada</b>
          </div>
          <span className="app-avatar">AO</span>
        </div>
        <div className="app-balance">
          <small>Available balance</small>
          <div className="app-amount">
            ₦184,500<span>.00</span>
          </div>
          <div className="app-acct">
            <span>Account · 99 1234 5678</span>
            <Icon.Copy />
          </div>
        </div>
        <div className="app-actions">
          {[
            { icon: <Icon.Send />, label: 'Send' },
            { icon: <Icon.Plus />, label: 'Add money' },
            { icon: <Icon.Bolt />, label: 'Bills' },
            { icon: <Icon.Grid />, label: 'More' },
          ].map((a) => (
            <span key={a.label}>
              <i>{a.icon}</i>
              {a.label}
            </span>
          ))}
        </div>
        <div className="app-list">
          <small>Today</small>
          {[
            { name: 'Tunde Bakare', meta: 'Transfer in · 6:42 PM', amount: '+₦25,000', in: true },
            { name: 'Ikeja Electric', meta: 'Prepaid token · 2:10 PM', amount: '−₦10,000', in: false },
            { name: 'MTN airtime', meta: '0803 ••• 4567 · 9:05 AM', amount: '−₦2,000', in: false },
          ].map((t) => (
            <div className="app-row" key={t.name}>
              <span className={`app-dot${t.in ? ' in' : ''}`}>{t.name[0]}</span>
              <span className="app-row-text">
                <b>{t.name}</b>
                <small>{t.meta}</small>
              </span>
              <b className={t.in ? 'pos' : ''}>{t.amount}</b>
            </div>
          ))}
        </div>
        <div className="app-tabs">
          <span className="on">
            <Icon.Grid />
            Home
          </span>
          <span>
            <Icon.Send />
            Pay
          </span>
          <span>
            <Icon.Doc />
            History
          </span>
          <span>
            <Icon.Account />
            Me
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  usePageTitle();
  return (
    <>
      {/* ---------- Hero: the product, not a stock photo ---------- */}
      <section className="hero2">
        <div className="hero2-glow" aria-hidden="true" />
        <div className="container hero2-grid">
          <div className="hero2-copy">
            <span className="hero-badge reveal">
              <i /> Launching soon in Lagos
            </span>
            <h1 className="reveal reveal-2">
              Money with <span className="hl">aura.</span>
            </h1>
            <p className="hero2-lead reveal reveal-3">
              Your own account number, transfers to any bank in seconds, and every bill in one place. A money app built
              for how Nigerians actually pay, with a little personality if you want it.
            </p>
            <div className="hero2-actions reveal reveal-3" id="download">
              <StoreButtons />
              <a className="text-link" href="#how">
                See how it works <Icon.Arrow />
              </a>
            </div>
          </div>

          <div className="hero2-art reveal reveal-2">
            <PhoneHome />
            <HeroNotification />
            <div className="float-card float-check" aria-hidden="true">
              <span className="float-check-icon">
                <Icon.Check />
              </span>
              <span>
                <small>Name confirmed</small>
                <b>Chiamaka Eze · GTBank</b>
              </span>
            </div>
          </div>
        </div>

        <div className="container">
          <ul className="trust-strip" aria-label="How Naura protects you">
            {TRUST.map((t) => (
              <li key={t.text}>
                <span className="trust-icon">{t.icon}</span>
                {t.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Features: a bento of real app moments ---------- */}
      <section className="features2">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Everything you need</span>
            <h2>Your everyday money, sorted.</h2>
            <p className="lead">One app for the things you do with money every day.</p>
          </div>

          <div className="bento">
            <article className="tile tile-dark tile-account">
              <div className="tile-copy">
                <h3>Your own account number, in minutes</h3>
                <p>Verify with your BVN or NIN and get a personal account number. Receive money from any Nigerian bank or app.</p>
              </div>
              <div className="mini-card" aria-hidden="true">
                <small>Naura account</small>
                <b>99 1234 5678</b>
                <span className="mini-card-row">
                  <span>Ada Okafor</span>
                  <span className="mini-copy">
                    <Icon.Copy /> Copy
                  </span>
                </span>
              </div>
            </article>

            <article className="tile tile-transfer">
              <div className="tile-copy">
                <h3>Transfers that check first</h3>
                <p>We confirm the account name before you pay, and show every fee up front.</p>
              </div>
              <div className="mini-transfer" aria-hidden="true">
                <div className="mini-field">
                  <small>To</small>
                  <b>0123456789 · GTBank</b>
                </div>
                <div className="mini-ok">
                  <Icon.Check /> Chiamaka Eze
                </div>
                <div className="mini-amount">
                  <small>Amount</small>
                  <b>₦15,000.00</b>
                </div>
                <div className="mini-sum">
                  <small>Fee</small>
                  <small>₦10.00</small>
                </div>
                <div className="mini-pay">
                  <Icon.Fingerprint /> Confirm with Face ID
                </div>
              </div>
            </article>

            <article className="tile tile-lime tile-bills">
              <div className="tile-copy">
                <h3>Bills without the wahala</h3>
                <p>Airtime, data, electricity and cable. Your meter token shows up the moment it's issued.</p>
              </div>
              <div className="mini-token" aria-hidden="true">
                <small>Ikeja Electric · token</small>
                <b>4821 0937 5512 6604 2219</b>
              </div>
            </article>

            <article className="tile tile-scam">
              <div className="tile-copy">
                <h3>Scam checks</h3>
                <p>New recipient late at night? We pause and ask before money leaves.</p>
              </div>
              <div className="mini-warn" aria-hidden="true">
                <Icon.Alert />
                <span>First payment to this account. Do you know them?</span>
              </div>
            </article>

            <article className="tile tile-receipts">
              <div className="tile-copy">
                <h3>Receipts and statements</h3>
                <p>Share a clean receipt for any payment. PDF statements any time.</p>
              </div>
              <div className="mini-receipt" aria-hidden="true">
                <span className="mini-receipt-ok">
                  <Icon.Check />
                </span>
                <b>₦15,000.00</b>
                <small>Sent to Chiamaka Eze</small>
                <span className="mini-receipt-share">Share receipt</span>
              </div>
            </article>

            <article className="tile tile-alerts">
              <div className="tile-copy">
                <h3>Instant alerts</h3>
                <p>Know the moment money moves, with quiet hours for everything that can wait till morning.</p>
              </div>
              <div className="mini-alerts" aria-hidden="true">
                <div className="mini-alert">
                  <img src="/logo.svg" alt="" width={28} height={28} />
                  <span>
                    <b>Money received</b>
                    <small>₦25,000.00 from Tunde</small>
                  </span>
                  <small className="mini-alert-time">now</small>
                </div>
                <div className="mini-alert faded">
                  <img src="/logo.svg" alt="" width={28} height={28} />
                  <span>
                    <b>Token ready</b>
                    <small>Ikeja Electric · ₦10,000</small>
                  </span>
                  <small className="mini-alert-time">2h</small>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <VibeDemo />

      {/* ---------- How it works ---------- */}
      <section className="how" id="how">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Get started</span>
            <h2>Up and running in minutes.</h2>
          </div>
          <ol className="how-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="how-step">
                <span className="how-num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Security ---------- */}
      <section className="secure">
        <div className="container secure-grid">
          <div className="secure-photo">
            <img src="/img/market.jpg" alt="A trader at a market stall" width={720} height={540} loading="lazy" />
            <div className="float-card secure-badge" aria-hidden="true">
              <span className="float-check-icon">
                <Icon.Shield />
              </span>
              <span>
                <small>Identity</small>
                <b>BVN verified</b>
              </span>
            </div>
          </div>
          <div>
            <span className="eyebrow">Built on trust</span>
            <h2>Your money, protected.</h2>
            <p className="lead">Security isn't a feature we add later. It's in how Naura is built.</p>
            <ul className="secure-list">
              <li>
                <b>A licensed partner bank</b>
                <span>Your account and money are held by {bankLine}.</span>
              </li>
              <li>
                <b>Checks on every account</b>
                <span>Identity matched to your BVN or NIN, with a selfie.</span>
              </li>
              <li>
                <b>Your approval on every payment</b>
                <span>PIN or Face ID, every time money leaves.</span>
              </li>
              <li>
                <b>Your data, encrypted</b>
                <span>In transit and at rest. We never ask for your PIN, password or codes.</span>
              </li>
            </ul>
            <Link className="text-link" to="/security">
              How we keep you safe <Icon.Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="faq2">
        <div className="container faq2-grid">
          <div>
            <span className="eyebrow">Questions</span>
            <h2>Good to know.</h2>
            <p className="lead">
              Something else on your mind? <Link to="/contact">Talk to us</Link>.
            </p>
          </div>
          <div>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Download: the phone in hand, next to the store buttons ---------- */}
      <section className="download" aria-labelledby="download-title">
        <div className="download-rings" aria-hidden="true" />
        <div className="container download-grid">
          <div className="download-visual" aria-hidden={!SITE.handPhoto}>
            <div className="download-blob" />
            {SITE.handPhoto ? (
              <img
                className="download-hand"
                src={SITE.handPhoto}
                alt="A hand holding a phone with the Naura app open"
                width={900}
                height={1100}
                loading="lazy"
              />
            ) : (
              <div className="splash-device">
                <div className="splash-screen">
                  <div className="device-notch" />
                  <span className="splash-icon">
                    <img src="/logo.svg" alt="" width={64} height={64} />
                  </span>
                  <b>naura</b>
                  <small>Money with aura</small>
                </div>
              </div>
            )}
          </div>
          <div className="download-copy">
            <span className="eyebrow">Coming soon</span>
            <h2 id="download-title">Download Naura and give your money some aura.</h2>
            <p className="lead">Launching soon on iOS and Android, starting in Lagos. Be among the first to try it.</p>
            <StoreButtons soonTag={false} />
          </div>
        </div>
      </section>
    </>
  );
}
