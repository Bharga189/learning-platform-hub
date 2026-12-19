import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Client-side progress + quiz + prefs store backed by localStorage.
 *
 * - Never throws when storage is blocked (private mode, disabled cookies).
 * - Mirrors across tabs via the `storage` event.
 * - Export/import covers all three stores in one versioned envelope.
 */

export const STORAGE_KEYS = {
  progress: "lp:progress:v1",
  quiz: "lp:quiz:v1",
  prefs: "lp:prefs:v1",
};

const memoryFallback = new Map();

export const storageAvailable = (() => {
  try {
    const probe = "__lp_probe__";
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
})();

function readJSON(key, fallback) {
  try {
    const raw = storageAvailable
      ? window.localStorage.getItem(key)
      : memoryFallback.get(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  const raw = JSON.stringify(value);
  try {
    if (storageAvailable) window.localStorage.setItem(key, raw);
    else memoryFallback.set(key, raw);
  } catch {
    memoryFallback.set(key, raw);
  }
}

const EMPTY_QUIZ = {};
const EMPTY_PREFS = { theme: "dark", reducedMotion: false };

export function useProgress() {
  const [progress, setProgress] = useState(() =>
    readJSON(STORAGE_KEYS.progress, {})
  );
  const [quiz, setQuiz] = useState(() => readJSON(STORAGE_KEYS.quiz, EMPTY_QUIZ));
  const [prefs, setPrefs] = useState(() =>
    readJSON(STORAGE_KEYS.prefs, EMPTY_PREFS)
  );

  // Keep refs so effects do not re-subscribe on every change.
  const latest = useRef({ progress, quiz, prefs });
  latest.current = { progress, quiz, prefs };

  // Cross-tab sync.
  useEffect(() => {
    const onStorage = (event) => {
      if (!event.key) {
        setProgress(readJSON(STORAGE_KEYS.progress, {}));
        setQuiz(readJSON(STORAGE_KEYS.quiz, EMPTY_QUIZ));
        setPrefs(readJSON(STORAGE_KEYS.prefs, EMPTY_PREFS));
        return;
      }
      if (event.key === STORAGE_KEYS.progress)
        setProgress(readJSON(STORAGE_KEYS.progress, {}));
      if (event.key === STORAGE_KEYS.quiz)
        setQuiz(readJSON(STORAGE_KEYS.quiz, EMPTY_QUIZ));
      if (event.key === STORAGE_KEYS.prefs)
        setPrefs(readJSON(STORAGE_KEYS.prefs, EMPTY_PREFS));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setStatus = useCallback((moduleId, status) => {
    setProgress((prev) => {
      const next = {
        ...prev,
        [moduleId]: { status, updatedAt: new Date().toISOString() },
      };
      writeJSON(STORAGE_KEYS.progress, next);
      return next;
    });
  }, []);

  const setPref = useCallback((patch) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      writeJSON(STORAGE_KEYS.prefs, next);
      return next;
    });
  }, []);

  const recordQuiz = useCallback((quizId, { score, total, missed = [] }) => {
    setQuiz((prev) => {
      const entry = prev[quizId] ?? { best: 0, attempts: [] };
      const attempt = {
        at: new Date().toISOString(),
        score,
        total,
        missed,
      };
      const next = {
        ...prev,
        [quizId]: {
          best: Math.max(entry.best, score),
          attempts: [...entry.attempts, attempt].slice(-25),
        },
      };
      writeJSON(STORAGE_KEYS.quiz, next);
      return next;
    });
  }, []);

  const exportState = useCallback(() => {
    const { progress: p, quiz: q, prefs: pr } = latest.current;
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      progress: p,
      quiz: q,
      prefs: pr,
    };
  }, []);

  const importState = useCallback((payload) => {
    if (!payload || payload.version !== 1) {
      throw new Error("Unsupported progress file (expected version 1).");
    }
    if (payload.progress) {
      setProgress((prev) => {
        const next = mergeByUpdatedAt(prev, payload.progress);
        writeJSON(STORAGE_KEYS.progress, next);
        return next;
      });
    }
    if (payload.quiz) {
      setQuiz((prev) => {
        const next = { ...prev, ...payload.quiz };
        writeJSON(STORAGE_KEYS.quiz, next);
        return next;
      });
    }
    if (payload.prefs) {
      setPrefs((prev) => {
        const next = { ...prev, ...payload.prefs };
        writeJSON(STORAGE_KEYS.prefs, next);
        return next;
      });
    }
  }, []);

  const resetAll = useCallback(() => {
    for (const key of Object.values(STORAGE_KEYS)) {
      try {
        if (storageAvailable) window.localStorage.removeItem(key);
        else memoryFallback.delete(key);
      } catch {
        /* ignore */
      }
    }
    setProgress({});
    setQuiz(EMPTY_QUIZ);
    setPrefs(EMPTY_PREFS);
  }, []);

  const statusOf = useCallback(
    (moduleId) => progress[moduleId]?.status ?? "todo",
    [progress]
  );

  const tierProgress = useCallback(
    (moduleIds) => {
      const total = moduleIds.length || 1;
      const done = moduleIds.filter(
        (id) => progress[id]?.status === "done"
      ).length;
      return { done, total, percent: Math.round((done / total) * 100) };
    },
    [progress]
  );

  return {
    progress,
    quiz,
    prefs,
    statusOf,
    setStatus,
    setPref,
    recordQuiz,
    tierProgress,
    exportState,
    importState,
    resetAll,
    storageAvailable,
  };
}

function mergeByUpdatedAt(local, incoming) {
  const next = { ...local };
  for (const [id, entry] of Object.entries(incoming)) {
    const existing = next[id];
    const incomingAt = Date.parse(entry?.updatedAt ?? 0) || 0;
    const existingAt = Date.parse(existing?.updatedAt ?? 0) || 0;
    if (!existing || incomingAt >= existingAt) next[id] = entry;
  }
  return next;
}
