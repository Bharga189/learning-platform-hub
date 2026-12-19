import { useState } from "react";
import AnimatedDiagram from "./AnimatedDiagram.jsx";
import BrowserTerminal from "./BrowserTerminal.jsx";
import Inline from "./Inline.jsx";
import { href } from "../lib/useHashRoute.js";
import { useOs } from "../lib/useOs.js";
import { categoryLabel } from "../lib/categories.js";

export default function ModuleViewer({ tier, module: mod, store, prev, next }) {
  const status = store.statusOf(mod.id);
  const moduleNumber = mod.id.match(/\d+/)?.[0] ?? mod.id;
  const [os, setOs] = useOs();
  const [runCommand, setRunCommand] = useState("");
  const [runToken, setRunToken] = useState(0);

  const runInTerminal = (command) => {
    setRunCommand(command);
    setRunToken((token) => token + 1);
    document
      .getElementById("module-terminal")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <article className="module">
      <header className="module__header">
        <p className="eyebrow">
          {tier.title} · {categoryLabel(mod.category)} · Module {moduleNumber}
        </p>
        <h1>
          <Inline text={mod.title} />
        </h1>
        <div className="module__meta">
          <span className={`tag tag--cat tag--cat-${mod.category}`}>
            {categoryLabel(mod.category)}
          </span>
          <span>{mod.estimatedMinutes} min read</span>
          {mod.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <div className="module__status">
          {[
            ["todo", "Not started"],
            ["in-progress", "In progress"],
            ["done", "Completed"],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`chip${status === value ? " is-active" : ""}`}
              onClick={() => store.setStatus(mod.id, value)}
              aria-pressed={status === value}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      {mod.plainSummary ? <p className="lead">{mod.plainSummary}</p> : null}
      {mod.analogy ? (
        <div className="callout callout--info">
          <strong>In plain terms.</strong> <Inline text={mod.analogy} />
        </div>
      ) : null}

      <section>
        <h2>Detailed explanation</h2>
        {mod.explanation.map((block, i) => (
          <Block key={i} block={block} os={os} onOsChange={setOs} onRun={runInTerminal} />
        ))}
      </section>

      <section>
        <h2>How it works</h2>
        <AnimatedDiagram diagram={mod.diagram} />
      </section>

      <section>
        <h2>Real-time examples</h2>
        {mod.examples.map((example) => (
          <ExampleBlock
            key={example.title}
            example={example}
            os={os}
            onOsChange={setOs}
            onRun={runInTerminal}
          />
        ))}
      </section>

      <section>
        <h2>Use cases</h2>
        <div className="grid grid--2">
          <div className="card card--good">
            <h3>Where it earns its keep</h3>
            <ul>
              {mod.useCases.good.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="card card--bad">
            <h3>When not to use it</h3>
            <ul>
              {mod.useCases.avoid.map((item) => (
                <li key={item.when}>
                  <strong>{item.when}</strong> — use {item.instead}. {item.why}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2>Alternatives and trade-offs</h2>
        <p className="muted">Compared against {mod.alternatives.baseline}&rsquo;s nearest neighbours.</p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Approach</th>
                <th scope="col">Pros</th>
                <th scope="col">Cons</th>
                <th scope="col">Performance</th>
                <th scope="col">Ecosystem</th>
                <th scope="col">Best for</th>
              </tr>
            </thead>
            <tbody>
              {mod.alternatives.rows.map((row) => (
                <tr key={row.approach}>
                  <th scope="row">
                    <Inline text={row.approach} />
                  </th>
                  <td>{row.pros.join("; ")}</td>
                  <td>{row.cons.join("; ")}</td>
                  <td>{row.performance}</td>
                  <td>{row.ecosystem}</td>
                  <td>{row.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>References</h2>
        <ul className="refs">
          {mod.references.map((ref) => (
            <li key={ref.url}>
              <a href={ref.url} target="_blank" rel="noreferrer noopener">
                {ref.title}
              </a>
              <span className="tag tag--muted">{ref.kind}</span>
            </li>
          ))}
        </ul>
      </section>

      {mod.terminal ? (
        <section id="module-terminal">
          <h2>Try it in the browser</h2>
          <p className="muted">
            This console is a simulator. It matches the commands from this lesson and shows
            the output the authors wrote. Nothing runs on your machine.
          </p>
          <BrowserTerminal
            spec={mod.terminal}
            os={os}
            onOsChange={setOs}
            initialCommand={runCommand}
            runToken={runToken}
            topic={mod.title}
          />
        </section>
      ) : null}

      <nav className="pager" aria-label="Module navigation">
        {prev ? (
          <a className="btn btn--ghost" href={href(`tier/${prev.tier.id}/${prev.module.id}`)}>
            ← <Inline text={prev.module.title} />
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a className="btn" href={href(`tier/${next.tier.id}/${next.module.id}`)}>
            <Inline text={next.module.title} /> →
          </a>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}

function Block({ block, os, onOsChange, onRun }) {
  switch (block.type) {
    case "h":
      return (
        <h3>
          <Inline text={block.text} />
        </h3>
      );
    case "code":
      return (
        <CodeBlock
          lang={block.lang}
          code={block.code}
          linux={block.linux}
          windows={block.windows}
          caption={block.caption}
          os={os}
          onOsChange={onOsChange}
          onRun={onRun}
        />
      );
    case "callout":
      return (
        <div className={`callout callout--${block.variant ?? "info"}`}>
          <Inline text={block.text} />
        </div>
      );
    case "list":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );
    default:
      return (
        <p>
          <Inline text={block.text} />
        </p>
      );
  }
}

export function CodeBlock({ code, lang = "bash", caption, linux, windows, os, onOsChange, onRun }) {
  const [copied, setCopied] = useState(false);
  const hasVariants = typeof linux === "string" || typeof windows === "string";
  const activeOs = os === "windows" ? "windows" : "linux";
  const text = hasVariants ? (activeOs === "windows" ? windows : linux) ?? "" : code;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      setCopied(false);
    }
  };

  return (
    <div className="code">
      <div className="code__bar">
        <span className="code__lang">{lang}</span>
        {caption ? <span className="code__caption">{caption}</span> : null}
        {hasVariants && onOsChange ? (
          <span className="os-toggle" role="group" aria-label="Command operating system">
            {[
              ["linux", "Linux"],
              ["windows", "Windows"],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={`btn btn--tiny${activeOs === value ? " is-active" : ""}`}
                aria-pressed={activeOs === value}
                onClick={() => onOsChange(value)}
              >
                {label}
              </button>
            ))}
          </span>
        ) : null}
        {hasVariants && onRun ? (
          <button type="button" className="btn btn--tiny" onClick={() => onRun(text)}>
            Run in browser
          </button>
        ) : null}
        <button type="button" className="btn btn--tiny" onClick={copy}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre>
        <code>{text}</code>
      </pre>
      <span className="sr-only" role="status">
        {copied ? "Code copied to clipboard" : ""}
      </span>
    </div>
  );
}

function ExampleBlock({ example, os, onOsChange, onRun }) {
  return (
    <div className="example">
      <h3>
        <Inline text={example.title} />
      </h3>
      <p className="muted">
        <Inline text={example.explain} />
      </p>
      <CodeBlock
        code={example.code}
        lang={example.lang}
        linux={example.linux}
        windows={example.windows}
        os={os}
        onOsChange={onOsChange}
        onRun={onRun}
      />
      {example.output ? (
        <p className="output">
          <span>Output</span> {example.output}
        </p>
      ) : null}
    </div>
  );
}
