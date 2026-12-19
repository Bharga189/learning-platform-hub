import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/**
 * Step-through animation engine for concept diagrams.
 *
 * Contract:
 *   title        string
 *   caption      string
 *   steps        [{ label, detail }]  3-6 state transitions
 *   staticFrame  ReactNode            shown under prefers-reduced-motion
 *   render       ({ step, index, total }) => ReactNode   topic-specific visual
 *   intervalMs   number               default 1800
 *
 * Controls: Play, Pause, Step, Reset. Space toggles play, arrows step.
 * Reduced motion: static frame by default, with an explicit opt-in.
 */
export default function AnimatedDiagram({
  title,
  caption,
  steps = [],
  staticFrame = null,
  render,
  intervalMs = 1800,
}) {
  const prefersReduced = usePrefersReducedMotion();
  const [override, setOverride] = useState(false);
  const animate = !prefersReduced || override;

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef(null);

  const total = steps.length;
  const atEnd = index >= total - 1;

  const step = useCallback(
    (dir) => {
      setPlaying(false);
      setIndex((i) => Math.min(total - 1, Math.max(0, i + dir)));
    },
    [total]
  );

  const reset = useCallback(() => {
    setPlaying(false);
    setIndex(0);
  }, []);

  const toggle = useCallback(() => {
    if (!animate || total < 2) return;
    setPlaying((p) => {
      if (!p && atEnd) setIndex(0);
      return !p;
    });
  }, [animate, total, atEnd]);

  useEffect(() => {
    if (!playing || !animate) return;
    timer.current = window.setInterval(() => {
      setIndex((i) => {
        if (i >= total - 1) {
          setPlaying(false);
          return i;
        }
        return i + 1;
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

  const current = steps[Math.min(index, total - 1)];

  if (!animate) {
    return (
      <figure className="lp-diagram" role="group" aria-label={title}>
        <figcaption>{title}</figcaption>
        <div className="lp-diagram__static">{staticFrame}</div>
        {caption ? <p className="lp-diagram__caption">{caption}</p> : null}
        <button
          type="button"
          className="lp-diagram__optin"
          onClick={() => setOverride(true)}
        >
          Play animation anyway
        </button>
      </figure>
    );
  }

  return (
    <figure
      className="lp-diagram"
      role="group"
      aria-label={title}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <figcaption>{title}</figcaption>

      <div className="lp-diagram__canvas" aria-live="polite">
        {render ? render({ step: current, index, total }) : (
          <DefaultVisual current={current} index={index} total={total} />
        )}
      </div>

      {current ? (
        <div className="lp-diagram__detail">
          <strong>{current.label}</strong>
          <p>{current.detail}</p>
        </div>
      ) : null}

      <div className="lp-diagram__controls">
        <button type="button" onClick={toggle} aria-pressed={playing}>
          {playing ? "Pause" : "Play"}
        </button>
        <button type="button" onClick={() => step(-1)} disabled={index === 0}>
          Step
        </button>
        <button type="button" onClick={() => step(1)} disabled={atEnd}>
          Step →
        </button>
        <button type="button" onClick={reset} disabled={index === 0 && !playing}>
          Reset
        </button>
        <span className="lp-diagram__status" aria-hidden="true">
          {Math.min(index + 1, total)} / {total}
        </span>
      </div>

      <div className="lp-diagram__track" aria-hidden="true">
        {steps.map((s, i) => (
          <button
            key={s.label + i}
            type="button"
            className={i === index ? "is-active" : ""}
            onClick={() => {
              setPlaying(false);
              setIndex(i);
            }}
            title={s.label}
          />
        ))}
      </div>

      {caption ? <p className="lp-diagram__caption">{caption}</p> : null}
    </figure>
  );
}

function DefaultVisual({ current, index, total }) {
  return (
    <div className="lp-diagram__pipeline">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={[
            "lp-diagram__node",
            i === index ? "is-current" : "",
            i < index ? "is-past" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <span className="lp-diagram__node-dot" />
          <span className="lp-diagram__node-label">
            {i === index ? current?.label : ""}
          </span>
        </div>
      ))}
    </div>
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
    if (!window.matchMedia) return;
    const mq = window.matchMedia(query);
    const onChange = (event) => setReduced(event.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  return reduced;
}

/**
 * Companion styles — copy into styles/globals.css.
 *
 * .lp-diagram { border: 1px solid var(--border); border-radius: 12px; padding: 16px; }
 * .lp-diagram__canvas { min-height: 180px; display: grid; place-items: center; }
 * .lp-diagram__pipeline { display: flex; gap: 8px; align-items: center; width: 100%; }
 * .lp-diagram__node { flex: 1; display: grid; place-items: center; gap: 6px;
 *   opacity: .35; transition: opacity .35s ease, transform .35s ease; transform: scale(.94); }
 * .lp-diagram__node.is-past { opacity: .6; }
 * .lp-diagram__node.is-current { opacity: 1; transform: scale(1); }
 * .lp-diagram__node-dot { width: 14px; height: 14px; border-radius: 50%;
 *   background: var(--fg); transition: background .35s ease; }
 * .lp-diagram__node.is-current .lp-diagram__node-dot { background: var(--accent); }
 * .lp-diagram__controls { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
 * @media (prefers-reduced-motion: reduce) { .lp-diagram__node { transition: none; } }
 */
