import { Link } from 'react-router-dom';

import { PageHero } from '../components/Layout';
import { usePageTitle } from '../lib/usePageTitle';
import { SITE } from '../site';

const VALUES = [
  { title: 'Clear, always', body: 'Every fee and limit shown before you confirm. No fine print surprises.' },
  { title: 'Safe by design', body: 'Security and scam protection are part of every screen, not an afterthought.' },
  { title: 'Built for here', body: 'Designed for Nigerian phones, networks and the way people really pay.' },
];

export default function About() {
  usePageTitle('About');
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Money that works for you."
        lead="Naura is building a money app that young Nigerians actually enjoy using: simple, trustworthy and made for everyday life."
      />

      <section className="band-white">
        <div className="container split">
          <div>
            <span className="eyebrow">Our mission</span>
            <h2>Make everyday money simple and safe.</h2>
            <p className="lead">
              Too many money apps feel cold, confusing or risky. We believe managing money should feel clear and
              calm, from your first transfer to your hundredth bill payment.
            </p>
            <p className="muted">
              Naura brings your account, transfers and bills into one place, with protection built in. We start in
              Lagos and grow from there.
            </p>
          </div>
          <img src="/img/friends.jpg" alt="Friends together" width={720} height={540} loading="lazy" />
        </div>
      </section>

      <section>
        <div className="container">
          <span className="eyebrow">What we stand for</span>
          <h2>Our principles.</h2>
          <div className="grid-3" style={{ marginTop: 32 }}>
            {VALUES.map((v, i) => (
              <article className={`card${i === 0 ? ' card-dark' : i === 2 ? ' card-lime' : ''}`} key={v.title}>
                <h3>{v.title}</h3>
                <p className="muted">{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band-teal">
        <div className="container" style={{ maxWidth: 860 }}>
          <span className="eyebrow">Who we are</span>
          {SITE.group ? (
            <>
              <h2>Part of {SITE.group}.</h2>
              <p className="lead">
                Naura is a product of {SITE.group}, a Nigerian group building consumer brands with roots in our
                communities and ambitions beyond them.
              </p>
            </>
          ) : (
            <>
              <h2>A Nigerian team, building for Nigerians.</h2>
              <p className="lead">
                We're a Lagos team building the money app we always wanted: simple, safe and made for everyday life.
              </p>
            </>
          )}
          <p className="lead">
            Naura is a financial technology company, not a bank. We work with licensed partners regulated by the
            Central Bank of Nigeria to provide accounts and payments.
          </p>
          <Link className="btn btn-lime" to="/contact">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
