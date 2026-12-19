import { createIframeApp } from '../createIframeApp.js';

function createRoot() {
  return createIframeApp('Kubernetes Learning Platform', './apps/kubernetes/index.html');
}

export default createRoot;
