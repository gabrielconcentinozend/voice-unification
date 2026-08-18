/**
 * Uber agent overview ("Agent overview"), ported from v1/index.html
 * #page-agentbuilder-overview (lines 11938–12203). Per-agent landing/hub page:
 * a custom `.ao-header` (not <StickyHeader> — v1 hides `.sticky-page-header`
 * on this page via `.content-inner:has(#page-agentbuilder-overview.active)
 * .sticky-page-header { display:none; }`) followed by an insights row,
 * a details/performance split, automation-potential cards, recommendations,
 * and quick actions.
 *
 * The header title/avatar are a live derivation from the active agent
 * (v1's syncOverviewAgentName()/overviewAgentDisplayName(): strip a trailing
 * " agent" off the label and append " AI Agent overview") rather than an
 * imperative DOM sync. The Agent Insights row reads the active agent's
 * `overview` numbers (v1's `AGENT_CONTENT[agent].overview`); the rest of the
 * page is v1's static demo data.
 */
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAgent } from '../../state/AgentContext';
import { agentContent } from '../../state/agentContent';
import { TabSwitch } from '../../components/TabSwitch';
import './AgentOverviewPage.css';

const PERIOD_ITEMS = [
  { label: '24h', value: '24h' },
  { label: '7D', value: '7D' },
  { label: '30D', value: '30D' },
  { label: 'YTD', value: 'YTD' },
];

function InfoIcon() {
  return (
    <svg className="ao-metric-card__info" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx={8} cy={8} r={7} stroke="currentColor" strokeWidth={1.5} />
      <path d="M8 7v4" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      <circle cx={8} cy={5} r={0.75} fill="currentColor" />
    </svg>
  );
}

function DeltaIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="2,11 6,7 9,10 14,4" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 4l4 4-4 4" />
    </svg>
  );
}

