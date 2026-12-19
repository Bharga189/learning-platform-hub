import { useEffect, useMemo, useState } from "react";
import curriculum from "./data/curriculum.json";
import quizzes from "./data/quizzes.json";
import interviewPrep from "./data/interviewPrep.json";
import e2eProject from "./data/e2eProject.json";
import versions from "./data/versions.json";
import Sidebar from "./components/Sidebar.jsx";
import ModuleViewer from "./components/ModuleViewer.jsx";
import QuizEngine from "./components/QuizEngine.jsx";
import InterviewHub from "./components/InterviewHub.jsx";
import ProgressDashboard from "./components/ProgressDashboard.jsx";
import Capstone from "./components/Capstone.jsx";
import VersionGuide from "./components/VersionGuide.jsx";
import SearchResults from "./components/SearchResults.jsx";
import { useHashRoute, href } from "./lib/useHashRoute.js";
import { useProgress, storageAvailable } from "./lib/store.js";
import { buildSearchIndex } from "./lib/search.js";
import { allModules } from "./lib/groups.js";

export default function App() {
  const route = useHashRoute();
  const store = useProgress();
  const [menuOpen, setMenuOpen] = useState(false);

  const searchIndex = useMemo(
    () => buildSearchIndex({ curriculum, quizzes, interviewPrep }),
    []
  );

  const modules = useMemo(() => allModules(curriculum), []);

  const moduleMap = useMemo(() => {
    const map = new Map();
    for (const entry of modules) {
      map.set(`${entry.tier.id}/${entry.module.id}`, entry);
    }
    return map;
  }, [modules]);

  useEffect(() => {
    document.documentElement.dataset.theme = store.prefs.theme;
  }, [store.prefs.theme]);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [route.key]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const doneCount = modules.filter(
    (entry) => store.statusOf(entry.module.id) === "done"
  ).length;
  const mastery = Math.round((doneCount / modules.length) * 100);

  const current = route.name === "module" ? moduleMap.get(`${route.tierId}/${route.moduleId}`) : null;
  const flatIndex = current ? modules.indexOf(current) : -1;

  let view;
  if (route.name === "module") {
    view = current ? (
      <ModuleViewer
        tier={current.tier}
        module={current.module}
        store={store}
        prev={flatIndex > 0 ? modules[flatIndex - 1] : null}
        next={flatIndex >= 0 && flatIndex < modules.length - 1 ? modules[flatIndex + 1] : null}
      />
    ) : (
      <NotFound message="That module does not exist." />
    );
  } else if (route.name === "quiz") {
    const quiz = quizzes.quizzes.find((entry) => entry.id === route.quizId);
    view = quiz ? (
      <QuizEngine quiz={quiz} store={store} curriculum={curriculum} />
    ) : (
      <NotFound message="That quiz does not exist." />
    );
  } else if (route.name === "interview") {
    view = (
      <InterviewHub
        data={interviewPrep}
        levelId={route.levelId ?? interviewPrep.levels[0].id}
      />
    );
  } else if (route.name === "capstone") {
    view = <Capstone project={e2eProject} />;
  } else if (route.name === "versions") {
    view = <VersionGuide data={versions} />;
  } else if (route.name === "search") {
    view = <SearchResults index={searchIndex} query={route.q} />;
  } else {
    view = (
      <ProgressDashboard
        curriculum={curriculum}
        quizzes={quizzes}
        store={store}
        mastery={mastery}
        doneCount={doneCount}
        total={modules.length}
      />
    );
  }

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="topbar">
        <button
          type="button"
          className="icon-btn menu-btn"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="sidebar"
        >
          <span aria-hidden="true">☰</span>
          <span className="sr-only">Toggle navigation</span>
        </button>

        <a className="brand" href={href("")}>
          <span className="brand__mark" aria-hidden="true">
            {"◫"}
          </span>
          <span>
            <strong>{curriculum.meta.topic}</strong>
            <small>Three-Tier Learning Platform</small>
          </span>
        </a>

        <form
          className="topbar__search"
          onSubmit={(event) => {
            event.preventDefault();
            const value = new FormData(event.currentTarget).get("q");
            window.location.hash = `#/search/${encodeURIComponent(String(value || "").trim())}`;
          }}
          role="search"
        >
          <label className="sr-only" htmlFor="global-search">
            Search modules, quizzes, and interview questions
          </label>
          <input
            id="global-search"
            name="q"
            type="search"
            placeholder="Search modules, quizzes, questions…"
            autoComplete="off"
          />
        </form>

        <div className="topbar__actions">
          <span className="mastery-chip" title="Overall mastery">
            {mastery}% mastery
          </span>
          <button
            type="button"
            className="icon-btn"
            onClick={() =>
              store.setPref({ theme: store.prefs.theme === "dark" ? "light" : "dark" })
            }
            aria-label={`Switch to ${store.prefs.theme === "dark" ? "light" : "dark"} theme`}
          >
            {store.prefs.theme === "dark" ? "☀" : "☾"}
          </button>
        </div>
      </header>

      {!storageAvailable ? (
        <p className="banner" role="status">
          Browser storage is blocked, so progress will not survive a reload.
        </p>
      ) : null}

      <div className="shell">
        <Sidebar
          curriculum={curriculum}
          quizzes={quizzes}
          interviewPrep={interviewPrep}
          store={store}
          route={route}
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
        />
        {menuOpen ? (
          <button
            type="button"
            className="backdrop"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation"
          />
        ) : null}

        <main id="main" className="content">
          {view}
        </main>
      </div>
    </div>
  );
}

function NotFound({ message }) {
  return (
    <section className="panel">
      <h1>Not found</h1>
      <p>{message}</p>
      <p>
        <a href={href("")}>Back to the dashboard</a>
      </p>
    </section>
  );
}
