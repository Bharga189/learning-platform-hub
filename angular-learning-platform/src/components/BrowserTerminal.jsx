/**
 * BrowserTerminal — a safe, in-page command console for authored lesson commands.
 *
 * It never executes anything. There is no eval, no Function constructor, no
 * network call, and no filesystem access. Input is matched against the
 * commands the author wrote in the module's `terminal` spec; the output shown
 * is the output the author authored.
 *
 * Props
 *   spec            { welcome?, cwd?: { linux, windows }, commands: Command[] }
 *   os              "linux" | "windows"
 *   onOsChange      (nextOs) => void
 *   initialCommand  string typed into the console on mount / when runToken changes
 *   runToken        any value; change it to re-run initialCommand
 *   topic           string, used in the prompt fallback
 *
 * Command
 *   { name, description, linux, windows, output, note? }
 *
 * Styling is inline on purpose so the component drops into any theme. It reads
 * these optional CSS custom properties with safe fallbacks:
 *   --panel, --panel-border, --text, --text-muted, --accent, --danger
 *
 * Adapted from this asset, not imported wholesale: wire `os` to the shared
 * preference so CommandBlock and the console never disagree.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const OS_LABEL = { linux: "Linux", windows: "Windows" };

const theme = {
  panel: "var(--panel, #0f172a)",
  border: "var(--panel-border, #334155)",
  text: "var(--text, #e2e8f0)",
  muted: "var(--text-muted, #94a3b8)",
  accent: "var(--accent, #38bdf8)",
  danger: "var(--danger, #f87171)",
};

function commandText(command, os) {
  return (os === "windows" ? command.windows : command.linux) ?? "";
}

function defaultCwd(spec, os) {
  const cwd = spec?.cwd;
  if (cwd && typeof cwd === "object") {
    return cwd[os] || cwd.linux || "";
  }
  return os === "windows" ? "C:\\Users\\learner" : "~";
}

function lineStyle(kind) {
  if (kind === "input") return { color: theme.text };
  if (kind === "note") return { color: theme.accent };
  if (kind === "system") return { color: theme.muted, fontStyle: "italic" };
  return { color: theme.text };
}

export default function BrowserTerminal({
  spec,
  os = "linux",
  onOsChange,
  initialCommand = "",
  runToken,
  topic = "learner",
}) {
  const commands = useMemo(
    () => (Array.isArray(spec?.commands) ? spec.commands.filter((c) => c && c.name) : []),
    [spec],
  );
  const cwd = defaultCwd(spec, os);
  const prompt = os === "windows" ? `${cwd}> ` : `${cwd} $ `;

  const [lines, setLines] = useState([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyAt, setHistoryAt] = useState(-1);

  const outputRef = useRef(null);
  const inputRef = useRef(null);
  const lastToken = useRef(Symbol("initial"));

  const push = useCallback((kind, text) => {
    setLines((prev) => [...prev, { kind, text }]);
  }, []);

  const run = useCallback(
    (raw) => {
      const typed = String(raw ?? "").trim();
      if (!typed) return;

      setLines((prev) => [...prev, { kind: "input", text: `${prompt}${typed}` }]);
      setHistory((prev) => [...prev, typed]);
      setHistoryAt(-1);

      const lower = typed.toLowerCase();
      if (lower === "clear") {
        setLines([]);
        return;
      }
      if (lower === "help") {
        const help = commands.length
          ? [
              "Commands in this lesson:",
              ...commands.map((c) => `  ${commandText(c, os) || c.name}  —  ${c.description}`),
              "  help  —  list commands",
              "  clear  —  clear the screen",
            ].join("\n")
          : "No commands are authored for this module yet.";
        setLines((prev) => [...prev, { kind: "output", text: help }]);
        return;
      }

      const match = commands.find(
        (c) => commandText(c, os).trim() === typed || c.name.trim().toLowerCase() === lower,
      );

      if (!match) {
        const suggestion = commands[0];
        setLines((prev) => [
          ...prev,
          {
            kind: "system",
            text: suggestion
              ? `"${typed}" is not part of this lesson. Try \`help\` or \`${commandText(suggestion, os)}\`.`
              : `"${typed}" is not part of this lesson. Try \`help\`.`,
          },
        ]);
        return;
      }

      setLines((prev) => {
        const next = [...prev, { kind: "output", text: match.output ?? "(no output authored)" }];
        if (match.note) next.push({ kind: "note", text: `Note: ${match.note}` });
        return next;
      });
    },
    [commands, os, prompt],
  );

  // Reset the screen when the lesson changes, then run a pending command.
  useEffect(() => {
    setLines([]);
    setInput("");
    setHistory([]);
    setHistoryAt(-1);
    if (spec?.welcome) setLines([{ kind: "system", text: spec.welcome }]);
  }, [spec]);

  useEffect(() => {
    if (!initialCommand) return;
    if (runToken !== undefined) {
      if (runToken === lastToken.current) return;
      lastToken.current = runToken;
    }
    run(initialCommand);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCommand, runToken]);

  useEffect(() => {
    const el = outputRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  function complete() {
    const value = input.trim();
    if (!value) return;
    const pool = commands.map((c) => commandText(c, os)).filter(Boolean);
    const hits = pool.filter((c) => c.startsWith(value));
    if (hits.length === 1) setInput(`${hits[0]} `);
    else if (hits.length > 1) {
      setLines((prev) => [...prev, { kind: "output", text: hits.join("    ") }]);
    }
  }

  function onKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      run(input);
      setInput("");
      return;
    }
    if (event.key === "Tab") {
      event.preventDefault();
      complete();
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!history.length) return;
      const next = historyAt < 0 ? history.length - 1 : Math.max(0, historyAt - 1);
      setHistoryAt(next);
      setInput(history[next]);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyAt < 0) return;
      const next = historyAt + 1;
      if (next >= history.length) {
        setHistoryAt(-1);
        setInput("");
      } else {
        setHistoryAt(next);
        setInput(history[next]);
      }
    }
  }

  async function copyTranscript() {
    const text = lines.map((l) => l.text).join("\n");
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard blocked — the transcript is still selectable */
    }
  }

  function switchOs(next) {
    if (next === os) return;
    if (onOsChange) onOsChange(next);
    setInput("");
    push("system", `Switched to ${OS_LABEL[next]}. Prompts and commands now use ${OS_LABEL[next]} form.`);
  }

  return (
    <section
      aria-label={`${topic} command console`}
      style={{
        border: `1px solid ${theme.border}`,
        borderRadius: 12,
        background: theme.panel,
        color: theme.text,
        overflow: "hidden",
      }}
    >
      <header
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 8,
          padding: "10px 12px",
          borderBottom: `1px solid ${theme.border}`,
        }}
      >
        <strong style={{ fontSize: 14, marginRight: "auto" }}>
          Try it in your browser
        </strong>

        <div role="group" aria-label="Command shell" style={{ display: "flex", gap: 4 }}>
          {(["linux", "windows"]).map((value) => {
            const active = value === os;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => switchOs(value)}
                style={{
                  fontSize: 12,
                  padding: "4px 10px",
                  borderRadius: 999,
                  cursor: "pointer",
                  border: `1px solid ${active ? theme.accent : theme.border}`,
                  background: active ? theme.accent : "transparent",
                  color: active ? theme.panel : theme.text,
                }}
              >
                {OS_LABEL[value]}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={copyTranscript}
          style={{
            fontSize: 12,
            padding: "4px 10px",
            borderRadius: 6,
            cursor: "pointer",
            border: `1px solid ${theme.border}`,
            background: "transparent",
            color: theme.text,
          }}
        >
          Copy transcript
        </button>
      </header>

      <div
        ref={outputRef}
        role="log"
        aria-live="polite"
        aria-label="Console output"
        style={{
          minHeight: 180,
          maxHeight: 340,
          overflowY: "auto",
          padding: 12,
          fontFamily:
            'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
          fontSize: 13,
          lineHeight: 1.55,
        }}
      >
        {lines.map((line, index) => (
          <pre
            key={index}
            style={{
              margin: 0,
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              ...lineStyle(line.kind),
            }}
          >
            {line.text}
          </pre>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          borderTop: `1px solid ${theme.border}`,
          padding: "10px 12px",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            fontFamily:
              'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
            fontSize: 13,
            color: theme.accent,
            whiteSpace: "nowrap",
          }}
        >
          {prompt}
        </span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label={`Command (${OS_LABEL[os]} shell)`}
          placeholder="Type a command, or `help`"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          style={{
            flex: 1,
            minWidth: 0,
            background: "transparent",
            border: "none",
            outline: "none",
            color: theme.text,
            fontFamily:
              'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
            fontSize: 13,
          }}
        />
        <button
          type="button"
          onClick={() => {
            run(input);
            setInput("");
            inputRef.current?.focus();
          }}
          style={{
            fontSize: 12,
            padding: "4px 12px",
            borderRadius: 6,
            cursor: "pointer",
            border: `1px solid ${theme.accent}`,
            background: theme.accent,
            color: theme.panel,
          }}
        >
          Run
        </button>
      </div>

      <p
        style={{
          margin: 0,
          padding: "0 12px 10px",
          fontSize: 11,
          color: theme.muted,
        }}
      >
        Simulated output. Nothing runs on your machine and nothing is downloaded.
      </p>
    </section>
  );
}
