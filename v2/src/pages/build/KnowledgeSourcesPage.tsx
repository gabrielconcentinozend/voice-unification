/**
 * Knowledge sources, ported from v1/index.html #page-agentbuilder-knowledge
 * (lines 10509–10714) + its renderers `renderKnowledgeSources`,
 * `renderKnowledgeArticles`, `applyKnowledgeInsights` (index.html ~15890–15948).
 *
 * v1 rewrote #knowledgePanelSources/#knowledgePanelArticles wholesale on every
 * agent switch; here the same three insight donuts / knowledge-card sections /
 * articles table just read `useAgent().profile.knowledge` and re-render.
 *
 * Decorative for this pass (matching v1's own no-op affordances, minus a real
 * modal/drawer implementation):
 *  - "+ Add source" header CTA (openKnowledgeRemoveModal's counterpart never
 *    existed for adding a source in v1 either — it's a bare button there too).
 *  - The "Filter" button next to the search field (v1 wires no filter logic
 *    for this page).
 *  - Each source card's "Edit"/"Refresh" action and the article row's "View"
 *    button (openArticlePreview/openDraftPreview) — no preview drawer for the
 *    first pass.
 * The Articles search field and both Active/Enable toggles ARE interactive
 * (mirroring v1's toggleSwitch(this)), since they're trivial local UI state.
 */
