import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';

import { siApple, siGoogleplay } from 'simple-icons';

import { Icon } from './Icons';
import { SITE, bankLine } from '../site';

const NAV = [
  { to: '/services', label: 'Services' },
  { to: '/security', label: 'Security' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const YEAR = new Date().getFullYear();

function Brand({ size = 36, onClick }: { size?: number; onClick?: () => void }) {
  return (
    <Link className="brand" to="/" aria-label={`${SITE.name} home`} onClick={onClick}>
      <img src="/logo.svg" alt="" width={size} height={size} />
      <span>naura</span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <nav className="container nav" aria-label="Main">
        <Brand onClick={close} />
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}>
          {open ? <Icon.Close /> : <Icon.Menu />}
        </button>
        <ul className={`nav-links${open ? ' open' : ''}`} id="nav-links">
          {NAV.map((n) => (
            <li key={n.to}>
              <NavLink to={n.to} onClick={close}>
                {n.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link className="btn btn-primary nav-cta" to="/#download">
          Get the app
        </Link>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Brand size={32} />
            <p style={{ marginTop: 14 }}>{SITE.tagline}.</p>
          </div>
          <div>
            <h4>Product</h4>
            <ul>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/security">Security</Link></li>
              <li><Link to="/#download">Get the app</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/contact#partners">Partnerships</Link></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><Link to="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <p className="disclosure">
          {SITE.name} is a financial technology company, not a bank. Banking services will be provided by {bankLine}.{' '}
          {SITE.group ? `${SITE.name} is a product of ${SITE.group}. ` : ''}© {YEAR} {SITE.company}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/** Scrolls to the top on page change, or to #hash targets like /#download. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export function Layout() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

/**
 * "Coming soon" store buttons with the Apple and Google Play logos (from Simple Icons, CC0 icon data;
 * the logos themselves are Apple's and Google's trademarks).
 * At launch, replace these with the OFFICIAL "Download on the App Store" / "Get it on Google Play" badges
 * linking to the live listings: the stores only allow their badges for apps that are available.
 */
function BrandLogo({ path, title }: { path: string; title: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <title>{title}</title>
      <path d={path} />
    </svg>
  );
}

export function StoreButtons({ soonTag = true }: { soonTag?: boolean }) {
  return (
    <div className="stores">
      <span className="store" role="img" aria-label="App Store, coming soon">
        <BrandLogo path={siApple.path} title="Apple" />
        <span>
          <small>Coming soon on the</small>
          <strong>App Store</strong>
        </span>
        {soonTag ? <span className="soon">Soon</span> : null}
      </span>
      <span className="store" role="img" aria-label="Google Play, coming soon">
        <BrandLogo path={siGoogleplay.path} title="Google Play" />
        <span>
          <small>Coming soon on</small>
          <strong>Google Play</strong>
        </span>
        {soonTag ? <span className="soon">Soon</span> : null}
      </span>
    </div>
  );
}

export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
    </section>
  );
}
