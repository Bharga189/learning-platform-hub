import { useState } from "react";
import AnimatedDiagram from "./AnimatedDiagram.jsx";
import BrowserTerminal from "./BrowserTerminal.jsx";
import Inline from "./Inline.jsx";
import { CodeBlock } from "./ModuleViewer.jsx";
import { useOs } from "../lib/useOs.js";

export default function Capstone({ project }) {
  const [os, setOs] = useOs();

  return (
    <article className="module">
      <header className="module__header">
        <p className="eyebrow">End-to-end capstone</p>
        <h1>
          <Inline text={project.meta.title} />
        </h1>
        <p className="muted">
          <Inline text={project.overview} />
        </p>
      </header>

      <section>
        <h2>Architecture</h2>
        <AnimatedDiagram diagram={project.architecture} />
      </section>

      <section>
        <h2>Prerequisites</h2>
        <ul>
          {project.prerequisites.map((item) => (
            <li key={item}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      </section>

      {project.steps.map((step) => (
        <section key={step.n} className="step">
          <h2>
            {step.n}. {step.title}
          </h2>
          <p className="muted">
            <Inline text={step.explain} />
          </p>
          {step.commands?.length ? <StepCommands step={step} os={os} onOsChange={setOs} /> : null}
          {(step.files ?? []).map((file) => (
            <div key={file.path} className="file">
              <p className="file__path">{file.path}</p>
              <CodeBlock code={file.code} lang={file.lang} />
            </div>
          ))}
        </section>
      ))}

      <section>
        <h2>Final tree</h2>
        <pre className="tree">
          <code>{project.tree}</code>
        </pre>
      </section>

      {project.config?.length ? (
        <section>
          <h2>Configuration</h2>
          {project.config.map((file) => (
            <div key={file.path} className="file">
              <p className="file__path">{file.path}</p>
              <CodeBlock code={file.code} lang={file.lang} />
            </div>
          ))}
        </section>
      ) : null}

      <section className="grid grid--2">
        <div className="card">
          <h2>Deployment checklist</h2>
          <ol>
            {project.deploymentChecklist.map((item) => (
              <li key={item}>
                <Inline text={item} />
              </li>
            ))}
          </ol>
        </div>
        <div className="card">
          <h2>When it breaks</h2>
          <ul>
            {project.failures.map((failure) => (
              <li key={failure.symptom}>
                <strong>
                  <Inline text={failure.symptom} />
                </strong>{" "}
                <Inline text={`— ${failure.cause}. ${failure.fix}`} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h2>Where to take it next</h2>
        <ul>
          {project.extensions.map((item) => (
            <li key={item}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function StepCommands({ step, os, onOsChange }) {
  const [runCommand, setRunCommand] = useState("");
  const [runToken, setRunToken] = useState(0);

  const textFor = (command) => (os === "windows" ? command.windows : command.linux) ?? "";

  const run = (command) => {
    setRunCommand(textFor(command));
    setRunToken((token) => token + 1);
  };

  const combined = step.commands.map(textFor).join("\n");

  return (
    <>
      <CodeBlock
        lang="bash"
        linux={combined}
        windows={combined}
        caption="Commands for this step"
        os={os}
        onOsChange={onOsChange}
      />
      <div className="row">
        {step.commands.map((command) => (
          <button
            key={command.label}
            type="button"
            className="btn btn--tiny"
            onClick={() => run(command)}
          >
            Run: {command.label}
          </button>
        ))}
      </div>
      {step.terminal ? (
        <BrowserTerminal
          spec={step.terminal}
          os={os}
          onOsChange={onOsChange}
          initialCommand={runCommand}
          runToken={runToken}
          topic={step.title}
        />
      ) : null}
    </>
  );
}
