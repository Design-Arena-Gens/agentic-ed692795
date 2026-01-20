export const ActionPanel = () => (
  <section className="action-panel">
    <div className="action-panel__content">
      <h2>Leave a mark today</h2>
      <p>
        Capture one luminous moment, however small. A whispered idea. A sentence
        that resonates. A kindness you will deliver. Write it down before the
        world distracts you.
      </p>
      <div className="action-panel__cta">
        <a className="primary-cta" href="#journal">
          Start a micro-journal
        </a>
        <a className="ghost-cta" href="#share">
          Share a spark
        </a>
      </div>
    </div>
    <div className="action-panel__glow" aria-hidden="true" />
  </section>
);
