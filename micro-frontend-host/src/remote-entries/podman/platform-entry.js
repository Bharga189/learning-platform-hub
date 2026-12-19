import { createIframeApp } from '../createIframeApp.js';

function createRoot() {
  return createIframeApp('Podman Learning Platform', './apps/podman/index.html');
}

export default createRoot;
