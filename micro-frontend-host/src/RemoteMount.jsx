import { useEffect, useRef } from 'react';

function RemoteMount({ appKey, onMount, onUnmount, loadEntry }) {
  const containerRef = useRef(null);
  const onMountRef = useRef(onMount);
  const onUnmountRef = useRef(onUnmount);

  onMountRef.current = onMount;
  onUnmountRef.current = onUnmount;

  useEffect(() => {
    if (!containerRef.current || !loadEntry) return;

    let cancelled = false;
    let rootEl = null;

    const load = async () => {
      try {
        const RemoteRootModule = await loadEntry();
        if (cancelled) return;
        const RemoteRoot = RemoteRootModule?.default;
        if (typeof RemoteRoot !== 'function') {
          throw new Error('Remote entry must export a default component function.');
        }
        rootEl = RemoteRoot();
        if (cancelled) return;
        if (containerRef.current) {
          containerRef.current.appendChild(rootEl);
        }
        if (typeof onMountRef.current === 'function') {
          onMountRef.current(rootEl);
        }
      } catch (err) {
        if (cancelled) return;
        if (containerRef.current) {
          containerRef.current.innerHTML = `
            <div style="padding:24px;color:#b91c1c;background:#fef2f2;border:1px solid #fecaca;border-radius:8px;">
              <strong>Failed to load remote app</strong><br />
              <code style="display:block;margin-top:8px;font-size:13px;">${err && err.message ? err.message : String(err)}</code>
            </div>
          `;
        }
      }
    };

    load();

    return () => {
      cancelled = true;
      if (containerRef.current && rootEl && rootEl.parentNode === containerRef.current) {
        containerRef.current.removeChild(rootEl);
      }
      if (typeof onUnmountRef.current === 'function') {
        onUnmountRef.current();
      }
    };
  }, [appKey, loadEntry]);

  return (
    <div
      ref={containerRef}
      className="remote-mount"
      style={{ minHeight: 300, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: 16 }}
    />
  );
}

export default RemoteMount;
