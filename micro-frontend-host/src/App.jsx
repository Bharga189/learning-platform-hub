import { useState } from 'react';
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import Shell from './Shell';
import Loading from './Loading';
import RemoteMount from './RemoteMount';
import { remoteEntries } from './remote-entries/registry';

const REMOTE_APPS = [
  { key: 'etl', label: 'ETL Learning Platform', route: '/etl' },
  { key: 'java', label: 'Java Learning Platform', route: '/java' },
  { key: 'angular', label: 'Angular Learning Platform', route: '/angular' },
  { key: 'rust', label: 'Rust Learning Platform', route: '/rust' },
  { key: 'podman', label: 'Podman Learning Platform', route: '/podman' },
  { key: 'observability', label: 'Observability Learning Platform', route: '/observability' },
  { key: 'microservices', label: 'Microservices Learning Platform', route: '/microservices' },
  { key: 'design-patterns', label: 'Design Patterns Learning Platform', route: '/design-patterns' },
  { key: 'talend', label: 'Talend Learning Platform', route: '/talend' },
  { key: 'databricks', label: 'Databricks Learning Platform', route: '/databricks' },
  { key: 'kubernetes', label: 'Kubernetes Learning Platform', route: '/kubernetes' },
  { key: 'nosql', label: 'NoSQL Databases Learning Platform', route: '/nosql' },
];

function App() {
  const [mountMap, setMountMap] = useState({});
  const [menuOpen, setMenuOpen] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);

  const registerMount = (route, container) => {
    setMountMap((prev) => ({ ...prev, [route]: container }));
  };

  const unregisterMount = (route) => {
    setMountMap((prev) => {
      const next = { ...prev };
      delete next[route];
      return next;
    });
  };

  return (
    <HashRouter>
      <Shell appList={REMOTE_APPS}>
        <div style={{ padding: '10px 20px 0' }}>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            style={{
              padding: '7px 14px',
              background: '#ffffff',
              color: '#334155',
              border: '1px solid #cbd5e1',
              borderRadius: 6,
              cursor: 'pointer',
              fontSize: 14,
            }}
          >
            {menuOpen ? '☰ Hide menu' : '☰ Show menu'}
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'stretch', minHeight: 'calc(100vh - 140px)' }}>
          {menuOpen && (
          <nav
            style={{
              width: 250,
              flexShrink: 0,
              background: '#ffffff',
              borderRight: '1px solid #e2e8f0',
              padding: '16px 10px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div style={{ fontWeight: 600, color: '#64748b', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.6px', padding: '4px 10px 8px' }}>
              Apps
            </div>
            {REMOTE_APPS.map((app) => (
              <NavLink
                key={app.key}
                to={app.route}
                style={({ isActive }) =>
                  isActive
                    ? { padding: '9px 12px', background: '#2563eb', color: '#fff', borderRadius: 6, textDecoration: 'none', fontWeight: 600 }
                    : { padding: '9px 12px', color: '#334155', borderRadius: 6, textDecoration: 'none' }
                }
              >
                {app.label}
              </NavLink>
            ))}
          </nav>
          )}

          <main
            className={fullscreen ? 'app-fullscreen' : undefined}
            style={{ flex: 1, minWidth: 0, padding: 20 }}
          >
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 10 }}>
              <button
                type="button"
                onClick={() => setFullscreen((on) => !on)}
                aria-pressed={fullscreen}
                style={{
                  padding: '7px 14px',
                  background: '#ffffff',
                  color: '#334155',
                  border: '1px solid #cbd5e1',
                  borderRadius: 6,
                  cursor: 'pointer',
                  fontSize: 14,
                }}
              >
                {fullscreen ? '✕ Exit full screen' : '⛶ Full screen'}
              </button>
            </div>
            <Routes>
              {REMOTE_APPS.map((app) => (
                <Route
                  key={app.key}
                  path={app.route}
                  element={
                    <RemoteMount
                      key={app.key}
                      appKey={app.key}
                      loadEntry={remoteEntries[app.key]}
                      onMount={(container) => registerMount(app.route, container)}
                      onUnmount={() => unregisterMount(app.route)}
                    />
                  }
                />
              ))}
              <Route path="*" element={<Loading />} />
            </Routes>
          </main>
        </div>
      </Shell>
    </HashRouter>
  );
}

export default App;
