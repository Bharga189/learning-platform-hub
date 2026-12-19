import { useRef, useState } from "react";
import { href } from "../lib/useHashRoute.js";
import { groupsOf } from "../lib/groups.js";

export default function ProgressDashboard({ curriculum, quizzes, store, mastery, doneCount, total }) {
  const fileInput = useRef(null);
  const [notice, setNotice] = useState("");

  const weakTags = Object.values(store.quiz)
    .flatMap((entry) => entry.attempts ?? [])
    .flatMap((attempt) => attempt.missed ?? [])
    .reduce((acc, tag) => {
      acc[tag] = (acc[tag] ?? 0) + 1;
      return acc;
    }, {});

  const weak = Object.entries(weakTags)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const resume = groupsOf(curriculum)
    .flatMap((tier) => tier.modules.map((mod) => ({ tier, mod })))
    .find((entry) => store.statusOf(entry.mod.id) !== "done");

  const download = () => {
    const payload = JSON.stringify(store.exportState(), null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${curriculum.meta.slug}-learning-progress-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setNotice("Progress exported.");
  };

  const upload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      store.importState(JSON.parse(text));
      setNotice("Progress imported and merged.");
    } catch (error) {
      setNotice(`Import failed: ${error.message}`);
    } finally {
      event.target.value = "";
    }
  };

  return (
    <div className="dashboard">
      <section className="hero">
        <p className="eyebrow">Three tiers of {curriculum.meta.topic}</p>
        <h1>{curriculum.meta.topic}, from the first principle to the judgment call</h1>
        <p className="muted">
          {total} modules across {groupsOf(curriculum).map((tier) => tier.title).join(", ")} — plus a
          capstone, {quizzes.quizzes.length} tier quizzes, and a three-level interview bank.
        </p>
        <div className="hero__stats">
          <div>
            <strong>{mastery}%</strong>
            <span>Mastery</span>
          </div>
          <div>
            <strong>
              {doneCount}/{total}
            </strong>
            <span>Modules done</span>
          </div>
          <div>
            <strong>{Object.keys(store.quiz).length}</strong>
            <span>Quizzes attempted</span>
          </div>
        </div>
        {resume ? (
          <a className="btn" href={href(`tier/${resume.tier.id}/${resume.mod.id}`)}>
            {doneCount === 0 ? "Start with" : "Resume"}: {resume.mod.title}
          </a>
        ) : (
          <p className="card card--good">Every module is complete. Take the capstone to consolidate.</p>
        )}
      </section>

      <section>
        <h2>Progress by tier</h2>
        <div className="grid grid--3">
          {groupsOf(curriculum).map((tier) => {
            const stats = store.tierProgress(tier.modules.map((mod) => mod.id));
            return (
              <div key={tier.id} className="card">
                <p className="eyebrow">
                  {tier.isTrack ? "Track · " : ""}
                  {tier.title}
                </p>
                <h3>
                  {stats.done}/{stats.total} modules
                </h3>
                <div
                  className="bar"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={stats.percent}
                  aria-label={`${tier.title} progress`}
                >
                  <span style={{ width: `${stats.percent}%` }} />
                </div>
                <p className="muted">{tier.summary}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid grid--2">
        <div className="card">
          <h2>Quiz scores</h2>
          <ul className="plain">
            {quizzes.quizzes.map((quiz) => {
              const entry = store.quiz[quiz.id];
              return (
                <li key={quiz.id}>
                  <a href={href(`quiz/${quiz.id}`)}>{quiz.title}</a>
                  <span>{entry ? `best ${entry.best}%` : "not attempted"}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="card">
          <h2>Weak areas</h2>
          {weak.length ? (
            <ul className="plain">
              {weak.map(([tag, count]) => (
                <li key={tag}>
                  <span>{tag}</span>
                  <span>
                    {count} miss{count === 1 ? "" : "es"}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">No quiz data yet — take a tier quiz to surface weak areas.</p>
          )}
        </div>
      </section>

      <section className="card">
        <h2>Your data</h2>
        <p className="muted">
          Everything is stored in this browser only. Export to move between machines.
        </p>
        <div className="row">
          <button type="button" className="btn" onClick={download}>
            Export progress
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => fileInput.current?.click()}>
            Import progress
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            onChange={upload}
            className="sr-only"
            aria-label="Import progress file"
          />
          <button
            type="button"
            className="btn btn--danger"
            onClick={() => {
              if (window.confirm("Reset all progress, quiz scores, and preferences?")) {
                store.resetAll();
                setNotice("Progress reset.");
              }
            }}
          >
            Reset
          </button>
        </div>
        {notice ? (
          <p className="notice" role="status">
            {notice}
          </p>
        ) : null}
      </section>

      <section className="grid grid--3">
        <a className="card card--link" href={href("capstone")}>
          <h3>Capstone</h3>
          <p className="muted">Build a pricing and approval engine from small patterns.</p>
        </a>
        <a className="card card--link" href={href("interview/senior")}>
          <h3>Interview prep</h3>
          <p className="muted">Junior, mid, and senior question banks with challenges.</p>
        </a>
        <a className="card card--link" href={href("quiz/q-basic")}>
          <h3>Tier quizzes</h3>
          <p className="muted">24 questions with explanations for every answer.</p>
        </a>
      </section>
    </div>
  );
}
