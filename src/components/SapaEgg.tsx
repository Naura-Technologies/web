import { useEffect, useState } from 'react';

import { SITE } from '../site';

const SECRET = 'sapa';

/**
 * Easter eggs for whoever stumbles on them:
 * - type "sapa" anywhere on the page (not in a form field) and Naura blocks Sapa;
 * - open the browser console and there's a note for the curious.
 */
export function SapaEgg() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    console.log(
      `%cnaura%c\nPeeping the code? Respect. 👀\nWe're building money with aura in Lagos. Say hi: ${SITE.emails.hello}`,
      'font: 800 28px Sora, sans-serif; color: #016a70;',
      'font: 14px sans-serif; color: #54665b;',
    );

    let typed = '';
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-SECRET.length);
      if (typed === SECRET) {
        typed = '';
        setVisible(true);
        clearTimeout(timer);
        timer = setTimeout(() => setVisible(false), 4500);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;
  return (
    <div className="egg-toast" role="status" aria-live="polite">
      <span className="egg-icon" aria-hidden="true">
        🚫
      </span>
      <div>
        <b>Sapa has been blocked.</b>
        <p>He can no longer see your balance. You're welcome.</p>
      </div>
      <button type="button" className="egg-close" aria-label="Close" onClick={() => setVisible(false)}>
        ×
      </button>
    </div>
  );
}
