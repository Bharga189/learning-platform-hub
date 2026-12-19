import { createIframeApp } from '../createIframeApp.js';

function createRoot() {
  return createIframeApp('Design Patterns Learning Platform', './apps/design-patterns/index.html');
}

export default createRoot;
