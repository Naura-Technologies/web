import { Link } from 'react-router-dom';

import { usePageTitle } from '../lib/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">404</span>
        <h1>
          This page don <span className="hl">japa.</span> ✈️
        </h1>
        <p className="lead">It probably found a better opportunity abroad. The link may be wrong, or the page has moved.</p>
        <Link className="btn btn-primary" to="/">
          Take me home
        </Link>
      </div>
    </section>
  );
}
