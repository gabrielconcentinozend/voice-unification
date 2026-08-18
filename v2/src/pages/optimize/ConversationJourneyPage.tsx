/**
 * Conversation journey, ported from v1/index.html #page-monitor-journey
 * (lines 10324-10354). A filter bar over a single big Sankey chart image
 * (v1 rendered the diagram as a static illustration, not a live chart, so
 * this stays a static <img> too) plus a single/multi-step conversation
 * switch reusing the shared <TabSwitch>.
 */
import { useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';
import { TabSwitch } from '../../components/TabSwitch';
import { FilterChip } from './FilterChip';
import sankeyChart from './journey-sankey-chart.jpg';
import './monitor-filters.css';
import './ConversationJourneyPage.css';

const CONVERSATION_TYPE_ITEMS = [
  { label: 'Single-step conversations', value: 'single' },
  { label: 'Multi-step conversations', value: 'multi' },
];

export function ConversationJourneyPage() {
  const [conversationType, setConversationType] = useState('single');

  return (
    <div className="journey-page">
      <StickyHeader
        pageId="monitor-journey"
        rightSlot={
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 11, fontWeight: 400, letterSpacing: 0.5, color: 'var(--fg-subtle)' }}>TIMEFRAME</div>
            <div style={{ fontSize: 14, fontWeight: 400, marginTop: 4 }}>
              01/01/2025 – 30/01/2025{' '}
              <svg viewBox="0 0 16 16" width={14} height={14} fill="none" style={{ verticalAlign: 'middle', opacity: 0.5 }} aria-hidden="true">
                <path
                  d="M13.3346 6L9.41553 9.91912C8.63448 10.7002 7.36815 10.7002 6.5871 9.91912L2.66797 6"
                  stroke="currentColor"
                  strokeWidth={1.33333}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        }
      />
      <p className="page-desc">Visualize how conversations flow from first use case through resolution or escalation.</p>

      <div className="filter-bar" style={{ alignItems: 'center' }}>
        <FilterChip label="AI agent" value="All" />
        <FilterChip label="Conversation source" value="AI Agent" />
        <FilterChip label="Channel" value="All" />
        <FilterChip label="Language" value="All" />
        <FilterChip label="First use case identified" value="All" />
        <button className="btn-export-csv">Export CSV</button>
      </div>

      <div className="journey-subhead">
        <p style={{ fontSize: 14, color: 'var(--fg-default)' }}>
          <strong>10,000</strong> conversations triggered one use case
        </p>
        <TabSwitch
          label="Conversation type"
          items={CONVERSATION_TYPE_ITEMS}
          value={conversationType}
          onChange={setConversationType}
        />
      </div>

      <div className="card journey-sankey-card">
        <img
          className="journey-sankey"
          src={sankeyChart}
          alt="Sankey diagram: use cases flow to assisted escalations (40%, 4,000) and automated resolutions (30%, 3,000)"
          width={1024}
          height={665}
          decoding="async"
        />
      </div>
    </div>
  );
}
