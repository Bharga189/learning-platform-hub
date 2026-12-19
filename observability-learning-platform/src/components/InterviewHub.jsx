import { useState } from "react";
import { href } from "../lib/useHashRoute.js";
import Inline from "./Inline.jsx";

export default function InterviewHub({ data, levelId }) {
  const level = data.levels.find((entry) => entry.id === levelId) ?? data.levels[0];
  const [open, setOpen] = useState({});
  const [hideAll, setHideAll] = useState(false);

  const toggle = (key) => setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <article className="interview">
      <header className="module__header">
        <p className="eyebrow">Interview preparation</p>
        <h1>{data.meta.topic} interviews — {level.title}</h1>
        <p className="muted">{level.summary}</p>
        <div className="tabs" role="tablist" aria-label="Experience level">
          {data.levels.map((entry) => (
            <a
              key={entry.id}
              role="tab"
              aria-selected={entry.id === level.id}
              className={`tab${entry.id === level.id ? " is-active" : ""}`}
              href={href(`interview/${entry.id}`)}
            >
              {entry.title}
            </a>
          ))}
        </div>
      </header>

      <section>
        <div className="section-head">
          <h2>Question bank</h2>
          <button type="button" className="btn btn--ghost" onClick={() => setHideAll((v) => !v)}>
            {hideAll ? "Show all answers" : "Hide all answers"}
          </button>
        </div>
        <ul className="qa">
          {level.qa.map((entry, i) => {
            const isOpen = !hideAll && open[`qa-${i}`];
            return (
              <li key={entry.q}>
                <button type="button" className="qa__q" onClick={() => toggle(`qa-${i}`)} aria-expanded={isOpen}>
                  <span>
                    <Inline text={entry.q} />
                  </span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen ? (
                  <p className="qa__a">
                    <Inline text={entry.a} />
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h2>Live coding challenges</h2>
        {level.challenges.map((challenge) => (
          <div key={challenge.title} className="card">
            <h3>
              <Inline text={challenge.title} />
            </h3>
            <p>
              <Inline text={challenge.statement} />
            </p>

            <details>
              <summary>Hints</summary>
              <ul>
                {challenge.hints.map((hint) => (
                  <li key={hint}>
                    <Inline text={hint} />
                  </li>
                ))}
              </ul>
            </details>

            <details>
              <summary>Optimal solution</summary>
              <pre className="inline-code">
                <code>{challenge.solution}</code>
              </pre>
              <p className="muted">
                <Inline text={challenge.complexity} />
              </p>
            </details>
          </div>
        ))}
      </section>

      <section>
        <h2>System design prompts</h2>
        {level.systemDesign.map((prompt) => (
          <div key={prompt.prompt} className="card">
            <h3>
              <Inline text={prompt.prompt} />
            </h3>
            <ul>
              {prompt.talkingPoints.map((point) => (
                <li key={point}>
                  <Inline text={point} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="grid grid--2">
        <div className="card card--bad">
          <h3>Red flags</h3>
          <ul>
            {level.redFlags.map((flag) => (
              <li key={flag}>
                <Inline text={flag} />
              </li>
            ))}
          </ul>
        </div>
        <div className="card card--good">
          <h3>Pro tips</h3>
          <ul>
            {level.proTips.map((tip) => (
              <li key={tip}>
                <Inline text={tip} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
