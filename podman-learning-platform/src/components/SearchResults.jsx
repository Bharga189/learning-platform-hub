import { search } from "../lib/search.js";
import Inline from "./Inline.jsx";

export default function SearchResults({ index, query }) {
  const results = search(index, query);

  return (
    <section className="panel">
      <p className="eyebrow">Search</p>
      <h1>{query ? `Results for “${query}”` : "Search"}</h1>

      {!query ? (
        <p className="muted">Type at least two characters in the search box above.</p>
      ) : results.length === 0 ? (
        <p className="muted">
          Nothing matched. Try a shorter term, or browse a tier in the sidebar.
        </p>
      ) : (
        <ul className="results">
          {results.map((item) => (
            <li key={`${item.type}-${item.href}-${item.title}`}>
              <a href={item.href}>
                <Inline text={item.title} />
              </a>
              <div className="results__meta">
                <span className="tag">{item.type}</span>
                <span className="muted">{item.label}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
