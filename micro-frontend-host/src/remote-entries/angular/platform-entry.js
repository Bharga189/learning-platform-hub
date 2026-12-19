import { createIframeApp } from '../createIframeApp.js';

function createRoot() {
  return createIframeApp('Angular Learning Platform', './apps/angular/index.html');
}

export default createRoot;
