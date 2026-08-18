/**
 * Automation opportunities, ported from v1/index.html #page-monitor-automation
 * (lines 11837–11936). Three metric cards (potential-overview donut, ready
 * today, unlockable) plus an Opportunities section that flips between
 * procedure and knowledge-gap tables, each grouped by topic.
 *
 * The potential/ready/unlockable numbers and both opportunity tables come from
 * the active agent's content (state/agentContent.ts, v1's
 * `AGENT_CONTENT[agent].automation`/`.opportunities`, index.html ~19780–19915).
 */
import { useEffect, useRef, useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';
import { TabSwitch } from '../../components/TabSwitch';
import { DataTable, type DataTableColumn, type DataTableRow } from '../../components/DataTable';
import { useAgent } from '../../state/AgentContext';
import { agentContent, type ImpactLevel, type OpportunityGroup } from '../../state/agentContent';
import './AutomationOpportunitiesPage.css';

type OppKind = 'article' | 'procedure';

const IMPACT_LABELS: Record<ImpactLevel, string> = { high: 'High', med: 'Medium', low: 'Low' };

const DONUT_R = 50;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_R;

function usesReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={12} cy={12} r={10} />
      <line x1={12} y1={16} x2={12} y2={12} />
      <line x1={12} y1={8} x2={12.01} y2={8} />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1={5} y1={12} x2={19} y2={12} />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 16 16" width={14} height={14} fill="currentColor" aria-hidden="true">
      <path d="M8 3.3c0-.3-.3-.6-.6-.6s-.6.3-.6.6c-.2 1.6-.6 2.7-1.4 3.4-.7.7-1.8 1.2-3.4 1.4-.3 0-.6.3-.6.6s.3.6.6.6c1.6.2 2.7.7 3.4 1.4.7.7 1.2 1.8 1.4 3.4 0 .3.3.6.6.6s.6-.3.6-.6c.1-1.6.6-2.7 1.3-3.5.7-.7 1.8-1.2 3.4-1.3.3 0 .6-.3.6-.6s-.3-.6-.6-.6c-1.6-.1-2.7-.6-3.4-1.4-.7-.7-1.2-1.8-1.3-3.4z" />
    </svg>
  );
}

function KebabIcon() {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} fill="currentColor" aria-hidden="true">
      <path d="M8 4a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM8 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM8 16a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
    </svg>
  );
}

