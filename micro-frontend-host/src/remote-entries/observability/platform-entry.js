import { createIframeApp } from '../createIframeApp.js';

function createRoot() {
  return createIframeApp('Observability Learning Platform', './apps/observability/index.html');
}

export default createRoot;
