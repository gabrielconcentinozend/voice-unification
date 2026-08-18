/**
 * Group Management, ported from v1/index.html #page-settings-groups
 * (line ~11613). A `.list-card` of `.list-item`s, each with a people icon in
 * `.li-icon`, name/description, and a "Manage" action-link.
 */
import { StickyHeader } from '../../nav/StickyHeader';

interface GroupRow {
  name: string;
  desc: string;
  iconBg: string;
  iconFill: string;
}

const GROUP_ROWS: GroupRow[] = [
  { name: 'Customer Support Team', desc: '4 agents, 3 members', iconBg: 'var(--opacity-primary-200)', iconFill: 'var(--fg-primary)' },
  { name: 'Sales Team', desc: '2 agents, 5 members', iconBg: 'var(--royal-100)', iconFill: 'var(--royal-700)' },
];

function GroupIcon({ fill }: { fill: string }) {
  return (
    <svg width={16} height={16} viewBox="0 0 20 20" fill={fill}>
      <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
    </svg>
  );
}

export function GroupsPage() {
  return (
    <div>
      <StickyHeader pageId="settings-groups" onCtaClick={() => {}} />
      <div className="list-card">
        {GROUP_ROWS.map((group) => (
          <div className="list-item" key={group.name}>
            <div className="li-icon" style={{ background: group.iconBg }}>
              <GroupIcon fill={group.iconFill} />
            </div>
            <div className="li-content">
              <div className="li-title">{group.name}</div>
              <div className="li-desc">{group.desc}</div>
            </div>
            <div className="li-meta">
              <a className="action-link">Manage</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
