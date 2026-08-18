/**
 * Platform connections' details/setup drawer, ported from v1's
 * `renderIntegrationDrawer()`/`openIntegrationDrawer()`/`closeIntegrationDrawer()`
 * (index.html ~18453-18565): a slide-in panel with an overview (when
 * connected), setup instructions, and an authentication-settings form, with
 * a Connect/Cancel or Disconnect/Update footer.
 */
import { useLayoutEffect, useState } from 'react';
import { INT_EDITED_BY, type IntegrationRecord } from '../state/integrationContent';

/**
 * v1 anchored the drawer under the global header with `top:var(--header-h)`.
 * There is no such constant here — <Main> is a rounded panel whose top and left
 * edges move with the header and the subnav's collapsed state — so measure its
 * content box instead and let the drawer and its backdrop sit inside it. Without
 * this the drawer runs the full height of the window, so the header paints over
 * its title and close button, and the backdrop squares off the panel's corner.
 */
function useMainPanelFrame() {
  const [frame, setFrame] = useState({ top: 0, left: 0, radius: 0 });

  useLayoutEffect(() => {
    const main = document.querySelector<HTMLElement>('[data-garden-id="navigation.main"]');
    if (!main) return;
    const measure = () => {
      const rect = main.getBoundingClientRect();
      const styles = getComputedStyle(main);
      const borderTop = parseFloat(styles.borderTopWidth) || 0;
      const borderLeft = parseFloat(styles.borderLeftWidth) || 0;
      setFrame({
        top: rect.top + borderTop,
        left: rect.left + borderLeft,
        radius: Math.max((parseFloat(styles.borderTopLeftRadius) || 0) - borderLeft, 0),
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(main);
    return () => observer.disconnect();
  }, []);

  return frame;
}

export function IntegrationDrawer({
  record,
  onClose,
  onConnect,
  onDisconnect,
}: {
  record: IntegrationRecord | null;
  onClose: () => void;
  onConnect: () => void;
  onDisconnect: () => void;
}) {
  const [secretVisible, setSecretVisible] = useState(false);
  const open = record !== null;
  const frame = useMainPanelFrame();

  return (
    <>
      <div
        className="integration-drawer-backdrop"
        hidden={!open}
        role="presentation"
        onClick={onClose}
        style={{ top: frame.top, left: frame.left, borderTopLeftRadius: frame.radius }}
      />
      <aside
        className={`integration-drawer${open ? ' open' : ''}`}
        aria-hidden={!open}
        aria-labelledby="intDrawerTitle"
        style={{ top: frame.top }}
      >
        <button type="button" className="int-drawer__close" aria-label="Close panel" onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
        {record && (
          <>
            <div className="int-drawer__scroll">
              <header className="int-head">
                <div className="int-head__row">
                  <span className={`int-logo${record.invert ? ' int-logo--dark' : ''}`} style={{ '--tint': record.tint, '--glyph': `${record.glyph}px` } as React.CSSProperties}>
                    <img
                      className={record.multiply ? 'int-logo__glyph--multiply' : record.invert ? 'int-logo__glyph--invert' : undefined}
                      src={record.logoSrc}
                      width={record.glyph}
                      height={record.glyph}
                      alt=""
                    />
                  </span>
                  <h2 className="int-head__title" id="intDrawerTitle">
                    {record.name}
                  </h2>
                  <span className={`tag int-head__status${record.connected ? ' tag-green' : ''}`}>
                    {record.connected ? 'Connected' : 'Not connected'}
                  </span>
                </div>
                <p className="int-head__sub">{record.tagline}</p>
              </header>

              {record.connected && (
                <section className="int-section">
                  <h3 className="int-section__title">Integration overview</h3>
                  <div className="int-kv-row">
                    <dl className="int-kv">
                      <dt>Last edited by</dt>
                      <dd>{INT_EDITED_BY}</dd>
                    </dl>
                    <dl className="int-kv">
                      <dt>Edited on</dt>
                      <dd>{record.editedOn}</dd>
                    </dl>
                  </div>
                  <details className="int-sync">
                    <summary className="int-sync__summary">
                      <svg className="int-sync__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M16.4 7A7 7 0 0 0 4 8.2" />
                        <path d="M3.6 13A7 7 0 0 0 16 11.8" />
                        <path d="M16.5 3.5V7H13" />
                        <path d="M3.5 16.5V13H7" />
                      </svg>
                      <span>Last sync: {record.syncedAt} · Success</span>
                      <svg className="int-sync__chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 6l4 4 4-4" />
                      </svg>
                    </summary>
                    <div className="int-sync__body">
                      {record.syncLines.map(([label, value]) => (
                        <p className="int-sync__line" key={label}>
                          <span>{label}</span>
                          <span>{value}</span>
                        </p>
                      ))}
                    </div>
                  </details>
                </section>
              )}

              <section className="int-section">
                <h3 className="int-section__title">Setup instructions</h3>
                <div className="int-note">
                  <p className="int-note__title">{record.setupTitle}</p>
                  <p className="int-note__text">{record.setupText}</p>
                  <a className="link-text" role="button" tabIndex={0}>
                    View full setup instructions
                  </a>
                </div>
                <button type="button" className="btn btn-sm int-cert-btn">
                  {record.certLabel}
                </button>
              </section>

              <section className="int-section">
                <h3 className="int-section__title">Authentication settings</h3>
                <div className="int-field">
                  <label className="form-label">Display name</label>
                  <input className="form-input" type="text" defaultValue={record.displayName} />
                </div>
                <div className="int-field">
                  <label className="form-label">{record.selectLabel}</label>
                  <select className="form-input form-select" defaultValue={record.selectOptions[0]}>
                    {record.selectOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="int-field">
                  <label className="form-label">{record.secretLabel}</label>
                  <div className="int-secret">
                    <input
                      className="form-input"
                      type={secretVisible ? 'text' : 'password'}
                      defaultValue={record.connected ? 'e7f4c1d90ab2' : ''}
                      placeholder={`Paste your ${record.secretLabel.toLowerCase()}`}
                    />
                    <button
                      type="button"
                      className="int-secret__reveal"
                      aria-label={`${secretVisible ? 'Hide' : 'Show'} ${record.secretLabel.toLowerCase()}`}
                      onClick={() => setSecretVisible((v) => !v)}
                    >
                      {secretVisible ? (
                        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M2 8s2.4-3.6 6-3.6S14 8 14 8s-2.4 3.6-6 3.6S2 8 2 8Z" />
                          <circle cx={8} cy={8} r={1.6} />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M2 8s2.4-3.6 6-3.6S14 8 14 8s-2.4 3.6-6 3.6S2 8 2 8Z" />
                          <circle cx={8} cy={8} r={1.6} />
                          <path d="M2.5 13.5 13.5 2.5" />
                        </svg>
                      )}
                    </button>
                  </div>
                  <p className="form-hint">{record.secretHint}</p>
                </div>
                <div className="int-field">
                  <label className="form-label">{record.userLabel}</label>
                  <input className="form-input" type="text" defaultValue={record.user} />
                  <p className="form-hint">{record.userHint}</p>
                </div>
              </section>
            </div>

            <footer className="int-drawer__foot">
              {record.connected ? (
                <>
                  <button type="button" className="btn btn-danger" onClick={onDisconnect}>
                    Disconnect
                  </button>
                  <button type="button" className="btn btn-primary">
                    Update
                  </button>
                </>
              ) : (
                <>
                  <button type="button" className="btn btn-outline" onClick={onClose}>
                    Cancel
                  </button>
                  <button type="button" className="btn btn-primary" onClick={onConnect}>
                    Connect
                  </button>
                </>
              )}
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