function PotentialDonut({ percent }: { percent: number }) {
  const arcRef = useRef<SVGCircleElement>(null);
  const clamped = Math.min(100, Math.max(0, percent));
  const target = `${(clamped / 100) * DONUT_CIRCUMFERENCE} ${DONUT_CIRCUMFERENCE}`;

  useEffect(() => {
    const arc = arcRef.current;
    if (!arc) return;
    if (usesReducedMotion()) {
      arc.style.strokeDasharray = target;
      return;
    }
    arc.style.transition = 'none';
    arc.style.strokeDasharray = `0 ${DONUT_CIRCUMFERENCE}`;
    void arc.getBoundingClientRect();
    arc.style.transition = 'stroke-dasharray 1.4s var(--ease-soft)';
    arc.style.strokeDasharray = target;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return (
    <div className="ap-donut" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <circle className="ap-donut-track" cx={60} cy={60} r={DONUT_R} />
        <circle ref={arcRef} className="ap-donut-arc" cx={60} cy={60} r={DONUT_R} strokeDashoffset={0} />
      </svg>
      <div className="ap-donut-center">
        <div className="ap-donut-pct-line">
          <span className="ap-donut-pct-num">{clamped}</span>
          <span className="ap-donut-pct-suffix">%</span>
        </div>
        <span className="ap-donut-sub">tickets</span>
      </div>
    </div>
  );
}

function opportunityColumns(kind: OppKind): DataTableColumn[] {
  return [
    { id: 'name', label: 'Opportunity', width: '38%' },
    { id: 'conversations', label: 'Conversations', width: '20%' },
    { id: 'impact', label: 'Impact', width: '18%', nowrap: true },
    { id: 'potential', label: 'Potential AR', width: '24%' },
    /* Fits the Generate pill, the kebab and the row inset */
    {
      id: 'actions',
      label: <span className="visually-hidden">Actions</span>,
      width: kind === 'procedure' ? '248px' : '224px',
      nowrap: true,
    },
  ];
}

function opportunityRows(groups: OpportunityGroup[], kind: OppKind): DataTableRow[] {
  const kindLabel = kind === 'procedure' ? 'procedure' : 'article';
  return groups.flatMap((group) => [
    { group: <span className="ap-opp-group-name">{group.topic}</span> },
    ...group.items.map((item) => ({
      name: <span className="ap-opp-name" title={item.name}>{item.name}</span>,
      conversations: item.conversations,
      impact: (
        <span className="ap-opp-impact">
          <span className={`ap-opp-ring ap-opp-ring--${item.impact}`} aria-hidden="true" />
          {IMPACT_LABELS[item.impact]}
        </span>
      ),
      potential: item.potential,
      actions: (
        <span className="sd-actions-inner">
          <button type="button" className="btn btn-sm btn-view btn-generate">
            <SparkleIcon />
            <span className="btn__label">Generate {kindLabel}</span>
          </button>
          <button type="button" className="more-btn" aria-label="Row actions">
            <KebabIcon />
          </button>
        </span>
      ),
    })),
  ]);
}

export function AutomationOpportunitiesPage() {
  const { selectedAgentId } = useAgent();
  const { automation, opportunities } = agentContent(selectedAgentId);
  const [oppTab, setOppTab] = useState<'procedures' | 'knowledge'>('procedures');

  return (
    <div className="ap-page">
      <StickyHeader pageId="monitor-automation" />
      <p className="ap-desc">
        Get a clear view of the automation you can achieve by connecting your AI agent to knowledge and closing
        knowledge gaps. This is just the starting point — your total automation potential across all capabilities
        is even greater.
      </p>
      <div className="ap-stack">
        <div className="ap-metrics-grid">
          <div className="ap-metric-card">
            <div className="ap-card-head">
              <div className="ap-card-illu" aria-hidden="true">
                <img src="/assets/potential-icon.svg" width={32} height={32} alt="" />
              </div>
              <div className="ap-card-head-title">Potential overview</div>
              <button type="button" className="ap-info-btn" aria-label="About potential overview">
                <InfoIcon />
              </button>
            </div>
            <div className="ap-donut-row">
              <PotentialDonut percent={automation.potential} />
              <div className="ap-legend">
                <div className="ap-legend-item">
                  <span className="ap-legend-dot ap-legend-dot--on" /> ready to automate
                </div>
                <div className="ap-legend-item">
                  <span className="ap-legend-dot ap-legend-dot--off" /> not ready yet
                </div>
              </div>
            </div>
          </div>

          <div className="ap-metric-card ap-metric-card--tight">
            <div className="ap-card-head">
              <div className="ap-card-illu" aria-hidden="true">
                <img src="/assets/readytoday-icon.svg" width={32} height={32} alt="" />
              </div>
              <div className="ap-card-head-title">Ready today</div>
              <button type="button" className="ap-info-btn" aria-label="About ready today">
                <InfoIcon />
              </button>
            </div>
            <div>
              <div className="ap-stat-line">
                <span className="ap-display-num">{automation.ready}</span>
                <span className="ap-stat-unit">tickets</span>
              </div>
              <p className="ap-metric-blurb">Intent coverage is 100% matched with current knowledge base.</p>
              <a className="ap-anchor" href="#" onClick={(e) => e.preventDefault()}>
                Automate now
                <ArrowRightIcon />
              </a>
            </div>
          </div>

          <div className="ap-metric-card ap-metric-card--tight">
            <div className="ap-card-head">
              <div className="ap-card-illu" aria-hidden="true">
                <img src="/assets/unlockable-icon.svg" width={32} height={32} alt="" />
              </div>
              <div className="ap-card-head-title">Unlockable</div>
              <button type="button" className="ap-info-btn" aria-label="About unlockable">
                <InfoIcon />
              </button>
            </div>
            <div>
              <div className="ap-stat-line">
                <span className="ap-display-num">{automation.unlockable}</span>
                <span className="ap-stat-unit">tickets</span>
              </div>
              <p className="ap-metric-blurb">High automation potential with minor knowledge gap resolution.</p>
              <button type="button" className="ap-anchor">
                View knowledge gaps
              </button>
            </div>
          </div>
        </div>

        <section className="ap-gaps-section" aria-labelledby="ap-gaps-heading">
          <div>
            <h2 className="ap-gaps-title" id="ap-gaps-heading">
              Opportunities
            </h2>
            <p className="ap-gaps-desc">
              Find common topics customers talk about and see if they can be handled automatically. You can explore
              each topic for deeper insights.
            </p>
          </div>
          <div className="ap-opp-tabs">
            <TabSwitch
              label="Opportunity type"
              items={[
                { label: 'Procedures', value: 'procedures' },
                { label: 'Knowledge', value: 'knowledge' },
              ]}
              value={oppTab}
              onChange={(value) => setOppTab(value as 'procedures' | 'knowledge')}
            />
          </div>

          {oppTab === 'procedures' ? (
            <div role="tabpanel" aria-label="Procedures">
              <DataTable
                columns={opportunityColumns('procedure')}
                rows={opportunityRows(opportunities.procedures, 'procedure')}
                options={{ wrapClassName: 'ap-opp-table', caption: 'Procedure opportunities by topic' }}
              />
              <div className="ap-gap-more-row">
                <button type="button" className="btn btn-basic">
                  View 2 more
                </button>
              </div>
            </div>
          ) : (
            <div role="tabpanel" aria-label="Knowledge">
              <DataTable
                columns={opportunityColumns('article')}
                rows={opportunityRows(opportunities.knowledge, 'article')}
                options={{ wrapClassName: 'ap-opp-table', caption: 'Knowledge opportunities by topic' }}
              />
              <div className="ap-gap-more-row">
                <button type="button" className="btn btn-basic">
                  View 3 more
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
