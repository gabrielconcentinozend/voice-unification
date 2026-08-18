/**
 * General settings, ported from v1/index.html #page-settings-general
 * (lines 11575–11605), reproduced with existing global classes
 * (.toolbar/.search-field). v1's "Labs mode" toggle card is left out for now.
 */
import { useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';

export function GeneralSettingsPage() {
  const [query, setQuery] = useState('');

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

    </div>
  );
}