export function AgentOverviewPage() {
  const { selectedAgent, selectedAgentId } = useAgent();
  const { overview } = agentContent(selectedAgentId);
  const [period, setPeriod] = useState('30D');
  const navigate = useNavigate();

  // v1's overviewAgentDisplayName(): opt.label.replace(/\s+agent$/i, '')
  const displayName = selectedAgent.label.replace(/\s+agent$/i, '');
  const headerTitle = `${displayName} AI Agent overview`;

  return (
    <div className="ao-page">
      <header className="ao-header">
        <div className="ao-header__brand">
          <img className="ao-header__avatar" src={selectedAgent.iconSrc} alt="" />
          <h1 className="ao-header__title">{headerTitle}</h1>
        </div>
        <button type="button" className="ao-header__menu" aria-label="More options">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <circle cx={8} cy={3} r={1.5} />
            <circle cx={8} cy={8} r={1.5} />
            <circle cx={8} cy={13} r={1.5} />
          </svg>
        </button>
      </header>

      <section className="ao-section" aria-labelledby="ao-insights-heading">
        <div className="ao-section-head">
          <h2 className="ao-section-head__title" id="ao-insights-heading">
            Agent Insights
          </h2>
          <div className="ao-section-head__actions">
            <a href="#" className="ao-section-head__link" onClick={(e) => { e.preventDefault(); navigate('/optimize/performance'); }}>
              View all analytics
            </a>
            <TabSwitch label="Time period" items={PERIOD_ITEMS} value={period} onChange={setPeriod} />
          </div>
        </div>
        <div className="ao-metrics-row">
          <div className="ao-metric-card">
            <div className="ao-metric-card__head">
              <span className="ao-metric-card__label">Automated resolutions (AR)</span>
              <InfoIcon />
            </div>
            <div className="ao-metric-card__value-row">
              <span className="ao-metric-card__value">{overview.ar}</span>
              <span className="ao-metric-card__delta">
                <DeltaIcon />
                3.2%
              </span>
            </div>
          </div>
          <div className="ao-metric-card">
            <div className="ao-metric-card__head">
              <span className="ao-metric-card__label">Escalations</span>
              <InfoIcon />
            </div>
            <div className="ao-metric-card__value-row">
              <span className="ao-metric-card__value">{overview.escalations}</span>
              <span className="ao-metric-card__delta ao-metric-card__delta--down">
                <DeltaIcon />
                1.2%
              </span>
            </div>
          </div>
          <div className="ao-metric-card">
            <div className="ao-metric-card__head">
              <span className="ao-metric-card__label">Total Conversations</span>
              <InfoIcon />
            </div>
            <div className="ao-metric-card__value-row">
              <span className="ao-metric-card__value">{overview.conversations}</span>
              <span className="ao-metric-card__delta">
                <DeltaIcon />
                6.5%
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="ao-split">
        <div className="ao-split__col">
          <section className="ao-panel" aria-labelledby="ao-details-heading">
            <h3 className="ao-panel__title" id="ao-details-heading">
              Agent Details
            </h3>
            <div className="ao-panel__card">
              <div className="ao-detail-row">
                <div className="ao-detail-row__left">
                  <span className="ao-status-tag">
                    <span className="ao-status-tag__dot" aria-hidden="true" />
                    Active
                  </span>
                  <span className="ao-type-tag">
                    <span className="ao-type-tag__icon" aria-hidden="true">
                      <svg viewBox="0 0 16 16" fill="none">
                        <path
                          d="M13 2H3a1 1 0 00-1 1v8l2-2h9a1 1 0 001-1V3a1 1 0 00-1-1z"
                          stroke="currentColor"
                          strokeWidth={1.2}
                        />
                      </svg>
                    </span>
                    Messaging
                  </span>
                </div>
                <button type="button" className="ao-detail-btn">
                  Manage
                  <ChevronRight />
                </button>
              </div>
              <div className="ao-detail-divider" />
              <div className="ao-detail-row">
                <div className="ao-channels">
                  <span className="ao-channels__icon">
                    <img src="/assets/overview/channel-ios.svg" alt="" />
                  </span>
                  <span className="ao-channels__icon">
                    <img src="/assets/overview/channel-web.svg" alt="" />
                  </span>
                  <span className="ao-channels__icon">
                    <img src="/assets/overview/channel-whatsapp.svg" alt="" />
                  </span>
                  <span className="ao-channels__icon">
                    <img src="/assets/overview/channel-messenger.svg" alt="" />
                  </span>
                </div>
                <button type="button" className="ao-detail-btn" onClick={() => navigate('/launch/channels/messaging/settings')}>
                  Manage channels
                  <ChevronRight />
                </button>
              </div>
              <div className="ao-detail-divider" />
              <div className="ao-detail-row">
                <div className="ao-tov">
                  <span className="ao-tov__avatar">
                    <img src="/assets/overview/tov-emoji.svg" alt="" />
                  </span>
                  <span className="ao-tov__label">Professional</span>
                </div>
                <button type="button" className="ao-detail-btn" onClick={() => navigate('/build/persona')}>
                  Tone of voice
                  <ChevronRight />
                </button>
              </div>
            </div>
          </section>
        </div>
        <div className="ao-split__col">
          <section className="ao-panel" aria-labelledby="ao-performance-heading">
            <h3 className="ao-panel__title" id="ao-performance-heading">
              Performance
            </h3>
            <div className="ao-panel__card ao-chart-wrap">
              <div className="ao-chart-area">
                <div className="ao-chart-y">
                  <span>1.5k</span>
                  <span>1.0k</span>
                  <span>0.5k</span>
                  <span>0</span>
                </div>
                <div className="ao-chart-main">
                  <div className="ao-chart-grid-line" />
                  <div className="ao-chart-grid-line" />
                  <div className="ao-chart-grid-line" />
                  <div className="ao-chart-grid-line" />
                  <div className="ao-chart-grid-line" />
                  <div className="ao-chart-lines">
                    <svg
                      className="ao-chart-svg"
                      viewBox="0 0 383.001 136"
                      preserveAspectRatio="none"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <line x1={236} y1={0} x2={236} y2={136} stroke="#2F3130" strokeDasharray="4 4" />
                      <path
                        d="M1.50041 91L93.5101 58L187.82 76.5L284.89 43L381.5 59.5"
                        stroke="#8B8E89"
                        strokeWidth={3}
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d="M1.50041 42L93.5101 25L187.82 36.5L284.89 23L381.5 38.5"
                        stroke="#8D59B1"
                        strokeWidth={3}
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                    <div className="ao-chart-dots">
                      <button type="button" className="ao-chart-point" aria-label="May 18, 2026: 82% AR, 256 conversations">
                        <span className="ao-chart-dot ao-chart-dot--ar" aria-hidden="true" />
                        <span className="ao-chart-dot ao-chart-dot--conv" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="ao-chart-tooltip" role="tooltip">
                    <p className="ao-chart-tooltip__date">May 18, 2026</p>
                    <div className="ao-chart-tooltip__items">
                      <div className="ao-chart-tooltip__item">
                        <span className="ao-chart-tooltip__swatch ao-chart-tooltip__swatch--ar" />
                        <span className="ao-chart-tooltip__val">82%</span>
                        <span className="ao-chart-tooltip__lbl">AR</span>
                      </div>
                      <div className="ao-chart-tooltip__item">
                        <span className="ao-chart-tooltip__swatch ao-chart-tooltip__swatch--conv" />
                        <span className="ao-chart-tooltip__val">256</span>
                        <span className="ao-chart-tooltip__lbl">Conversations</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ao-chart-y ao-chart-y--right">
                  <span>100%</span>
                  <span>80%</span>
                  <span>60%</span>
                  <span>40%</span>
                </div>
              </div>
              <div className="ao-chart-x">
                <span>1 May</span>
                <span>8 May</span>
                <span>15 May</span>
                <span>22 May</span>
                <span>29 May</span>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="ao-section" aria-labelledby="ao-auto-heading">
        <h2 className="ao-section-head__title" id="ao-auto-heading">
          Automation potential
        </h2>
        <div className="ao-auto-grid">
          <div className="ao-auto-card">
            <p className="ao-auto-card__eyebrow">Up to</p>
            <p className="ao-auto-card__value">82%</p>
            <p className="ao-auto-card__label">Automation potential</p>
            <InfoIcon />
          </div>
          <div className="ao-auto-card">
            <p className="ao-auto-card__eyebrow">Up to</p>
            <p className="ao-auto-card__value">6,346</p>
            <p className="ao-auto-card__label">Automated conversations</p>
            <InfoIcon />
          </div>
          <div className="ao-auto-card">
            <p className="ao-auto-card__eyebrow">Currently</p>
            <p className="ao-auto-card__value">3,280</p>
            <p className="ao-auto-card__label">Conversations covered by knowledge</p>
            <InfoIcon />
          </div>
        </div>
      </section>

      <section className="ab-ov-rec-section" aria-labelledby="ab-ov-rec-heading">
        <div className="ab-ov-rec-head">
          <h2 className="ab-ov-rec-h2" id="ab-ov-rec-heading">
            Your recommendations
          </h2>
          <a href="#" className="ab-ov-anchor" onClick={(e) => e.preventDefault()}>
            View all
          </a>
        </div>
        <div className="ab-ov-rec-list">
          <div className="ab-ov-rec-row">
            <div className="ab-ov-rec-main">
              <div className="ab-ov-rec-text">
                <p className="ab-ov-rec-title">New automation topics identified</p>
                <p className="ab-ov-rec-desc">Increase automation by 28% this quarter by addressing these topics</p>
              </div>
              <div className="ab-ov-rec-tags">
                <span className="ab-ov-tag ab-ov-tag--article">
                  <img src="/assets/overview/tag-article.svg" alt="" aria-hidden="true" />
                  Article
                </span>
                <span className="ab-ov-tag ab-ov-tag--opt">Optimization</span>
              </div>
            </div>
            <button type="button" className="ov-start-btn">
              Start task ›
            </button>
          </div>
          <div className="ab-ov-rec-row">
            <div className="ab-ov-rec-main">
              <div className="ab-ov-rec-text">
                <p className="ab-ov-rec-title">Automate multi-step processes</p>
                <p className="ab-ov-rec-desc">Create repeatable procedures or scripted dialogues for complex cases.</p>
              </div>
              <div className="ab-ov-rec-tags">
                <span className="ab-ov-tag ab-ov-tag--proc">
                  <img src="/assets/overview/tag-procedure.svg" alt="" aria-hidden="true" />
                  Procedure
                </span>
                <span className="ab-ov-tag ab-ov-tag--opt">Optimization</span>
              </div>
            </div>
            <button type="button" className="ov-start-btn" onClick={() => navigate('/build/procedures')}>
              Start task ›
            </button>
          </div>
          <div className="ab-ov-rec-row">
            <div className="ab-ov-rec-main">
              <div className="ab-ov-rec-text">
                <p className="ab-ov-rec-title">Add Instructions</p>
                <p className="ab-ov-rec-desc">Instruct your AI agent to follow specific rules when responding.</p>
              </div>
              <div className="ab-ov-rec-tags">
                <span className="ab-ov-tag ab-ov-tag--inst">
                  <img src="/assets/overview/tag-instructions.svg" alt="" aria-hidden="true" />
                  Instructions
                </span>
                <span className="ab-ov-tag ab-ov-tag--opt">Optimization</span>
              </div>
            </div>
            <button type="button" className="ov-start-btn" onClick={() => navigate('/build/guidance')}>
              Start task ›
            </button>
          </div>
        </div>
      </section>

      <section className="ab-ov-quick-section" aria-labelledby="ab-ov-quick-heading">
        <h2 className="ab-ov-quick-h2" id="ab-ov-quick-heading">
          Quick actions
        </h2>
        <div className="ab-ov-action-cards">
          <div className="ab-ov-action-card">
            <div className="ab-ov-action-icon-wrap" aria-hidden="true">
              <img src="/assets/overview/book-open-icon.svg" alt="" width={16} height={16} />
            </div>
            <div className="ab-ov-action-body">
              <p className="ab-ov-action-title">Add new article</p>
              <p className="ab-ov-action-desc">6 knowledge gaps have been identified</p>
            </div>
            <a href="#" className="link-text" onClick={(e) => { e.preventDefault(); navigate('/build/knowledge'); }}>
              Go to knowledge builder
            </a>
          </div>
          <div className="ab-ov-action-card">
            <div className="ab-ov-action-icon-wrap" aria-hidden="true">
              <svg width={16} height={16} viewBox="8 7 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M19.0374 9.52174C19.0374 8.12902 20.1483 7 21.5187 7C22.8891 7 24 8.12902 24 9.52174C24 10.9145 22.8891 12.0435 21.5187 12.0435C20.1483 12.0435 19.0374 10.9145 19.0374 9.52174Z"
                  fill="#293239"
                />
                <path
                  d="M13.3899 13.1672C12.7206 12.5488 12.2466 12.3964 11.8529 12.5298C11.7132 12.5771 11.5459 12.7158 11.383 13.06C11.2212 13.4016 11.1059 13.8613 11.0303 14.3841C10.8984 15.2952 10.9044 16.2553 10.9081 16.8496C10.9087 16.9371 10.9092 17.0169 10.9092 17.0872C10.9092 17.4714 10.6027 17.7829 10.2247 17.7829C9.84667 17.7829 9.54021 17.4714 9.54021 17.0872C9.54021 17.0259 9.53969 16.9533 9.5391 16.8708C9.53492 16.2864 9.52722 15.2087 9.67584 14.1817C9.76062 13.5957 9.90196 12.9793 10.1493 12.4568C10.3955 11.9369 10.7897 11.4234 11.42 11.2099C12.5664 10.8215 13.5684 11.4518 14.3108 12.1377C14.8964 12.6787 15.4674 13.3941 15.9774 14.033C16.1228 14.2151 16.2632 14.391 16.3976 14.5549C16.5603 14.7533 16.7195 14.9526 16.8768 15.1494C17.3747 15.7725 17.8527 16.3705 18.3536 16.8333C19.0229 17.4518 19.4969 17.6041 19.8906 17.4707C20.0616 17.4128 20.2253 17.2736 20.3757 16.9919C20.5295 16.7039 20.6413 16.3155 20.7153 15.8642C20.8444 15.0768 20.839 14.2414 20.8354 13.6737C20.8348 13.588 20.8343 13.5074 20.8343 13.435C20.8343 13.0508 21.1408 12.7394 21.5188 12.7394C21.8969 12.7394 22.2033 13.0508 22.2033 13.435C22.2033 13.497 22.2039 13.5689 22.2045 13.6493C22.2087 14.2069 22.2161 15.1754 22.0657 16.0929C21.9792 16.6198 21.8344 17.1771 21.579 17.6554C21.3204 18.1399 20.9226 18.5877 20.3235 18.7906C19.1771 19.179 18.1751 18.5488 17.4327 17.8628C16.8471 17.3218 16.2761 16.6064 15.7661 15.9676C15.6207 15.7854 15.4803 15.6095 15.3459 15.4456C15.1832 15.2472 15.0239 15.0478 14.8666 14.851C14.3687 14.2279 13.8909 13.63 13.3899 13.1672Z"
                  fill="#293239"
                />
                <path d="M12.4492 18.4783H8V23H12.4492V18.4783Z" fill="#293239" />
              </svg>
            </div>
            <div className="ab-ov-action-body">
              <p className="ab-ov-action-title">Add procedures</p>
              <p className="ab-ov-action-desc">New procedure gaps found</p>
            </div>
            <a href="#" className="link-text" onClick={(e) => { e.preventDefault(); navigate('/build/procedures'); }}>
              Add procedures
            </a>
          </div>
          <div className="ab-ov-action-card">
            <div className="ab-ov-action-icon-wrap" aria-hidden="true">
              <svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M5.52.359A.5.5 0 0 1 6 0h4a.5.5 0 0 1 .474.658L8.694 6H12.5a.5.5 0 0 1 .395.807l-7 9a.5.5 0 0 1-.873-.454L6.823 9.5H3.5a.5.5 0 0 1-.48-.641l2.5-8.5z"
                  fill="#293239"
                />
              </svg>
            </div>
            <div className="ab-ov-action-body">
              <p className="ab-ov-action-title">Add actions</p>
              <p className="ab-ov-action-desc">New action flows available in library</p>
            </div>
            <a href="#" className="link-text" onClick={(e) => { e.preventDefault(); navigate('/build/actions'); }}>
              Go to action flows
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
