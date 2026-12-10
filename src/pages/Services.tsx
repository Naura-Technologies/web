import { Link } from 'react-router-dom';

import { Icon } from '../components/Icons';
import { PageHero, StoreButtons } from '../components/Layout';
import { usePageTitle } from '../lib/usePageTitle';
import { bankLine } from '../site';

const SERVICES = [
  {
    id: 'accounts',
    icon: <Icon.Account />,
    title: 'Personal accounts',
    body: `A Naura account gives you your own Nigerian account number (NUBAN), provided by ${bankLine}. Use it to receive salary, payments from friends and transfers from any bank or app.`,
    points: [
      'Open in minutes with your BVN or NIN',
      'Your account name matches your verified identity',
      'Limits grow as you verify more (tiered KYC)',
      'Instant alerts for every credit and debit',
    ],
    image: '/img/friends.jpg',
    alt: 'Friends smiling together',
  },
  {
    id: 'transfers',
    icon: <Icon.Send />,
    title: 'Transfers',
    body: 'Send money to any bank account in Nigeria over the NIP network. Every transfer is built to be safe to retry and impossible to send twice by accident.',
    points: [
      'Account name confirmed before you pay',
      'Fees shown up front, before you confirm',
      'Saved recipients for quick repeat payments',
      'Shareable receipts with no account numbers or balances',
    ],
    image: '/img/celebrate.jpg',
    alt: 'A person celebrating',
  },
  {
    id: 'bills',
    icon: <Icon.Bolt />,
    title: 'Bills and airtime',
    body: 'Top up airtime and data on all major networks, and pay for electricity and cable TV. We only mark a bill as paid once the provider confirms.',
    points: [
      'Airtime and data: MTN, Airtel, Glo, 9mobile',
      'Electricity: prepaid tokens and postpaid bills',
      'Cable TV: DStv, GOtv, StarTimes',
      'Save meters and numbers to pay again in two taps',
    ],
    image: '/img/market.jpg',
    alt: 'A busy market',
  },
];

export default function Services() {
  usePageTitle('Services');
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everyday money, done properly."
        lead="Naura brings your account, transfers and bills into one secure app. Here's what you'll be able to do at launch."
      />

      {SERVICES.map((s, i) => (
        <section key={s.id} id={s.id} className={i % 2 === 0 ? 'band-white' : undefined}>
          <div className="container split">
            <div style={{ order: i % 2 === 0 ? 0 : 1 }}>
              <div className="icon teal">{s.icon}</div>
              <h2>{s.title}</h2>
              <p className="lead">{s.body}</p>
              <ul className="checks">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <img src={s.image} alt={s.alt} width={720} height={540} loading="lazy" />
          </div>
        </section>
      ))}

      <section>
        <div className="container">
          <span className="eyebrow">Coming later</span>
          <h2>More ways to fund your account.</h2>
          <p className="lead">
            We're working with licensed partners on more ways to add money. Each one launches only after the right
            approvals are in place.
          </p>
          <div className="grid-2" style={{ marginTop: 32 }}>
            <article className="card">
              <h3>Stablecoin funding</h3>
              <p className="muted">
                Turn USDT or USDC into naira in your Naura account, through a licensed partner. Naura never holds or
                converts crypto itself.
              </p>
            </article>
            <article className="card">
              <h3>Gift card trade-ins</h3>
              <p className="muted">
                Exchange eligible gift cards for naira through a vetted partner, credited only after the card is
                confirmed.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta on-dark">
            <div>
              <h2>Want to work with us?</h2>
              <p>
                We're talking to banks, billers and payment partners. <Link to="/contact#partners" style={{ color: '#D2DE32' }}>Get in touch</Link>.
              </p>
            </div>
            <StoreButtons soonTag={false} />
          </div>
        </div>
      </section>
    </>
  );
}
