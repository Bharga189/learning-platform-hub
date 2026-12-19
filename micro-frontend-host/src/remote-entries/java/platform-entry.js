import { createIframeApp } from '../createIframeApp.js';

function createRoot() {
  return createIframeApp('Java Learning Platform', './apps/java/index.html');
}

export default createRoot;
