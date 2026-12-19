import { createIframeApp } from '../createIframeApp.js';

function createRoot() {
  return createIframeApp('Microservices Learning Platform', './apps/microservices/index.html');
}

export default createRoot;
