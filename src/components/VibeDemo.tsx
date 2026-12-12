import { useState } from 'react';

import { EVENTS, TONES, type Tone } from '../content/vibes';

/**
 * "Pick your vibe": the same money moment, said three ways. The teaser of Naura's personality.
 */
export function VibeDemo() {
  const [tone, setTone] = useState<Tone>('wahala');
  const [eventId, setEventId] = useState(EVENTS[0].id);
  const [index, setIndex] = useState(0);
  // Bumped on every change so the notification replays its pop-in.
  const [pop, setPop] = useState(0);

  const event = EVENTS.find((e) => e.id === eventId) ?? EVENTS[0];
  const pool = event.lines[tone];
  const line = pool[index % pool.length];

  const show = (next: { tone?: Tone; eventId?: string; index?: number }) => {
    if (next.tone !== undefined) setTone(next.tone);
    if (next.eventId !== undefined) setEventId(next.eventId);
    setIndex(next.index ?? 0);
    setPop((p) => p + 1);
  };

  return (
    <section className="vibes" aria-labelledby="vibes-title">
      <div className="container split">
        <div>
          <span className="eyebrow">Pick your vibe</span>
          <h2 id="vibes-title">Same alert. Three moods.</h2>
          <p className="lead">
            Naura can say it plain, or with a little Lagos in it. You choose, and you can switch any time.
          </p>

          <div className="vibe-tones" role="radiogroup" aria-label="Tone">
            {TONES.map((t) => (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={tone === t.id}
                className={`vibe-tone${tone === t.id ? ' on' : ''}`}
                onClick={() => show({ tone: t.id, eventId })}>
                {t.label}
              </button>
            ))}
          </div>

          <div className="vibe-events" aria-label="Moment">
            {EVENTS.map((e) => (
              <button
                key={e.id}
                type="button"
                aria-pressed={eventId === e.id}
                className={`vibe-event${eventId === e.id ? ' on' : ''}`}
                onClick={() => show({ eventId: e.id })}>
                {e.label}
              </button>
            ))}
          </div>

          <p className="vibe-note muted">
            It teases the spending, never the person. Failed payments, fees and scam warnings are always said plainly.
          </p>
        </div>

        <div className="vibe-stage">
          <div className="vibe-phone" aria-hidden="true">
            <div className="vibe-notch" />
            <div className="vibe-time">9:41</div>
            <div className="vibe-date">Friday, 25 July</div>
          </div>
          <div className="vibe-notif" key={pop} role="status" aria-live="polite">
            <img src="/logo.svg" alt="" width={36} height={36} />
            <div>
              <div className="vibe-notif-head">
                <b>Naura</b>
                <small>now</small>
              </div>
              <div className="vibe-notif-title">{line.title}</div>
              <p>{line.body}</p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-lime vibe-again"
            onClick={() => show({ index: index + 1 })}
            disabled={pool.length < 2}>
            {pool.length < 2 ? 'Plain has one way to say it' : 'Show another'}
          </button>
        </div>
      </div>
    </section>
  );
}
