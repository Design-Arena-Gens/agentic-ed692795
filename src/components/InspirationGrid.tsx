const ideas = [
  {
    title: "Micro-Bravery",
    description:
      "Pick a conversation you have been postponing. Draft the first sentence and send it before your courage can negotiate.",
    tone: "bold"
  },
  {
    title: "Kindness Collisions",
    description:
      "Leave a hand-written note for someone who won’t expect it. Specificity turns small gestures into lasting warmth.",
    tone: "warm"
  },
  {
    title: "Quiet Experiments",
    description:
      "Set a 15-minute timer. Choose one idea you usually dismiss, and build a tiny prototype. Document every surprise.",
    tone: "curious"
  },
  {
    title: "Gratitude Echoes",
    description:
      "Voice-record three sentences of appreciation for someone you admire, then send the audio. Spoken words carry bravery.",
    tone: "glow"
  }
];

export const InspirationGrid = () => {
  return (
    <section className="grid-section">
      <h2 className="section-title">Spark Sessions</h2>
      <p className="section-subtitle">
        Choose a prompt, set a timer, and let momentum arrive before doubt does.
      </p>

      <div className="idea-grid">
        {ideas.map((idea) => (
          <article key={idea.title} className={`idea-card idea-card--${idea.tone}`}>
            <h3>{idea.title}</h3>
            <p>{idea.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
