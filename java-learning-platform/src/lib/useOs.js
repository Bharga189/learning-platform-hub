import { useCallback, useState } from "react";

const KEY = "lp:os:v1";

function readOs() {
  try {
    return window.localStorage.getItem(KEY) === "windows" ? "windows" : "linux";
  } catch {
    return "linux";
  }
}

function writeOs(value) {
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    /* storage blocked: keep the choice for this session only */
  }
}

/** Shared Linux/Windows preference so code blocks and the console never disagree. */
export function useOs() {
  const [os, setOs] = useState(readOs);
  const change = useCallback((next) => {
    if (next !== "linux" && next !== "windows") return;
    setOs(next);
    writeOs(next);
  }, []);
  return [os, change];
}
