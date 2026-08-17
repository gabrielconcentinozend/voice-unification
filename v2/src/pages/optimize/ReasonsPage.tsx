/**
 * Topics (the monitor-reasons variant), ported from v1/index.html
 * #page-monitor-reasons (lines 10356-10401). Distinct from monitor-topics:
 * this page leads with an in-progress-conversations toggle and a content-gap
 * promo banner, then a use-case performance table with channel pills and
 * coverage/resolution trend arrows.
 */
import { useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';
import { DataTable, type DataTableColumn, type DataTableRow } from '../../components/DataTable';
import { FilterChip } from './FilterChip';
import './monitor-filters.css';
import './ReasonsPage.css';

interface UseCaseRow {
  useCase: string;
  agent: string;
  channel: 'Messaging' | 'Voice' | 'Email';
  coverage: string;
  coverageCount: string;
  resolved: string;
  resolvedCount: string;
  trend: 'up' | 'down';
  escalated: string;
}

const CHANNEL_PILL_CLASS: Record<UseCaseRow['channel'], string> = {
  Messaging: 'ch-pill-msg',
  Voice: 'ch-pill-voice',
  Email: 'ch-pill-email',
};

const USE_CASE_ROWS: UseCaseRow[] = [
  { useCase: 'I want to speak with an agent', agent: 'Orion Helper agent', channel: 'Messaging', coverage: '5%', coverageCount: '3,424', resolved: '65%', resolvedCount: '2,225', trend: 'down', escalated: '15%' },
  { useCase: 'Inappropriate content', agent: 'Luna Guide agent', channel: 'Voice', coverage: '12%', coverageCount: '1,102', resolved: '34%', resolvedCount: '18,551', trend: 'up', escalated: '43%' },
  { useCase: 'Technical support', agent: 'Atlas Advisor agent', channel: 'Email', coverage: '8%', coverageCount: '2,890', resolved: '71%', resolvedCount: '4,120', trend: 'up', escalated: '22%' },
  { useCase: 'Order status', agent: 'Orion Helper agent', channel: 'Messaging', coverage: '18%', coverageCount: '5,200', resolved: '82%', resolvedCount: '8,440', trend: 'up', escalated: '11%' },
  { useCase: 'Billing & payments', agent: 'Luna Guide agent', channel: 'Email', coverage: '6%', coverageCount: '980', resolved: '48%', resolvedCount: '1,200', trend: 'down', escalated: '31%' },
];

const USE_CASE_COLUMNS: DataTableColumn[] = [
  { id: 'useCase', label: 'Use case' },
  { id: 'agent', label: 'AI agent' },
  { id: 'channel', label: 'Channel' },
  { id: 'coverage', label: 'Coverage' },
  { id: 'resolved', label: 'Automated resolutions' },
  { id: 'escalated', label: 'Escalated %' },
];

const USE_CASE_TABLE_ROWS: DataTableRow[] = USE_CASE_ROWS.map((row) => ({
  useCase: <strong>{row.useCase}</strong>,
  agent: row.agent,
  channel: <span className={`tag ${CHANNEL_PILL_CLASS[row.channel]}`}>{row.channel}</span>,
  coverage: (
    <>
      {row.coverage} <span style={{ color: 'var(--fg-subtle)' }}>({row.coverageCount})</span>
    </>
  ),
  resolved: (
    <>
      {row.resolved} <span style={{ color: 'var(--fg-subtle)' }}>({row.resolvedCount})</span>{' '}
      <span className={row.trend === 'up' ? 'trend-up' : 'trend-down'}>{row.trend === 'up' ? '↑' : '↓'}</span>
    </>
  ),
  escalated: row.escalated,
}));

export function ReasonsPage() {
  const [inProgressOn, setInProgressOn] = useState(true);

  return (
    <div className="reasons-page">
      <StickyHeader pageId="monitor-reasons" />
      <p className="page-desc">Track AI agent performance and discover ways to optimize automation. Data refreshes every hour.</p>

      <div className="cr-toggle-banner">
        <div
          className={`toggle${inProgressOn ? ' on' : ''}`}
          onClick={() => setInProgressOn((v) => !v)}
          role="switch"
          aria-checked={inProgressOn}
        >
          <span className="toggle-label toggle-no">Off</span>
          <span className="toggle-label toggle-yes">On</span>
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 400 }}>Show data for in-progress conversations</div>
          <div style={{ fontSize: 12, color: 'var(--fg-subtle)', marginTop: 4 }}>
            Email conversations may take longer to evaluate — toggling this on includes them in coverage metrics.
          </div>
        </div>
      </div>

      <div className="cr-promo-banner">
        <div className="ui-promo-banner__lead">
          <div className="ui-promo-banner__illu" aria-hidden="true">
            <svg width={18} height={18} viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path
                d="M8 0L0 4.66667L8 9.33333L14.6667 5.44467V10.3333H16V4.66667L8 0ZM2.666 7.66V10.6667C3.28662 11.495 4.09177 12.1673 5.01756 12.6302C5.94334 13.0931 6.96427 13.3339 7.99933 13.3333C9.0345 13.334 10.0556 13.0933 10.9815 12.6304C11.9074 12.1675 12.7126 11.4951 13.3333 10.6667V7.66067L8 10.772L2.666 7.66Z"
                fill="#293239"
              />
            </svg>
          </div>
          <div className="cr-promo-text">
            <div className="ui-promo-banner__title cr-promo-title">Uncover content gaps with tailored suggestions</div>
            <p className="ui-promo-banner__desc cr-promo-desc">
              Review AI-generated use case suggestions to improve knowledge coverage and automation.
            </p>
          </div>
        </div>
        <button type="button" className="btn btn-outline btn-sm">
          Use case suggestions
        </button>
      </div>

      <div style={{ fontSize: 14, fontWeight: 400, marginBottom: 12 }}>Use case performance</div>

      <div className="filter-bar" style={{ alignItems: 'center' }}>
        <FilterChip label="AI agent" value="All" />
        <FilterChip label="Conversation source" value="AI Agent" />
        <FilterChip label="Channel" value="All" />
        <FilterChip label="Reply type" value="All" />
        <FilterChip label="Use case" value="All" />
        <FilterChip label="Language" value="All" />
        <button className="btn-export-csv">Export CSV</button>
      </div>

      <DataTable columns={USE_CASE_COLUMNS} rows={USE_CASE_TABLE_ROWS} options={{ caption: 'Use case performance' }} />
    </div>
  );
}
