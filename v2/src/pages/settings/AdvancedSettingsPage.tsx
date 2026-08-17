/**
 * Advanced settings, ported verbatim from v1/index.html #page-settings-advanced
 * (line 11611): five independent toggle rows (API access, Webhook
 * notifications, Debug mode, Data retention, IP allowlisting), each flipping
 * on click just like v1's `onclick="this.classList.toggle('on')"`. Uses
 * existing .card/.toggle-row/.toggle-info/.toggle-title/.toggle-desc/.toggle
 * classes — no page-specific CSS.
 */
import { useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';

interface ToggleRowConfig {
  id: string;
  title: string;
  desc: string;
}

const TOGGLE_ROWS: ToggleRowConfig[] = [
  { id: 'apiAccess', title: 'API access', desc: 'Enable API access for external integrations' },
  { id: 'webhookNotifications', title: 'Webhook notifications', desc: 'Send conversation events to external endpoints' },
  { id: 'debugMode', title: 'Debug mode', desc: 'Enable detailed logging for troubleshooting' },
  {
    id: 'dataRetention',
    title: 'Data retention (90 days)',
    desc: 'Automatically delete conversation data after retention period',
  },
  { id: 'ipAllowlisting', title: 'IP allowlisting', desc: 'Restrict access to specific IP ranges' },
];

const INITIAL_STATE: Record<string, boolean> = {
  apiAccess: true,
  webhookNotifications: true,
  debugMode: false,
  dataRetention: true,
  ipAllowlisting: false,
};

export function AdvancedSettingsPage() {
  const [toggles, setToggles] = useState(INITIAL_STATE);

  const toggle = (id: string) => setToggles((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="advanced-settings-page">
      <StickyHeader pageId="settings-advanced" />
      <p className="page-desc">Configure advanced settings and system preferences.</p>

      <div className="card">
        {TOGGLE_ROWS.map((row) => (
          <div className="toggle-row" key={row.id}>
            <div className="toggle-info">
              <div className="toggle-title">{row.title}</div>
              <div className="toggle-desc">{row.desc}</div>
            </div>
            <div
              className={`toggle${toggles[row.id] ? ' on' : ''}`}
              onClick={() => toggle(row.id)}
              role="switch"
              aria-checked={toggles[row.id]}
              aria-label={row.title}
            >
              <span className="toggle-label toggle-no">Off</span>
              <span className="toggle-label toggle-yes">On</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
