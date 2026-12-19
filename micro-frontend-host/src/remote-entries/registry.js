// Central registry of remote app entries.
// Each entry is a Vite module: a function that returns the remote app root element.
// Import the entry module by its key; Vite resolves it as a JS module, not an asset URL.

import etlEntry from './etl/platform-entry.js';
import javaEntry from './java/platform-entry.js';
import angularEntry from './angular/platform-entry.js';
import rustEntry from './rust/platform-entry.js';
import podmanEntry from './podman/platform-entry.js';
import observabilityEntry from './observability/platform-entry.js';
import microservicesEntry from './microservices/platform-entry.js';
import designPatternsEntry from './design-patterns/platform-entry.js';
import talendEntry from './talend/platform-entry.js';
import databricksEntry from './databricks/platform-entry.js';
import kubernetesEntry from './kubernetes/platform-entry.js';
import nosqlEntry from './nosql/platform-entry.js';

export const remoteEntries = {
  etl: () => Promise.resolve({ default: etlEntry }),
  java: () => Promise.resolve({ default: javaEntry }),
  angular: () => Promise.resolve({ default: angularEntry }),
  rust: () => Promise.resolve({ default: rustEntry }),
  podman: () => Promise.resolve({ default: podmanEntry }),
  observability: () => Promise.resolve({ default: observabilityEntry }),
  microservices: () => Promise.resolve({ default: microservicesEntry }),
  'design-patterns': () => Promise.resolve({ default: designPatternsEntry }),
  talend: () => Promise.resolve({ default: talendEntry }),
  databricks: () => Promise.resolve({ default: databricksEntry }),
  kubernetes: () => Promise.resolve({ default: kubernetesEntry }),
  nosql: () => Promise.resolve({ default: nosqlEntry }),
};
