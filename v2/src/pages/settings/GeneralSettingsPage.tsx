/**
 * General settings, ported from v1/index.html #page-settings-general
 * (lines 11575–11605): a search toolbar plus a single "Labs mode" toggle
 * card. Reproduced with existing global classes (.toolbar/.search-field/
 * .card/.toggle) — no page-specific CSS needed.
 */
import { useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';

export function GeneralSettingsPage() {
  const [query, setQuery] = useState('');
  const [labsOn, setLabsOn] = useState(true);

  return (
    <div className="general-settings-page">
      <StickyHeader pageId="settings-general" />
      <p className="page-desc">
        Description for &lsquo;settings&rsquo;...{' '}
        <a href="#" onClick={(e) => e.preventDefault()}>
          Learn about settings
        </a>
      </p>

      <div className="toolbar">
        <label className="search-field">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M11.5 7a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm-.82 4.74a6 6 0 111.06-1.06l3.04 3.04a.75.75 0 11-1.06 1.06l-3.04-3.04z"
              clipRule="evenodd"
            />
          </svg>
          <input
            type="search"
            placeholder="Search by name or configuration"
            aria-label="Search by name or configuration"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      <h2 className="section-title" style={{ marginBottom: 12 }}>
        Labs mode
      </h2>
      <div className="card" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        <div
          aria-hidden="true"
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            background: 'var(--tag-neutral-bg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <svg width={12} height={14} viewBox="0 0 12 14" fill="none">
            <path
              d="M1.25082 9.1764L1.94104 9.64196C1.94266 9.64371 1.9459 9.64546 1.94752 9.64721L2.15329 9.78722L2.15815 9.79247C2.62149 10.0819 3.14757 10.2335 3.68279 10.2318C4.41028 10.2318 5.09563 9.95699 5.64327 9.46518C6.39194 8.78704 7.338 8.41582 8.31504 8.4168C9.16242 8.4168 9.97092 8.69159 10.6579 9.19565L10.7859 9.28316L8.97771 4.22503V1.18665H10.0066C10.0779 1.18665 10.1362 1.12364 10.1362 1.04663V0.140017C10.1362 0.0630079 10.0779 0 10.0066 0H1.99289C1.9216 0 1.86327 0.0630079 1.86327 0.140017V1.04838C1.86327 1.12539 1.9216 1.1884 1.99289 1.1884H3.02174V4.22678L1.25082 9.1764ZM6.6462 5.6217C7.00265 5.6217 7.29267 5.93499 7.29267 6.32004C7.29267 6.70509 7.00265 7.01838 6.6462 7.01838C6.28975 7.01838 5.99972 6.70509 5.99972 6.32004C5.99972 5.93499 6.28975 5.6217 6.6462 5.6217ZM11.9298 12.4808L11.4453 11.1261L10.0568 10.1898L10.0552 10.1915C10.0438 10.1828 10.0309 10.174 10.0195 10.1653L9.88828 10.0778L9.88342 10.0725C9.41356 9.76622 8.87402 9.60345 8.3118 9.60345C7.58431 9.60345 6.89895 9.87823 6.35132 10.37C5.60265 11.0482 4.65659 11.4194 3.67955 11.4184C2.82083 11.4184 2.00261 11.1366 1.31077 10.6203L0.842521 10.3035L0.0696701 12.4808C0.0243036 12.6103 0 12.7468 0 12.8834C0 13.4994 0.463387 14 1.03371 14H10.9641C11.0921 14 11.2185 13.9737 11.3368 13.9247C11.4638 13.8724 11.5799 13.7935 11.6786 13.6924C11.7772 13.5914 11.8563 13.4703 11.9115 13.3361C11.9666 13.2019 11.9966 13.0572 11.9997 12.9104C12.0029 12.7636 11.9791 12.6176 11.9298 12.4808Z"
              fill="#0C0C0D"
              fillOpacity={0.8}
            />
          </svg>
        </div>
        <div style={{ flex: 1 }}>
          <p className="page-desc" style={{ marginBottom: 12 }}>
            Labs mode gives you access to the latest features. However as they are new, they can also be unstable.
            If you would like to help us shape the future of AI agents and test new features, turn it on below.
          </p>
          <div
            className={`toggle${labsOn ? ' on' : ''}`}
            onClick={() => setLabsOn((v) => !v)}
            role="switch"
            aria-checked={labsOn}
            aria-label="Labs mode"
          >
            <span className="toggle-label toggle-no">Off</span>
            <span className="toggle-label toggle-yes">On</span>
          </div>
        </div>
      </div>
    </div>
  );
}
