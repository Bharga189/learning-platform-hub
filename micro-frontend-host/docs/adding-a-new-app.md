# Adding a new feature app

## Option A: static entry files (what this host already uses)

1. Create or reuse a learning-platform build.
2. Expose one entry point that exports a default function returning an HTMLElement.
   - Example: `export default function createRoot() { return document.createElement('div')... }`
3. Copy that entry file into `micro-frontend-host/public/remote-entries/<app-key>/platform-entry.js`.
4. Open `src/App.jsx` and add an entry to `REMOTE_APPS`:
   - `key` — internal id
   - `label` — sidebar label
   - `route` — hash route, for example `/my-new-app`
   - `remoteEntry` — path to the entry file the host will load, for example `/remote-entries/my-new-app/platform-entry.js`
5. Add the same route to the sidebar if you want it visible.

## Option B: run real remote apps on their own ports

If each learning platform is its own Vite app, run them separately and point the host at their live entry chunks.

1. Start the remote app: for example `npm run portal:dev`, `npm run etl:dev`, and so on.
2. Find the remote app's Vite dev entry for the main app module.
3. In `src/App.jsx`, set `remoteEntry` to that live URL.

No changes to existing remotes are required. The host loads each app only when the user visits its route.

## Config example for running remotes on different ports

- Portal app: `npm run portal:dev`
- ETL app: `npm run etl:dev`
- Java app: `npm run java:dev`
- Angular app: `npm run angular:dev`

After each remote is running, update the host config to use the remote app's entry URL instead of the static placeholder files.
