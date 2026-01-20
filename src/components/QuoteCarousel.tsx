'use client';

import { useEffect, useMemo, useState } from "react";

type Quote = {
  text: string;
  author: string;
  context: string;
};

const QUOTES: Quote[] = [
  {
    text: "Courage is found in the gentle decision to step forward when the path is still wreathed in shadow.",
    author: "Amelia Voss",
    context: "Dawn Breaker"
  },
  {
    text: "Greatness is built from quiet, consistent sparks; feed them and they become beacons.",
    author: "Saja El-Masri",
    context: "Notebook #17"
  },
  {
    text: "Before dawn, the sky consults the stars. Before action, consult the wild idea that keeps returning to you.",
    author: "Tobi Nakamura",
    context: "Field Notes"
  },
  {
    text: "Create the thing you ache to find. Chances are, someone else is aching for it too.",
    author: "Ren Campos",
    context: "Maker's Almanac"
  },
  {
    text: "You are a conversation between who you have been and who you are becoming. Speak kindly to both.",
    author: "Isla Hargrove",
    context: "Letters to Tomorrow"
  }
];

const ROTATION_MS = 8500;

export const QuoteCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const quotes = useMemo(() => QUOTES, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % quotes.length);
        setIsAnimating(false);
      }, 320);
    }, ROTATION_MS);

    return () => clearInterval(timer);
  }, [quotes.length]);

  const activeQuote = quotes[activeIndex];

  return (
    <section className="quote-section">
      <div className={`quote-card ${isAnimating ? "quote-card--fade" : ""}`}>
        <div className="quote-context">{activeQuote.context}</div>
        <p className="quote-text">“{activeQuote.text}”</p>
        <div className="quote-author">— {activeQuote.author}</div>
      </div>

      <div className="quote-dots" role="tablist" aria-label="Inspirational quotes">
        {quotes.map((quote, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={quote.author}
              className={`quote-dot ${isActive ? "quote-dot--active" : ""}`}
              type="button"
              aria-pressed={isActive}
              aria-label={`Show quote ${index + 1} by ${quote.author}`}
              onClick={() => {
                setIsAnimating(true);
                setTimeout(() => {
                  setActiveIndex(index);
                  setIsAnimating(false);
                }, 320);
              }}
            />
          );
        })}
      </div>
    </section>
  );
};
