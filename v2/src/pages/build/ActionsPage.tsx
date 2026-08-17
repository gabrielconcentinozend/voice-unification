/**
 * Actions, ported from v1/index.html #page-skills-actions (lines 11323–11354).
 * v1 renders a search field plus an Installed/Available tab switch above two
 * panels (`#actionsPanelInstalled`/`#actionsPanelAvailable`) that are populated
 * imperatively with no static markup — reproduced here as a search bar + the
 * shared <TabSwitch>, with a zero-state per panel since v1 has no static rows
 * to port.
 */
import { useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';
import { TabSwitch } from '../../components/TabSwitch';

const VIEW_ITEMS = [
  { label: 'Installed', value: 'installed' },
  { label: 'Available', value: 'available' },
];

export function ActionsPage() {
  const [view, setView] = useState('installed');
  const [query, setQuery] = useState('');

  return (
    <div className="actions-page">
      <StickyHeader pageId="skills-actions" onCtaClick={() => {}} />
      <p className="page-desc">
        Description for &lsquo;actions&rsquo;&hellip;{' '}
        <a href="#" onClick={(e) => e.preventDefault()}>
          Learn about actions
        </a>
      </p>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 16,
        }}
      >
        <TabSwitch label="Action library" items={VIEW_ITEMS} value={view} onChange={setView} />
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            type="search"
            className="form-input"
            placeholder={view === 'installed' ? 'Search installed actions' : 'Search available actions'}
            aria-label="Search actions"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ width: 260 }}
          />
          <button type="button" className="btn btn-outline">
            Create new
          </button>
          <button type="button" className="btn btn-primary">
            Create action
          </button>
        </div>
      </div>

      {view === 'installed' ? (
        <div className="zero-state zero-state--tight">
          <p className="zero-state__title">No actions installed yet</p>
          <p className="zero-state__desc">Install an action from the Available tab, or create your own.</p>
          <div className="zero-state__cta">
            <button type="button" className="btn btn-primary">
              Create action
            </button>
          </div>
        </div>
      ) : (
        <div className="zero-state zero-state--tight">
          <p className="zero-state__title">No available actions match your search</p>
          <p className="zero-state__desc">Try a different name or configuration keyword.</p>
        </div>
      )}
    </div>
  );
}
