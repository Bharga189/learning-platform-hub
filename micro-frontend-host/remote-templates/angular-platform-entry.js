// Example remote entry for the Angular Learning Platform.

function createRoot() {
  const root = document.createElement('div');

  const header = document.createElement('h2');
  header.textContent = 'Angular Learning Platform (Remote)';
  root.appendChild(header);

  const intro = document.createElement('p');
  intro.style.padding = '12px 0';
  intro.style.color = '#334155';
  intro.textContent = 'Placeholder remote app for the Angular learning track.';
  root.appendChild(intro);

  const card = document.createElement('div');
  card.style.padding = '12px';
  card.style.background = '#f1f5f9';
  card.style.borderRadius = '8px';
  card.style.border = '1px solid #cbd5e1';
  card.innerHTML = '<strong>Loaded from:</strong> remote-entries/angular/platform-entry.js';
  root.appendChild(card);

  return root;
}

export default createRoot;
