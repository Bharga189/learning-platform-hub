// Renders `backtick` spans in content strings as inline <code>.
// Used anywhere the curriculum text is displayed outside the module body, so
// quiz prompts, interview answers, diagrams, and the capstone match the rest
// of the platform instead of showing literal backticks.
export default function Inline({ text }) {
  const parts = String(text ?? "").split(/(`[^`]+`)/g);

  return (
    <>
      {parts.map((part, i) =>
        part.length > 2 && part.startsWith("`") && part.endsWith("`") ? (
          <code key={i}>{part.slice(1, -1)}</code>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}
