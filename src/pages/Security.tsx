import { Link } from 'react-router-dom';

import { Icon } from '../components/Icons';
import { PageHero } from '../components/Layout';
import { usePageTitle } from '../lib/usePageTitle';
import { SITE, bankLine } from '../site';

const PILLARS = [
  {
    icon: <Icon.Account />,
    title: 'Licensed partner banking',
    body: `Naura is not a bank. Customer accounts and funds will be held by ${bankLine}, and money moves over Nigeria's regulated payment networks.`,
  },
  {
    icon: <Icon.Fingerprint />,
    title: 'Verified identities',
    body: 'Every account is matched to a BVN or NIN, with a selfie check for higher limits. One person, one identity, no anonymous accounts.',
  },
  {
    icon: <Icon.Lock />,
    title: 'Protected access',
    body: "Your password, PIN and Face ID keep your account locked to you. Signing in on a new phone needs a one-time code, so nobody can take over your account from another device.",
  },
  {
    icon: <Icon.Shield />,
    title: 'Scam protection',
    body: 'We check transfers for warning signs, like a new recipient late at night or an unusual amount, and ask you to confirm before money leaves.',
  },
  {
    icon: <Icon.Doc />,
    title: 'Data protection',
    body: 'We follow the Nigeria Data Protection Act 2023. Your data is encrypted in transit and at rest, kept in Nigeria, and never sold.',
  },
  {
    icon: <Icon.Bell />,
    title: 'Always in the loop',
    body: 'Instant alerts for money in and out and for new sign-ins, so you spot anything unusual straight away.',
  },
];

export default function Security() {
  usePageTitle('Security');
  return (
    <>
      <PageHero
        eyebrow="Security"
        title="Built to keep your money safe."
        lead="Trust is the foundation of a money app. Here's how Naura protects you, your account and your data."
      />

      <section className="band-white">
        <div className="container grid-3">
          {PILLARS.map((p, i) => (
            <article className={`card${i === 0 ? ' card-dark' : i === 4 ? ' card-lime' : ''}`} key={p.title}>
              <div className="icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p className="muted">{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band-teal">
        <div className="container" style={{ maxWidth: 860 }}>
          <span className="eyebrow">Stay safe</span>
          <h2>Naura will never ask for your PIN, password or one-time code.</h2>
          <p className="lead">
            Not by phone, SMS, email, WhatsApp or social media. Anyone who asks is a scammer, even if they say they
            work for Naura or your bank.
          </p>
          <ul className="checks">
            <li>Never share your one-time codes with anyone</li>
            <li>Check the account name before every transfer</li>
            <li>Be careful with urgent requests, especially late at night</li>
            <li>If something feels wrong, stop, and report it in the app</li>
          </ul>
          <p>
            Think you've been targeted? Email <a href={`mailto:${SITE.emails.support}`} style={{ color: '#D2DE32' }}>{SITE.emails.support}</a>{' '}
            or use "Report a scam" in the app.
          </p>
        </div>
      </section>

      <section className="band-cream">
        <div className="container" style={{ maxWidth: 860 }}>
          <span className="eyebrow">Responsible disclosure</span>
          <h2>Report a security issue</h2>
          <p className="lead">
            Found a vulnerability in Naura? Please tell us privately at{' '}
            <a href={`mailto:${SITE.emails.hello}`}>{SITE.emails.hello}</a> so we can fix it before it affects anyone.
            Read our <Link to="/privacy">Privacy Policy</Link> to see how we handle data.
          </p>
        </div>
      </section>
    </>
  );
}
