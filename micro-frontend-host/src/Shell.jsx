import { Outlet } from 'react-router-dom';

function Shell({ appList, children }) {
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif' }}>
      <header style={{ background: '#0f172a', color: '#f8fafc', padding: '16px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: '0.5px' }}>🌐 Central App Hub</span>
        </div>
      </header>
      {children}
      <footer style={{ padding: '12px 20px', color: '#475569', fontSize: 13, borderTop: '1px solid #e2e8f0', marginTop: 30 }}>
        Host shell for remotely loaded learning platforms. Each app loads independently at its route.
      </footer>
    </div>
  );
}

export default Shell;
