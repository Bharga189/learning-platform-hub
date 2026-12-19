// Example remote entry for the ETL Learning Platform.
// Each remote app should export a function that returns its root element.

function createRoot() {
  const root = document.createElement('div');

  const header = document.createElement('h2');
  header.textContent = 'ETL Learning Platform (Remote)';
  root.appendChild(header);

  const intro = document.createElement('p');
  intro.style.padding = '12px 0';
  intro.style.color = '#334155';
  intro.textContent = 'This is an example remote app entry. In a real deployment, this would mount the full learning platform.';
  root.appendChild(intro);

  const card = document.createElement('div');
  card.style.padding = '12px';
  card.style.background = '#f1f5f9';
  card.style.borderRadius = '8px';
  card.style.border = '1px solid #cbd5e1';
  card.innerHTML = '<strong>Loaded from:</strong> remote-entries/etl/platform-entry.js';
  root.appendChild(card);

  return root;
}

export default createRoot;
