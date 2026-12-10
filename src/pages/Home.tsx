import { Link } from 'react-router-dom';

import { Icon } from '../components/Icons';
import { StoreButtons } from '../components/Layout';
import { usePageTitle } from '../lib/usePageTitle';
import { bankLine } from '../site';

const FEATURES = [
  {
    icon: <Icon.Account />,
    tone: 'teal',
    title: 'Your own account number',
    body: 'Verify with your BVN or NIN and get a personal account number in minutes. Receive money from any Nigerian bank or app.',
  },
  {
    icon: <Icon.Send />,
    tone: '',
    title: 'Fast transfers',
    body: 'Send to any bank in Nigeria. We confirm the account name before you pay, and show every fee up front.',
  },
  {
    icon: <Icon.Bolt />,
    tone: 'lime',
    title: 'Bills and airtime',
    body: "Buy airtime and data, pay for electricity and cable TV. Prepaid meter tokens appear in the app the moment they're issued.",
  },
  {
    icon: <Icon.Shield />,
    tone: '',
    title: 'Scam checks',
    body: 'We flag risky transfers before they leave your account, like a new recipient late at night, and make it easy to report a scam.',
  },
  {
    icon: <Icon.Doc />,
    tone: 'lime',
    title: 'Receipts and statements',
    body: 'Share a clean receipt for any payment and download PDF statements whenever you need them.',
  },
  {
    icon: <Icon.Bell />,
    tone: 'teal',
    title: 'Instant alerts',
    body: 'Know the moment money comes in or goes out, with quiet hours so non-urgent alerts wait till morning.',
  },
];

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
    q: 'How much does it cost?',
    a: 'Opening an account will be free. Any fee for a payment is always shown to you before you confirm it. Our full pricing will be published before launch.',
  },
];

export default function Home() {
  usePageTitle();
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-badge reveal">
              <i /> Launching soon in Lagos
            </span>
            <h1 className="reveal reveal-2">
              Money with <span className="hl">aura.</span>
            </h1>
            <p className="lead reveal reveal-3">
              Naura is a simple, secure money app for everyday Nigerians. Get your own account number, send money to
              any bank in seconds, and pay your bills, all in one place.
            </p>
            <div id="download">
              <StoreButtons />
            </div>
          </div>
          <div className="hero-art reveal reveal-2">
            <div className="hero-chip" aria-hidden="true">
              <span className="dot">₦</span>
              <span>
                <small className="muted">Money in</small>
                <b>+₦25,000.00</b>
              </span>
            </div>
            <img src="/img/lagos.jpg" alt="A Lagos street at dusk" width={720} height={900} fetchPriority="high" />
            <div className="hero-card" aria-hidden="true">
              <small>Available balance</small>
              <div className="amount">₦184,500.00</div>
              <span className="pill">Transfer received · ₦25,000</span>
            </div>
          </div>
        </div>
      </section>

      <section className="band-white">
        <div className="container">
          <span className="eyebrow">Everything you need</span>
          <h2>Your everyday money, sorted.</h2>
          <p className="lead">One app for the things you do with money every day, built for how Nigerians actually pay.</p>
          <div className="grid-3" style={{ marginTop: 40 }}>
            {FEATURES.map((f) => (
              <article className="card" key={f.title}>
                <div className={`icon ${f.tone}`}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p className="muted">{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="eyebrow">Get started</span>
          <h2>Up and running in minutes.</h2>
          <div className="steps" style={{ marginTop: 36 }}>
            <div className="step card">
              <h3>Sign up with your number</h3>
              <p className="muted">Download Naura, enter your phone number and confirm it with a one-time code.</p>
            </div>
            <div className="step card">
              <h3>Verify your identity</h3>
              <p className="muted">
                Confirm your BVN or NIN and take a quick selfie. It keeps your account safe and in your name only.
              </p>
            </div>
            <div className="step card">
              <h3>Get your account number</h3>
              <p className="muted">
                Receive your account number right away. Add money from any bank and start sending and paying.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band-teal">
        <div className="container split">
          <div>
            <span className="eyebrow">Built on trust</span>
            <h2>Your money, protected.</h2>
            <p className="lead">Security isn't a feature we add later. It's in how Naura is built.</p>
            <ul className="checks">
              <li>Accounts provided by {bankLine}</li>
              <li>Identity checks on every account, matched to your BVN or NIN</li>
              <li>PIN or Face ID to confirm every payment</li>
              <li>Encryption for your data, in transit and at rest</li>
              <li>We will never ask for your PIN, password or one-time codes</li>
            </ul>
            <Link className="btn btn-lime" to="/security">
              How we keep you safe
            </Link>
          </div>
          <img src="/img/market.jpg" alt="A trader at a market stall" width={720} height={540} loading="lazy" />
        </div>
      </section>

      <section>
        <div className="container" style={{ maxWidth: 820 }}>
          <span className="eyebrow">Questions</span>
          <h2>Good to know.</h2>
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta on-dark">
            <div>
              <h2>Money with aura is almost here.</h2>
              <p>Naura is launching soon on iOS and Android.</p>
            </div>
            <StoreButtons soonTag={false} />
          </div>
        </div>
      </section>
    </>
  );
}
