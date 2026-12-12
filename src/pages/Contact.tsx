import type { ReactNode } from 'react';

import { Icon } from '../components/Icons';
import { PageHero } from '../components/Layout';
import { usePageTitle } from '../lib/usePageTitle';
import { SITE } from '../site';

function Channel({
  id,
  icon,
  title,
  body,
  email,
  featured = false,
}: {
  id?: string;
  icon: ReactNode;
  title: string;
  body: string;
  email: string;
  featured?: boolean;
}) {
  return (
    <li id={id}>
      <div className={`card${featured ? ' card-dark' : ''}`}>
        <div className="icon">{icon}</div>
        <div>
          <h3>{title}</h3>
          <p className="muted">{body}</p>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
      </div>
    </li>
  );
}

export default function Contact() {
  usePageTitle('Contact');
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk."
        lead="Whether you're a partner, the press or a future customer, we'd love to hear from you."
      />
      <section className="band-white" style={{ paddingTop: 56 }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <ul className="contact-list">
            <Channel
              id="partners"
              featured
              icon={<Icon.Handshake />}
              title="Partnerships and sales"
              body="Banks, billers, payment providers and other partners: tell us about your product and we'll get back to you within two working days."
              email={SITE.emails.partners}
            />
            <Channel
              icon={<Icon.Mail />}
              title="General enquiries"
              body="Questions about Naura or our launch."
              email={SITE.emails.hello}
            />
            <Channel
              icon={<Icon.Help />}
              title="Customer support"
              body="Once we launch, the fastest way to reach us will be through Help in the app."
              email={SITE.emails.support}
            />
            <Channel
              icon={<Icon.Megaphone />}
              title="Press"
              body="Media and interview requests."
              email={SITE.emails.press}
            />
          </ul>
          <p className="muted" style={{ marginTop: 32 }}>
            {SITE.name} · {SITE.city}
          </p>
        </div>
      </section>
    </>
  );
}
