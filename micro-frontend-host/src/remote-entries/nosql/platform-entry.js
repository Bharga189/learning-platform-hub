import { createIframeApp } from '../createIframeApp.js';

function createRoot() {
  return createIframeApp('NoSQL Databases Learning Platform', './apps/nosql/index.html');
}

export default createRoot;
