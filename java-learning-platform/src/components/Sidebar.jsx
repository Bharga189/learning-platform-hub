import { useEffect, useState } from "react";
import { href } from "../lib/useHashRoute.js";
import { groupsOf } from "../lib/groups.js";
import Inline from "./Inline.jsx";

const COLLAPSE_KEY = "lp:sidebar:v1";

export default function Sidebar({ curriculum, quizzes, interviewPrep, store, route, open, onClose }) {
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(COLLAPSE_KEY) || "{}");
    } catch (error) {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(COLLAPSE_KEY, JSON.stringify(collapsed));
    } catch (error) {
      /* prefs are best-effort */
    }
  }, [collapsed]);

  const toggle = (tierId) =>
    setCollapsed((prev) => ({ ...prev, [tierId]: !prev[tierId] }));

  return (
    <nav id="sidebar" className={`sidebar${open ? " is-open" : ""}`} aria-label="Curriculum">
      <button
        type="button"
        className="sidebar__close icon-btn"
        onClick={onClose}
        aria-label="Close navigation"
      >
        <span aria-hidden="true">✕</span>
      </button>

      <a className="sidebar__home" href={href("")}>
        Dashboard
      </a>

      {groupsOf(curriculum).map((tier) => {
        const ids = tier.modules.map((mod) => mod.id);
        const stats = store.tierProgress(ids);
        const isCollapsed = Boolean(collapsed[tier.id]);
        return (
          <section key={tier.id} className="tier">
            <button
              type="button"
              className="tier__header"
              onClick={() => toggle(tier.id)}
              aria-expanded={!isCollapsed}
            >
              <span
                className={`tier__badge tier__badge--${tier.isTrack ? "track" : tier.id}`}
                title={tier.isTrack ? "Specialisation track" : `Tier ${tier.level}`}
              >
                {tier.isTrack ? "★" : tier.level}
              </span>
              <span className="tier__title">{tier.title}</span>
              <span className="tier__chevron" aria-hidden="true">
                {isCollapsed ? "▸" : "▾"}
              </span>
            </button>

            <div
              className="tier__progress"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={stats.percent}
              aria-label={`${tier.title} progress`}
            >
              <span style={{ width: `${stats.percent}%` }} />
            </div>

            {!isCollapsed ? (
              <ul className="tier__modules">
                {tier.modules.map((mod) => {
                  const status = store.statusOf(mod.id);
                  const active =
                    route.name === "module" &&
                    route.moduleId === mod.id &&
                    route.tierId === tier.id;
                  return (
                    <li key={mod.id}>
                      <a
                        href={href(`tier/${tier.id}/${mod.id}`)}
                        className={`mod-link${active ? " is-active" : ""}`}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                      >
                        <span className={`dot dot--${status}`} aria-hidden="true" />
                        <span className="mod-link__title">
                          <Inline text={mod.title} />
                        </span>
                        <span className="mod-link__time">{mod.estimatedMinutes}m</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </section>
        );
      })}

      <section className="tier">
        <p className="sidebar__label">Reference</p>
        <ul className="tier__modules">
          <li>
            <a
              href={href("versions")}
              className={`mod-link${route.name === "versions" ? " is-active" : ""}`}
              onClick={onClose}
            >
              <span className="dot" aria-hidden="true" />
              <span className="mod-link__title">Java 18 → 25 releases</span>
            </a>
          </li>
        </ul>
      </section>

      <section className="tier">
        <p className="sidebar__label">Practice</p>
        <ul className="tier__modules">
          {quizzes.quizzes.map((quiz) => {
            const best = store.quiz[quiz.id]?.best;
            return (
              <li key={quiz.id}>
                <a
                  href={href(`quiz/${quiz.id}`)}
                  className={`mod-link${route.name === "quiz" && route.quizId === quiz.id ? " is-active" : ""}`}
                  onClick={onClose}
                >
                  <span className="dot" aria-hidden="true" />
                  <span className="mod-link__title">
                    <Inline text={quiz.title} />
                  </span>
                  {typeof best === "number" ? (
                    <span className="mod-link__time">{best}%</span>
                  ) : null}
                </a>
              </li>
            );
          })}
          <li>
            <a
              href={href("capstone")}
              className={`mod-link${route.name === "capstone" ? " is-active" : ""}`}
              onClick={onClose}
            >
              <span className="dot" aria-hidden="true" />
              <span className="mod-link__title">Capstone Project</span>
            </a>
          </li>
          {interviewPrep.levels.map((level) => (
            <li key={level.id}>
              <a
                href={href(`interview/${level.id}`)}
                className={`mod-link${route.name === "interview" && route.levelId === level.id ? " is-active" : ""}`}
                onClick={onClose}
              >
                <span className="dot" aria-hidden="true" />
                <span className="mod-link__title">Interview — {level.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </nav>
  );
}
