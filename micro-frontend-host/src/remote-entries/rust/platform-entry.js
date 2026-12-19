import { createIframeApp } from '../createIframeApp.js';

function createRoot() {
  return createIframeApp('Rust Learning Platform', './apps/rust/index.html');
}

export default createRoot;
