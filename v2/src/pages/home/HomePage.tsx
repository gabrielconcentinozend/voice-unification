/**
 * Home dashboard, ported from v1/index.html #page-home (lines 9693–9788).
 * Account-insight cards (insight rings + trend), a recommendations banner,
 * and the AI agents table grouped by brand and filterable via BrandFilter.
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StickyHeader } from '../../nav/StickyHeader';
import { TabSwitch } from '../../components/TabSwitch';
import { InsightRing } from '../../components/InsightDonut';
import { BrandFilter } from '../../components/BrandFilter';
import { DataTable, type DataTableColumn, type DataTableRow } from '../../components/DataTable';
import { useAgent } from '../../state/AgentContext';

const PERIOD_ITEMS = [
  { label: '24h', value: '24h' },
  { label: '7D', value: '7D' },
  { label: '30D', value: '30D' },
  { label: 'YTD', value: 'YTD' },
];

interface AgentRow {
  agentId: string;
  brand: string;
  brandLabel: string;
  name: string;
  iconSrc: string;
  type: string;
  health: { label: string; tone: 'good' | 'insights' | 'attention' };
  ar: string;
  conversations: string;
  badge: number;
}

const AGENT_ROWS: AgentRow[] = [
  { agentId: 'uber', brand: 'uber', brandLabel: 'Uber', name: 'Uber agent', iconSrc: '/assets/uber.png', type: 'CX', health: { label: 'Good', tone: 'good' }, ar: '42%', conversations: '1,620', badge: 3 },
  { agentId: 'driver', brand: 'uber', brandLabel: 'Uber', name: 'Uberites agent', iconSrc: '/assets/uber-driver.png', type: 'ES', health: { label: 'New insights', tone: 'insights' }, ar: '40%', conversations: '17,620', badge: 5 },
  { agentId: 'uber-eats', brand: 'uber-eats', brandLabel: 'Uber Eats', name: 'Uber Eats agent', iconSrc: '/assets/uber-eats.png', type: 'CX', health: { label: 'New insights', tone: 'insights' }, ar: '55%', conversations: '8,450', badge: 4 },
  { agentId: 'uber-freight', brand: 'uber-freight', brandLabel: 'Uber Freight', name: 'Uber Freight agent', iconSrc: '/assets/uber-freight.png', type: 'CX', health: { label: 'Good', tone: 'good' }, ar: '61%', conversations: '4,180', badge: 3 },
  { agentId: 'uber-fleet', brand: 'uber-fleet', brandLabel: 'Uber Fleet', name: 'Uber Fleet agent', iconSrc: '/assets/uber-fleet.png', type: 'CX', health: { label: 'New insights', tone: 'insights' }, ar: '49%', conversations: '3,510', badge: 1 },
];

const AGENT_COLUMNS: DataTableColumn[] = [
  { id: 'name', label: 'Name', width: '240px' },
  { id: 'type', label: 'Type', width: '120px' },
  { id: 'health', label: 'Health', width: '180px' },
  { id: 'ar', label: 'AR', width: '140px' },
  { id: 'conversations', label: 'Conversations', width: '180px' },
  { id: 'insights', label: 'Insights', width: '80px', shrink: true },
  { id: 'overflow', label: '', width: '40px', shrink: true },
];

export function HomePage() {
  const [period, setPeriod] = useState('30D');
  const { brandFilter } = useAgent();
  const { setSelectedAgentId } = useAgent();
  const navigate = useNavigate();

  const enterAgent = (agentId: string) => {
    setSelectedAgentId(agentId);
    navigate('/optimize/agent-overview');
  };

  const brandsInOrder = Array.from(new Set(AGENT_ROWS.map((r) => r.brand))).filter(
    (brand) => brandFilter === 'all' || brand === brandFilter,
  );

  const rows: DataTableRow[] = brandsInOrder.flatMap((brand) => {
    const brandRows = AGENT_ROWS.filter((r) => r.brand === brand);
    const groupRow: DataTableRow = { group: brandRows[0].brandLabel };
    const dataRows: DataTableRow[] = brandRows.map((row) => ({
      name: (
        <div className="agent-cell">
          <div className="agent-icon">
            <img src={row.iconSrc} alt="Agent" />
          </div>
          <div>
            <div className="agent-name">{row.name}</div>
            <div className="agent-brand">Messaging</div>
          </div>
        </div>
      ),
      type: <span className="type-tag">{row.type}</span>,
      health: (
        <span className={`status-tag ${row.health.tone}`}>
          <span className="dot" />
          {row.health.label}
        </span>
      ),
      ar: row.ar,
      conversations: row.conversations,
      insights: (
        <div className="action-cell">
          <button type="button" className="btn-view-count" onClick={(e) => { e.stopPropagation(); enterAgent(row.agentId); }}>
            View<span className="btn-view-count__badge">{row.badge}</span>
          </button>
        </div>
      ),
      overflow: (
        <button type="button" className="overflow-btn" onClick={(e) => e.stopPropagation()} aria-label="More actions">
          <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.5 2.5C9.5 3.32843 8.82843 4 8 4C7.17157 4 6.5 3.32843 6.5 2.5C6.5 1.67157 7.17157 1 8 1C8.82843 1 9.5 1.67157 9.5 2.5ZM9.5 8C9.5 8.82843 8.82843 9.5 8 9.5C7.17157 9.5 6.5 8.82843 6.5 8C6.5 7.17157 7.17157 6.5 8 6.5C8.82843 6.5 9.5 7.17157 9.5 8ZM9.5 13.5C9.5 14.3284 8.82843 15 8 15C7.17157 15 6.5 14.3284 6.5 13.5C6.5 12.6716 7.17157 12 8 12C8.82843 12 9.5 12.6716 9.5 13.5Z"
              fill="#5C6970"
            />
          </svg>
        </button>
      ),
      __agentId: row.agentId,
    }));
    return [groupRow, ...dataRows];
  });

  return (
    <div>
      <StickyHeader pageId="home" />

      <div className="section-row">
        <span className="section-title">Account insights</span>
        <TabSwitch label="Time period" items={PERIOD_ITEMS} value={period} onChange={setPeriod} />
      </div>
      <div className="card-grid" style={{ margin: '16px 0 8px' }}>
        <div className="card">
          <div className="stat-label">
            Automated resolutions (AR)
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <circle cx={12} cy={12} r={10} />
              <line x1={12} y1={16} x2={12} y2={12} />
              <line x1={12} y1={8} x2={12.01} y2={8} />
            </svg>
          </div>
          <div className="stat-row">
            <InsightRing percent={63} />
            <div className="stat-value">63%</div>
          </div>
          <div className="stat-change">
            <svg viewBox="0 0 16 16" fill="none" stroke="var(--green-700)" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
              <polyline points="1,13 5,9 8,12 15,4" />
              <polyline points="10,4 15,4 15,9" />
            </svg>
            <span className="val">25%</span>
            <span className="lbl">from last month</span>
          </div>
        </div>
        <div className="card">
          <div className="stat-label">
            Escalations
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <circle cx={12} cy={12} r={10} />
              <line x1={12} y1={16} x2={12} y2={12} />
              <line x1={12} y1={8} x2={12.01} y2={8} />
            </svg>
          </div>
          <div className="stat-row">
            <InsightRing percent={18} tone="yellow" />
            <div className="stat-value">18%</div>
          </div>
          <div className="stat-change">
            <svg viewBox="0 0 16 16" fill="none" stroke="var(--red-700)" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
              <polyline points="1,4 6,9 9,6 15,13" />
              <polyline points="10,13 15,13 15,8" />
            </svg>
            <span className="val">7%</span>
            <span className="lbl">from last month</span>
          </div>
        </div>
        <div className="card">
          <div className="stat-label">
            Conversations
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <circle cx={12} cy={12} r={10} />
              <line x1={12} y1={16} x2={12} y2={12} />
              <line x1={12} y1={8} x2={12.01} y2={8} />
            </svg>
          </div>
          <div className="stat-value">32,260</div>
          <div className="stat-change">
            <svg viewBox="0 0 16 16" fill="none" stroke="var(--green-700)" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
              <polyline points="1,13 5,9 8,12 15,4" />
              <polyline points="10,4 15,4 15,9" />
            </svg>
            <span className="val">15%</span>
            <span className="lbl">from last month</span>
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'right', marginBottom: 24 }}>
        <a className="link-text">View all analytics</a>
      </div>

      <div className="recommendations-banner">
        <div className="recommendations-banner__icon" aria-hidden="true">
          <svg className="recommendations-banner__icon-arrow" width={18} height={18} viewBox="0 0 18 18" fill="none">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M17.4375 3.375C17.7136 3.375 17.9433 3.57398 17.9909 3.83639L18 3.9375V8.4375C18 8.90523 17.4722 9.15503 17.1137 8.89815L17.0398 8.83525L15.5858 7.38113L10.9205 12.0455C10.515 12.451 9.87682 12.4822 9.43549 12.1391L9.32951 12.0455L6.75 9.46687L1.9205 14.2955C1.51495 14.701 0.876816 14.7322 0.435488 14.3891L0.329505 14.2955C-0.0760396 13.89 -0.107235 13.2518 0.235918 12.8105L0.329505 12.7045L5.95451 7.0795C6.36005 6.67396 6.99818 6.64276 7.43951 6.98592L7.54549 7.0795L10.125 9.65813L13.9939 5.78925L12.5398 4.33525C12.209 4.00452 12.4056 3.45467 12.8407 3.38282L12.9375 3.375H17.4375Z"
              fill="#293239"
            />
          </svg>
        </div>
        <div className="recommendations-banner__content">
          <span className="recommendations-banner__title">Achieve an automation rate of up to 80%</span>
          <span className="recommendations-banner__desc">View and complete your recommended next steps.</span>
        </div>
        <div className="recommendations-banner__arrow">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M7.5 5l5 5-5 5" />
          </svg>
        </div>
      </div>

      <div className="section-row">
        <span className="section-title">AI agents</span>
        <div className="toolbar" style={{ marginBottom: 0 }}>
          <BrandFilter />
          <div className="search-field">
            <svg viewBox="0 0 16 16" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M11.5 7a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm-.82 4.74a6 6 0 111.06-1.06l3.04 3.04a.75.75 0 11-1.06 1.06l-3.04-3.04z"
                clipRule="evenodd"
              />
            </svg>
            <input placeholder="Search" />
          </div>
        </div>
      </div>

      <DataTable
        columns={AGENT_COLUMNS}
        rows={rows}
        options={{ clickable: true, wrapClassName: '', caption: 'AI agents' }}
        onRowClick={(row) => {
          const agentId = (row as Record<string, unknown>).__agentId;
          if (typeof agentId === 'string') enterAgent(agentId);
        }}
      />
    </div>
  );
}
