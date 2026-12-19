import { useEffect, useState } from "react";

export function parseHash(hash) {
  const raw = String(hash || "").replace(/^#\/?/, "");
  const parts = raw.split("/").filter(Boolean).map(decodeURIComponent);
  const [head, a, b] = parts;
  const key = parts.join("/");

  switch (head) {
    case "tier":
      return { name: "module", tierId: a, moduleId: b, key };
    case "capstone":
      return { name: "capstone", key };
    case "versions":
      return { name: "versions", key };
    case "quiz":
      return { name: "quiz", quizId: a, key };
    case "interview":
      return { name: "interview", levelId: a, key };
    case "search":
      return { name: "search", q: a || "", key };
    default:
      return { name: "dashboard", key: key || "dashboard" };
  }
}

export function useHashRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}

export function href(path) {
  return `#/${String(path).replace(/^#?\/?/, "")}`;
}
