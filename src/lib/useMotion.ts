import { useEffect, useLayoutEffect } from 'react';

/** Content that fades up as it scrolls into view. The hero has its own entrance, so it's skipped. */
const REVEAL = [
  'main section:not(.hero) .eyebrow',
  'main section:not(.hero) h2',
  'main section:not(.hero) .lead',
  'main .card',
  'main .cta',
  'main details',
  'main .checks li',
  'main .split > img',
  'main .vibe-stage',
  'main .vibe-tones',
  'main .vibe-events',
  'main .stat',
  'main .tile',
  'main .how-step',
  'main .secure-list li',
  'main .secure-photo',
  'main .trust-strip li',
  'main .closer-card',
  'main .download-visual',
  'main .download-copy',
].join(', ');

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Site-wide motion, applied once per page:
 * - scroll reveal: elements fade up as they enter the viewport; siblings in a grid follow each
 *   other with a short stagger.
 * Runs before paint (layout effect), so content on screen never flashes hidden.
 * Content is only hidden once this has run (`html.motion`), so nothing is lost without JavaScript,
 * and everything is skipped for people who ask for reduced motion.
 */
export function useMotion(pageKey: string) {
  useLayoutEffect(() => {
    if (reducedMotion() || !('IntersectionObserver' in window)) return;
    const root = document.documentElement;
    root.classList.add('motion');

    const items = Array.from(document.querySelectorAll<HTMLElement>(REVEAL));
    for (const el of items) {
      if (el.dataset.reveal) continue;
      el.dataset.reveal = '';
      // Stagger siblings of the same kind (cards in a grid, FAQ rows, checklist items).
      const siblings = el.parentElement
        ? Array.from(el.parentElement.children).filter((c) => c.tagName === el.tagName && c.className === el.className)
        : [];
      const i = Math.max(0, siblings.indexOf(el));
      el.style.setProperty('--reveal-delay', `${Math.min(i, 6) * 80}ms`);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = 'in';
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    for (const el of items) if (el.dataset.reveal !== 'in') observer.observe(el);

    return () => observer.disconnect();
  }, [pageKey]);
}

/** True once the page has scrolled past the top, for the header's "scrolled" look. */
export function useScrolled(threshold = 8) {
  useEffect(() => {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const update = () => header.classList.toggle('scrolled', window.scrollY > threshold);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [threshold]);
}
