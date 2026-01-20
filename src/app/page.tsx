import { ActionPanel } from "@/components/ActionPanel";
import { InspirationGrid } from "@/components/InspirationGrid";
import { QuoteCarousel } from "@/components/QuoteCarousel";

const sparks = [
  {
    label: "Daily Spark",
    text: "Begin with 90 seconds of wonder before emails.",
    id: "spark"
  },
  {
    label: "Energy Ritual",
    text: "Light a candle when you commit to meaningful work.",
    id: "ritual"
  },
  {
    label: "Connection Thread",
    text: "Send a gratitude voice note before midnight.",
    id: "connection"
  }
];

export default function Home() {
  return (
    <main className="page-shell">
      <div className="aurora-gradient" aria-hidden="true" />
      <div className="orb orb--left" aria-hidden="true" />
      <div className="orb orb--right" aria-hidden="true" />

      <div className="page-content">
        <header className="hero">
          <p className="hero-overline">Lumen // Daily ripples</p>
          <h1 className="hero-title">
            Make room for light,
            <span> even when the horizon feels distant.</span>
          </h1>
          <p className="hero-subtitle">
            Lumen is a living space to collect sparks, cultivate courage, and
            choose the next generous thing. Drift through the prompts, hold what
            resonates, and let your future self be proud you began.
          </p>
          <div className="hero-cta">
            <a className="primary-cta" href="#spark">
              Generate a spark
            </a>
            <a className="ghost-cta" href="#share">
              Invite a friend
            </a>
          </div>
        </header>

        <QuoteCarousel />

        <section className="spark-strip" id="spark">
          {sparks.map((spark) => (
            <article key={spark.id} className="spark-pill">
              <span className="spark-pill__label">{spark.label}</span>
              <p>{spark.text}</p>
            </article>
          ))}
        </section>

        <InspirationGrid />

        <section className="journal-section" id="journal">
          <div className="journal-copy">
            <h2>Hold space for the thought you almost lost.</h2>
            <p>
              Start with one sentence. Write what you hope to feel when the day
              ends. Capture the moment you almost dismissed. Your notebook does
              not need perfection; it needs presence.
            </p>
          </div>
          <form className="journal-form">
            <label htmlFor="journal-entry" className="journal-label">
              Whisper it onto the page
            </label>
            <textarea
              id="journal-entry"
              name="journal-entry"
              placeholder="Today I will create..."
              rows={5}
            />
            <button type="submit" className="primary-cta">
              Save this promise
            </button>
          </form>
        </section>

        <ActionPanel />

        <section className="share-section" id="share">
          <div className="share-card">
            <h2>Who sparked your last brave idea?</h2>
            <p>
              Send them a note right now. Tell them how their light helped you
              see further. Generosity travels faster than doubt.
            </p>
            <a className="ghost-cta ghost-cta--light" href="mailto:?subject=You inspired me&body=I wanted you to know how your light helped me today.">
              Compose a gratitude note
            </a>
          </div>
        </section>

        <footer className="page-footer">
          <p>
            Designed to remind you: inspiration is not rare, it&apos;s practiced.
          </p>
        </footer>
      </div>
    </main>
  );
}
