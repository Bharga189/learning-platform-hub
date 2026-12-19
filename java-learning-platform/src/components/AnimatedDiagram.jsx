import { useCallback, useEffect, useRef, useState } from "react";
import Inline from "./Inline.jsx";

export default function AnimatedDiagram({ diagram, intervalMs = 2200 }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [override, setOverride] = useState(false);
  const timer = useRef(null);

  const reduced = usePrefersReducedMotion();
  const animate = !reduced || override;

  const steps = diagram?.steps ?? [];
  const total = steps.length;
  const atEnd = index >= total - 1;

  const step = useCallback(
    (direction) => {
      setPlaying(false);
      setIndex((current) => Math.min(total - 1, Math.max(0, current + direction)));
    },
    [total]
  );

  const reset = useCallback(() => {
    setPlaying(false);
    setIndex(0);
  }, []);

  const toggle = useCallback(() => {
    if (!animate || total < 2) return;
    setPlaying((current) => {
      if (!current && atEnd) setIndex(0);
      return !current;
    });
  }, [animate, total, atEnd]);

  useEffect(() => {
    if (!playing || !animate) return undefined;
    timer.current = window.setInterval(() => {
      setIndex((current) => {
        if (current >= total - 1) {
          setPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, intervalMs);
    return () => window.clearInterval(timer.current);
  }, [playing, animate, total, intervalMs]);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const onKeyDown = (event) => {
    if (event.key === " ") {
      event.preventDefault();
      toggle();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  if (!total) return null;

  const current = steps[Math.min(index, total - 1)];

  if (!animate) {
    return (
      <figure className="diagram">
        <figcaption>
          <Inline text={diagram.title} />
        </figcaption>
        <ol className="diagram__static">
          {steps.map((s) => (
            <li key={s.label}>
              <strong>
                <Inline text={s.label} />
              </strong>
              <span>
                <Inline text={s.detail} />
              </span>
            </li>
          ))}
        </ol>
        <p className="diagram__caption">
          <Inline text={diagram.caption} />
        </p>
        <button type="button" className="btn btn--ghost" onClick={() => setOverride(true)}>
          Play the animation instead
        </button>
      </figure>
    );
  }

  return (
    <figure
      className="diagram"
      tabIndex={0}
      onKeyDown={onKeyDown}
      aria-label={`${diagram.title}. Use space to play or pause, arrow keys to step.`}
    >
      <figcaption>
        <Inline text={diagram.title} />
      </figcaption>

      <div className="diagram__stage">
        {steps.map((s, i) => (
          <div
            key={s.label}
            className={`diagram__node${i === index ? " is-current" : ""}${i < index ? " is-past" : ""}`}
            aria-hidden={i !== index}
          >
            <span className="diagram__node-index">{i + 1}</span>
            <span className="diagram__node-label">
              <Inline text={s.label} />
            </span>
          </div>
        ))}
        <span
          className="diagram__cursor"
          style={{ left: `${total > 1 ? (index / (total - 1)) * 100 : 0}%` }}
          aria-hidden="true"
        />
      </div>

      <div className="diagram__detail" aria-live="polite">
        <strong>
          <Inline text={current.label} />
        </strong>
        <p>
          <Inline text={current.detail} />
        </p>
      </div>

      <div className="diagram__controls">
        <button type="button" className="btn" onClick={toggle} aria-pressed={playing}>
          {playing ? "Pause" : "Play"}
        </button>
        <button type="button" className="btn btn--ghost" onClick={() => step(-1)} disabled={index === 0}>
          Step back
        </button>
        <button type="button" className="btn btn--ghost" onClick={() => step(1)} disabled={atEnd}>
          Step
        </button>
        <button type="button" className="btn btn--ghost" onClick={reset} disabled={index === 0 && !playing}>
          Reset
        </button>
        <span className="diagram__count">
          {index + 1} / {total}
        </span>
      </div>

      <p className="diagram__caption">
        <Inline text={diagram.caption} />
      </p>
    </figure>
  );
}

function usePrefersReducedMotion() {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia(query).matches
      : false
  );

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mql = window.matchMedia(query);
    const onChange = (event) => setReduced(event.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
