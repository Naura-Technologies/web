import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';

import { siApple, siGoogleplay } from 'simple-icons';

import { SapaEgg } from './SapaEgg';
import { useMotion, useScrolled } from '../lib/useMotion';
import { SITE, bankLine } from '../site';

const NAV = [
  { to: '/', label: 'Home', end: true },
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
  const navRef = useRef<HTMLElement>(null);

  // Close the mobile menu on Escape or a tap outside it (links close it themselves).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open]);

  return (
    <header className={`site-header${open ? ' menu-open' : ''}`}>
      <nav className="container nav" aria-label="Main" ref={navRef}>
        <Brand onClick={close} />
        <button
          className={`nav-toggle${open ? ' is-open' : ''}`}
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}>
          <span className="burger" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
        <ul className={`nav-links${open ? ' open' : ''}`} id="nav-links">
          {NAV.map((n, i) => (
            <li key={n.to} style={{ '--i': i } as CSSProperties}>
              <NavLink to={n.to} end={n.end} onClick={close}>
                {n.label}
              </NavLink>
            </li>
          ))}
          <li className="nav-links-cta" style={{ '--i': NAV.length } as CSSProperties}>
            <Link className="btn btn-primary" to="/#download" onClick={close}>
              Get the app
            </Link>
          </li>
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
  const { pathname } = useLocation();
  useMotion(pathname);
  useScrolled();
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
      <SapaEgg />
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
    <section className="page-hero page-hero2">
      <div className="hero2-glow" aria-hidden="true" />
      <div className="container">
        <span className="hero-badge reveal">
          <i /> {eyebrow}
        </span>
        <h1 className="reveal reveal-2">{title}</h1>
        {lead ? <p className="lead reveal reveal-3">{lead}</p> : null}
      </div>
    </section>
  );
}