import { useEffect, useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';
import { TabSwitch } from '../../components/TabSwitch';
import { PiDonut } from '../../components/InsightDonut';
import { useAgent } from '../../state/AgentContext';
import type { KnowledgeCard } from '../../state/agentTypes';
import './KnowledgeSourcesPage.css';

type KnowledgeView = 'articles' | 'sources';

/** Labels/info-copy/trend text are static in v1 too — only the donut % and
 * .pi-card__value get rewritten per agent (applyKnowledgeInsights). */
const INSIGHT_META = [
  {
    label: 'Knowledge utilization',
    info: 'Share of your knowledge base cited in agent responses over the last 30 days',
    trendValue: '6%',
    trendNote: 'used in responses',
  },
  {
    label: 'Knowledge freshness',
    info: 'Articles reviewed or updated in the last 90 days',
    trendValue: '4%',
    trendNote: 'reviewed this quarter',
  },
  {
    label: 'Knowledge impact',
    info: 'Conversations where the cited article resolved the customer’s question',
    trendValue: '9%',
    trendNote: 'response accuracy',
  },
];

function InfoIcon() {
  return (
    <svg viewBox="0 0 15 15" width={15} height={15} fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.5 5C8.05228 5 8.5 4.55228 8.5 4C8.5 3.44772 8.05228 3 7.5 3C6.94772 3 6.5 3.44772 6.5 4C6.5 4.55228 6.94772 5 7.5 5ZM7.5 12C7.77614 12 8 11.7761 8 11.5V7C8 6.72386 7.77614 6.5 7.5 6.5C7.22386 6.5 7 6.72386 7 7V11.5C7 11.7761 7.22386 12 7.5 12ZM7.5 15C3.35786 15 0 11.6421 0 7.5C0 3.35786 3.35786 0 7.5 0C11.6421 0 15 3.35786 15 7.5C15 11.6421 11.6421 15 7.5 15ZM7.5 14C11.0899 14 14 11.0899 14 7.5C14 3.91015 11.0899 1 7.5 1C3.91015 1 1 3.91015 1 7.5C1 11.0899 3.91015 14 7.5 14Z"
      />
    </svg>
  );
}

function TrendIcon() {
  return (
    <svg
      className="pi-card__trend-icon"
      viewBox="0 0 24 24"
      width={16}
      height={16}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

/** Mirrors v1's knowledgeSourceLogoHtml(card). */
function KnowledgeSourceIcon({ card }: { card: KnowledgeCard }) {
  if (card.letter) return <span className="knowledge-icon-letter">{card.letter}</span>;
  return <img src={card.logo} className={card.multiply ? 'knowledge-icon-multiply' : undefined} alt="" decoding="async" />;
}

export function KnowledgeSourcesPage() {
  const { profile, selectedAgentId } = useAgent();
  const { knowledge } = profile;
  const [view, setView] = useState<KnowledgeView>('articles');
  const [search, setSearch] = useState('');
  const [articleOn, setArticleOn] = useState<boolean[]>(() => knowledge.articles.map((row) => row[2]));
  const [sourceOn, setSourceOn] = useState<Record<string, boolean>>({});

  // v1 rewrites #knowledgePanelSources/#knowledgePanelArticles wholesale on every
  // agent switch (applyAgentProfile → renderKnowledgeSources/renderKnowledgeArticles);
  // resetting local toggle/search state on selectedAgentId change is the React
  // equivalent of that fresh render.
  useEffect(() => {
    setArticleOn(knowledge.articles.map((row) => row[2]));
    setSourceOn({});
    setSearch('');
  }, [selectedAgentId, knowledge.articles]);

  const query = search.trim().toLowerCase();
  const visibleArticles = knowledge.articles
    .map((row, i) => ({ row, i }))
    .filter(({ row }) => (view === 'articles' ? row[0].toLowerCase().includes(query) : true));

  return (
    <div className="knowledge-page">
      <StickyHeader pageId="agentbuilder-knowledge" onCtaClick={() => {}} />

      <section className="insights-grid insights-grid--3" aria-label="Knowledge insights">
        {knowledge.insights.map((pct, i) => {
          const meta = INSIGHT_META[i];
          if (!meta) return null;
          return (
            <div className="pi-card" key={meta.label}>
              <div className="pi-card__head">
                <span className="pi-card__label">{meta.label}</span>
                <span className="pi-card__info" title={meta.info}>
                  <InfoIcon />
                </span>
              </div>
              <div className="pi-card__metric">
                <PiDonut percent={pct} delayMs={i * 110} />
                <span className="pi-card__value">{pct}%</span>
              </div>
              <div className="pi-card__trend">
                <TrendIcon />
                <span>
                  <span className="pi-card__trend-value">{meta.trendValue}</span>{' '}
                  <span className="pi-card__trend-note">{meta.trendNote}</span>
                </span>
              </div>
            </div>
          );
        })}
      </section>

      <div className="knowledge-stack">
        <div className="view-toolbar-row" data-view-group="knowledge">
          <TabSwitch
            label="Knowledge view"
            items={[
              { label: 'Articles', value: 'articles' },
              { label: 'Sources', value: 'sources' },
            ]}
            value={view}
            onChange={(v) => setView(v as KnowledgeView)}
          />
          <div className="toolbar">
            <div className="search-field">
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M11.5 7a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm-.82 4.74a6 6 0 111.06-1.06l3.04 3.04a.75.75 0 11-1.06 1.06l-3.04-3.04z"
                />
              </svg>
              <input
                placeholder={view === 'articles' ? 'Search by article name' : 'Search by source name'}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button type="button" className="filter-btn">
              Filter
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>
        </div>

        {view === 'articles' ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Article name</th>
                  <th>Source</th>
                  <th className="table-cell--shrink">Active</th>
                  <th className="table-cell--shrink">
                    <span className="visually-hidden">View</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleArticles.map(({ row, i }) => {
                  const [name, source] = row;
                  const on = articleOn[i];
                  return (
                    <tr key={name}>
                      <td>
                        <strong>{name}</strong>
                      </td>
                      <td>{source}</td>
                      <td className="table-cell--shrink">
                        <div
                          className={`toggle${on ? ' on' : ''}`}
                          onClick={() => setArticleOn((prev) => prev.map((v, idx) => (idx === i ? !v : v)))}
                          role="switch"
                          aria-checked={on}
                          aria-label={`Activate ${name}`}
                        >
                          <span className="toggle-label toggle-no">Off</span>
                          <span className="toggle-label toggle-yes">On</span>
                        </div>
                      </td>
                      <td className="table-cell--shrink">
                        <button type="button" className="btn btn-sm btn-view" data-article={name}>
                          View
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {visibleArticles.length === 0 && (
                  <tr>
                    <td colSpan={4} className="knowledge-empty-row">
                      No articles match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ) : (
          knowledge.sections.map((section) => {
            const headingId = `knowledge-src-heading-${section.title.replace(/\s+/g, '-').toLowerCase()}`;
            return (
              <section className="knowledge-section" key={section.title} aria-labelledby={headingId}>
                <h2 className="knowledge-section-title" id={headingId}>
                  {section.title}
                </h2>
                <div className="knowledge-section-cards">
                  {section.cards.map((card) => {
                    const key = `${section.title}:${card.name}`;
                    const on = sourceOn[key] ?? true;
                    return (
                      <div className="knowledge-card" key={key}>
                        <div className="knowledge-icon-box" aria-hidden="true">
                          <KnowledgeSourceIcon card={card} />
                        </div>
                        <div className="knowledge-card-body">
                          <div className="knowledge-card-title">
                            {card.name}
                            {card.tag && <span className="tag knowledge-card-tag">{card.tag}</span>}
                          </div>
                          <div className="knowledge-card-meta">{card.meta}</div>
                        </div>
                        <div className="knowledge-card-aside">
                          <button type="button" className="btn btn-outline btn-sm">
                            {card.action}
                          </button>
                          <div
                            className={`toggle${on ? ' on' : ''}`}
                            onClick={() => setSourceOn((prev) => ({ ...prev, [key]: !on }))}
                            role="switch"
                            aria-checked={on}
                            aria-label={`Enable ${card.name}`}
                          >
                            <span className="toggle-label toggle-no">Off</span>
                            <span className="toggle-label toggle-yes">On</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
