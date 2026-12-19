import { useMemo, useState } from "react";
import { href } from "../lib/useHashRoute.js";
import { groupsOf } from "../lib/groups.js";
import Inline from "./Inline.jsx";

function shuffle(count) {
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export default function QuizEngine({ quiz, store, curriculum }) {
  const [order] = useState(() => quiz.questions.map((q) => shuffle(q.options.length)));
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const question = quiz.questions[index];
  const correctSlot = useMemo(
    () => order[index].indexOf(question.answerIndex),
    [order, index, question]
  );

  const score = answers.filter((a) => a.correct).length;
  const best = store.quiz[quiz.id]?.best;

  const submit = () => {
    if (selected === null) return;
    setSubmitted(true);
    setAnswers((prev) => [
      ...prev,
      { id: question.id, correct: selected === correctSlot, tag: question.tags?.[0] ?? "general" },
    ]);
  };

  const next = () => {
    if (index === quiz.questions.length - 1) {
      const finalAnswers = answers;
      const finalScore = finalAnswers.filter((a) => a.correct).length;
      store.recordQuiz(quiz.id, {
        score: Math.round((finalScore / quiz.questions.length) * 100),
        total: quiz.questions.length,
        missed: finalAnswers.filter((a) => !a.correct).map((a) => a.tag),
      });
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setSubmitted(false);
  };

  if (finished) {
    const missed = answers.filter((a) => !a.correct);
    const moduleIds = quiz.moduleIds;
    const tier = groupsOf(curriculum).find((t) => t.id === quiz.tier);
    return (
      <section className="panel">
        <p className="eyebrow">{quiz.title}</p>
        <h1>
          {score} / {quiz.questions.length} correct
        </h1>
        <p className="muted">
          {score === quiz.questions.length
            ? "Clean sweep. Move to the next tier."
            : `Review ${missed.length} concept${missed.length === 1 ? "" : "s"} before moving on.`}
        </p>

        {missed.length ? (
          <div className="card card--bad">
            <h3>Concepts to revisit</h3>
            <ul>
              {[...new Set(missed.map((m) => m.tag))].map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <p>
              {moduleIds.map((id) => {
                const mod = tier?.modules.find((m) => m.id === id);
                return mod ? (
                  <a key={id} className="btn btn--ghost" href={href(`tier/${tier.id}/${id}`)}>
                    Open {mod.title}
                  </a>
                ) : null;
              })}
            </p>
          </div>
        ) : null}

        <div className="row">
          <a className="btn" href={href("")}>
            Back to dashboard
          </a>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              setAnswers([]);
              setIndex(0);
              setSelected(null);
              setSubmitted(false);
              setFinished(false);
            }}
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="panel">
      <p className="eyebrow">
        {quiz.title} · Question {index + 1} of {quiz.questions.length}
        {typeof best === "number" ? ` · best ${best}%` : ""}
      </p>
      <h1 className="quiz__prompt">
        <Inline text={question.prompt} />
      </h1>

      <ul className="quiz__options">
        {order[index].map((optionIndex, slot) => {
          const isChosen = selected === slot;
          const isCorrect = slot === correctSlot;
          let modifier = "";
          if (submitted && isCorrect) modifier = " is-correct";
          else if (submitted && isChosen && !isCorrect) modifier = " is-wrong";
          else if (isChosen) modifier = " is-chosen";

          return (
            <li key={optionIndex}>
              <button
                type="button"
                className={`quiz__option${modifier}`}
                onClick={() => !submitted && setSelected(slot)}
                disabled={submitted}
                aria-pressed={isChosen}
              >
                <span className="quiz__letter">{"ABCD"[slot]}</span>
                <span>
                  <Inline text={question.options[optionIndex]} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {submitted ? (
        <div className={`callout callout--${selected === correctSlot ? "info" : "warning"}`}>
          <strong>{selected === correctSlot ? "Correct. " : "Not quite. "}</strong>
          <Inline text={question.explanation} />
        </div>
      ) : null}

      <div className="row">
        {submitted ? (
          <button type="button" className="btn" onClick={next}>
            {index === quiz.questions.length - 1 ? "See results" : "Next question"}
          </button>
        ) : (
          <button type="button" className="btn" onClick={submit} disabled={selected === null}>
            Submit answer
          </button>
        )}
      </div>
    </section>
  );
}
