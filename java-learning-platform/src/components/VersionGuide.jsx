import { useState } from "react";

const STATUS = {
  final: { label: "Final", tone: "good" },
  preview: { label: "Preview", tone: "warn" },
  incubator: { label: "Incubator", tone: "warn" },
  experimental: { label: "Experimental", tone: "warn" },
  deprecation: { label: "Deprecated", tone: "bad" },
  removal: { label: "Removed", tone: "bad" },
};

function statusOf(status) {
  return STATUS[status] ?? { label: status, tone: "warn" };
}

export default function VersionGuide({ data }) {
  const [ltsOnly, setLtsOnly] = useState(false);
  const releases = data.releases.filter((release) => !ltsOnly || release.lts);
  const ltsCount = data.releases.filter((release) => release.lts).length;

  return (
    <article className="versions">
      <header className="module__header">
        <p className="eyebrow">Release guide</p>
        <h1>Java {data.meta.range}, one release at a time</h1>
        <p className="muted">{data.meta.intro}</p>
        <p className="muted">{data.meta.howToRead}</p>
        <div className="module__status">
          <button
            type="button"
            className={`chip${ltsOnly ? " is-active" : ""}`}
            aria-pressed={ltsOnly}
            onClick={() => setLtsOnly((value) => !value)}
          >
            Show LTS only ({ltsCount} of {data.releases.length})
          </button>
          <span className="tag">Checked {data.meta.checkedOn}</span>
        </div>
      </header>

      <nav className="release-jump" aria-label="Jump to a release">
        {data.releases.map((release) => (
          <button
            key={release.id}
            type="button"
            className="chip"
            onClick={() =>
              document.getElementById(release.id)?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
          >
            {release.version}
            {release.lts ? " LTS" : ""}
          </button>
        ))}
      </nav>

      {releases.map((release) => (
        <section key={release.id} className="release card" id={release.id}>
          <header className="release__head">
            <div className="release__badge" aria-hidden="true">
              <span>JDK</span>
              <strong>{release.version}</strong>
            </div>
            <div>
              <h2>
                Java {release.version}
                {release.lts ? <span className="release__lts">LTS</span> : null}
              </h2>
              <p className="muted release__dates">
                Released {release.releasedLabel} · free updates until {release.freeUpdatesUntil}
                {release.extendedUntil ? ` · extended support until ${release.extendedUntil}` : " · no extended support"}
              </p>
              <p className="lead">{release.headline}</p>
            </div>
          </header>

          <p>{release.summary}</p>

          <h3 className="release__label">JEPs in this release: {release.features.length}</h3>
          <ul className="jep-list">
            {release.features.map((feature) => {
              const status = statusOf(feature.status);
              return (
                <li key={feature.jep} className="jep">
                  <span className={`jep__tag jep__tag--${status.tone}`}>{status.label}</span>
                  <span className="jep__name">
                    JEP {feature.jep}: {feature.name}
                  </span>
                  {feature.note ? <span className="jep__note">{feature.note}</span> : null}
                </li>
              );
            })}
          </ul>

          {release.notes?.length ? (
            <div className="release__block">
              <h3 className="release__label">What this means for your code</h3>
              <ul>
                {release.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {release.code ? (
            <div className="release__block">
              <h3 className="release__label">{release.code.caption}</h3>
              <pre className="release__code">
                <code>{release.code.code}</code>
              </pre>
            </div>
          ) : null}
        </section>
      ))}
    </article>
  );
}
