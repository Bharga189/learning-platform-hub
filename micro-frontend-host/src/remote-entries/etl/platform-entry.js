import { createIframeApp } from '../createIframeApp.js';

function createRoot() {
  return createIframeApp('ETL Learning Platform', './apps/etl/index.html');
}

export default createRoot;
