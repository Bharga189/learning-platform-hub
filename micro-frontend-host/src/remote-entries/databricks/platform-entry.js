import { createIframeApp } from '../createIframeApp.js';

function createRoot() {
  return createIframeApp('Databricks Learning Platform', './apps/databricks/index.html');
}

export default createRoot;
