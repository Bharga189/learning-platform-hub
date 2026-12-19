import { createIframeApp } from '../createIframeApp.js';

function createRoot() {
  return createIframeApp('Talend Learning Platform', './apps/talend/index.html');
}

export default createRoot;
