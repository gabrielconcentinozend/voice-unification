/**
 * Conversation logs, ported from v1/index.html #page-monitor-logs (lines
 * 9994–10324) plus its behavior in `monitorLogsToggleRailTool` /
 * `monitorLogsResetContextPanel` / `selectLogsChannel` / `syncLogsThreadTitle`
 * (lines ~14992–15318). A three-pane layout: a ticket list (`.cl-list-panel`),
 * a transcript (`.cl-detail-main`), and a right-hand context rail
 * (`.cl-context-rail`) whose three icon buttons (info / actions / bot) toggle
 * a slide-out panel (`.cl-context-panel`) — only one tool is shown at a
 * time, and clicking the active tool's button again closes the panel.
 *
 * v1's rows/transcript are a fixed static sample (not driven by the selected
 * ticket) — selecting a row only re-points the thread heading at that row's
 * title, per v1's `syncLogsThreadTitle`. This port keeps that behavior:
 * `selectedId` drives the heading and row highlight, but `THREAD_MESSAGES`
 * is one canned transcript reused for every row, exactly as in v1.
 *
 * Not reproduced: v1 also collapsed the left Subnav
 * (`document.body.classList.add('logs-shell-compact')`) while the context
 * panel was open. Wiring that needs a hook into nav/AppShell.tsx, which is
 * out of scope for this page-only port — see MonitorLogsPage.css's top
 * comment.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';
import './MonitorLogsPage.css';

type Channel = 'all' | 'messaging' | 'email' | 'voice';
type ContextTool = 'info' | 'actions' | 'bot';

const CTX_TITLES: Record<ContextTool, string> = {
  info: 'Bot message overview',
  actions: 'Automations',
  bot: 'AI agent details',
};

interface LogRow {
  id: string;
  channel: Channel;
  title: string;
  emoji: string | null;
  snippet: string;
  status: 'progress' | 'resolved' | 'escalated';
  statusLabel: string;
  ticketId: string;
  time: string;
}

const ROWS: LogRow[] = [
  { id: 't1', channel: 'messaging', title: 'Quality concerns', emoji: '😐', snippet: 'Received reports of inconsistent quality in the latest batch of bars.', status: 'progress', statusLabel: 'In progress', ticketId: '#6357', time: 'Today 16:23' },
  { id: 't2', channel: 'messaging', title: 'Cancelling my order', emoji: null, snippet: 'hello, i would like to cancel my order', status: 'resolved', statusLabel: 'Resolved', ticketId: '#1135', time: 'Mar 23, 14:14' },
  { id: 't3', channel: 'email', title: 'Quality concerns', emoji: null, snippet: 'Received reports of inconsistent quality in the latest batch of bars.', status: 'escalated', statusLabel: 'Escalated', ticketId: '#6357', time: 'Mar 23, 10:01' },
  { id: 't4', channel: 'email', title: 'Late delivery', emoji: null, snippet: 'Shipment was scheduled to arrive yesterday, but it is still in transit.', status: 'resolved', statusLabel: 'Resolved', ticketId: '#1135', time: 'Mar 01, 23:44' },
  { id: 't5', channel: 'messaging', title: 'Too many notifications', emoji: '😍', snippet: 'There seems to be a huuuuuuuuge problem with', status: 'progress', statusLabel: 'In progress', ticketId: '#6357', time: 'Feb 27, 10:51' },
  { id: 't6', channel: 'voice', title: 'Missing product', emoji: '😍', snippet: 'There seems to be a huuuuuuuuge problem with', status: 'progress', statusLabel: 'In progress', ticketId: '#2576', time: 'Jan 16, 20:11' },
];

const ACTION_ITEMS: { icon: 'flag' | 'doc'; label: string }[] = [
  { icon: 'flag', label: 'Urgency escalated: Compliance risk detected' },
  { icon: 'doc', label: 'SLA timer adjusted: Priority response' },
  { icon: 'flag', label: 'Step-by-step generation triggered' },
  { icon: 'doc', label: 'Screenshots generation queued' },
  { icon: 'doc', label: 'Compliance tag added' },
  { icon: 'flag', label: 'Follow-up reminder set: 24h' },
];

function ActionIcon({ kind }: { kind: 'flag' | 'doc' }) {
  if (kind === 'flag') {
    return (
      <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
        <path d="M7.5 1L3 7h3l-1 4 5.5-7H7l.5-3z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <path d="M2 2h8v8H2V2zm1 7h6V3H3v6zm1-4h4v1H4V5zm0 2h3v1H4V7z" />
    </svg>
  );
}

function VisitorAvatar() {
  return (
    <div className="cl-vis-av" aria-hidden="true">
      <svg viewBox="0 0 12 12" fill="currentColor">
        <path d="M6 6a2.5 2.5 0 100-5 2.5 2.5 0 000 5zm0 1.5c-2.1 0-4 1.05-4 2.6V11h8V10.1c0-1.55-1.9-2.6-4-2.6z" />
      </svg>
    </div>
  );
}

function AgentAvatar() {
  return (
    <div className="cl-agent-av" aria-hidden="true">
      <img src="/assets/logo-zendesk.svg" alt="" width={24} height={24} decoding="async" />
    </div>
  );
}

export function MonitorLogsPage() {
  const [channel, setChannel] = useState<Channel>('all');
  const [selectedId, setSelectedId] = useState('t2');
  const [ctxOpen, setCtxOpen] = useState(false);
  const [ctxTool, setCtxTool] = useState<ContextTool | null>(null);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [actionsCollapsed, setActionsCollapsed] = useState(false);

  const visibleRows = ROWS.filter((row) => channel === 'all' || row.channel === channel);

  // Mirrors v1's selectLogsChannel: if the selected row is filtered out by
  // the channel switch, fall back to the first visible row.
  useEffect(() => {
    if (!visibleRows.some((row) => row.id === selectedId) && visibleRows[0]) {
      setSelectedId(visibleRows[0].id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [channel]);

  const selectedRow = visibleRows.find((row) => row.id === selectedId) ?? visibleRows[0];
  const threadTitle = selectedRow?.title ?? 'Conversation';

  function toggleRailTool(tool: ContextTool) {
    if (ctxOpen && ctxTool === tool) {
      setCtxOpen(false);
      setCtxTool(null);
      return;
    }
    setCtxOpen(true);
    setCtxTool(tool);
  }

  function toggleSection(key: string) {
    setCollapsedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div className={`monitor-logs-page${ctxOpen ? ' cl-context-panel-open' : ''}`}>
      <StickyHeader pageId="monitor-logs" activeTab={channel} onTabSelect={(value) => setChannel(value as Channel)} />

      <div className="cl-panels">
        <div className="cl-list-panel">
          <div className="cl-list-head">
            <div className="cl-list-filters">
              <button type="button" className="cl-pill-btn">
                <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                  <path d="M1 2h10v1.5H1V2zm2 3h6v1.5H3V5zm-2 3h10v1.5H1V8zm2 3h4V9.5H3V11z" />
                </svg>
                Filter
              </button>
              <button type="button" className="cl-pill-btn">
                <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                  <path d="M6 1a5 5 0 100 10A5 5 0 006 1zm0 1a4 4 0 110 8 4 4 0 010-8zm-.25 1.1h.5v2.75l2.05 1.2-.25.43L5.75 5.9V2.1z" />
                </svg>
                Last 7 days
              </button>
              <button type="button" className="cl-pill-btn cl-pill-btn--icon" title="More options" aria-label="More options">
                <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                  <path d="M6 3a1.25 1.25 0 110-2.5A1.25 1.25 0 016 3zm0 4.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zM6 12a1.25 1.25 0 110-2.5A1.25 1.25 0 016 12z" />
                </svg>
              </button>
            </div>
            <p className="cl-list-count">
              {visibleRows.length} {visibleRows.length === 1 ? 'ticket' : 'tickets'}
            </p>
          </div>
          <div className="cl-list-scroll" role="listbox" aria-label="Tickets">
            {visibleRows.map((row, i) => (
              <div className={`cl-row-wrap${i === visibleRows.length - 1 ? ' is-last' : ''}`} key={row.id}>
                <div
                  className={`cl-row-card${row.id === selectedId ? ' is-selected' : ''}`}
                  role="option"
                  tabIndex={row.id === selectedId ? 0 : -1}
                  aria-selected={row.id === selectedId}
                  onClick={() => setSelectedId(row.id)}
                >
                  <div className="cl-row-top">
                    <h3 className="cl-row-title">{row.title}</h3>
                    {row.emoji ? (
                      <span className="cl-row-emoji" aria-hidden="true">{row.emoji}</span>
                    ) : (
                      <span className="cl-row-emoji cl-row-emoji--spacer" aria-hidden="true">·</span>
                    )}
                  </div>
                  <p className="cl-row-snippet">{row.snippet}</p>
                  <div className="cl-row-foot">
                    <div className="cl-ticket-meta">
                      <span className={`cl-status-dot cl-status-dot--${row.status}`} aria-hidden="true" />
                      <span className="cl-status-label">{row.statusLabel}</span>
                      <span className="cl-ticket-sep" aria-hidden="true">·</span>
                      <span className="cl-ticket-id">{row.ticketId}</span>
                    </div>
                    <span className="cl-row-time">{row.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cl-detail-stack">
          <div className="cl-detail-main">
            <header className="cl-pane-head">
              <h2>{threadTitle}</h2>
            </header>
            <div className="cl-thread">
              <div className="cl-thread-inner">
                <div className="cl-msg cl-msg--visitor">
                  <VisitorAvatar />
                  <div className="cl-msg-body">
                    <div className="cl-msg-meta">
                      <span className="cl-msg-actor">Visitor</span>
                      <time dateTime="2025-03-03T21:22">Mar 03, 09:22 PM</time>
                    </div>
                    <div className="cl-bubble cl-bubble--visitor">hello, i would like to cancel my order</div>
                  </div>
                </div>

                <div className="cl-msg cl-msg--agent">
                  <div className="cl-msg-body cl-msg-body--end">
                    <div className="cl-msg-meta">
                      <span className="cl-msg-actor">AI agent</span>
                      <time dateTime="2025-03-03T23:27">Mar 03, 11:27 PM</time>
                    </div>
                    <div className="cl-bubble cl-bubble--agent">
                      I can help you with that, as far as I understand you want to cancel your order, is that correct?
                    </div>
                  </div>
                  <AgentAvatar />
                </div>

                <div className="cl-msg cl-msg--visitor">
                  <VisitorAvatar />
                  <div className="cl-msg-body">
                    <div className="cl-msg-meta">
                      <span className="cl-msg-actor">Visitor</span>
                      <time>Today 08:23 AM</time>
                    </div>
                    <div className="cl-bubble cl-bubble--visitor">yes thats correct</div>
                  </div>
                </div>

                <div className="cl-msg cl-msg--agent">
                  <div className="cl-msg-body cl-msg-body--end">
                    <div className="cl-msg-meta">
                      <span className="cl-msg-actor">AI agent</span>
                      <time>Today 09:12 AM</time>
                    </div>
                    <div className="cl-bubble cl-bubble--agent">Please provide your username</div>
                  </div>
                  <AgentAvatar />
                </div>

                <div className={`cl-actionacc cl-actionacc--indent${actionsCollapsed ? ' is-collapsed' : ''}`}>
                  <button
                    type="button"
                    className="cl-actionacc__trigger"
                    aria-expanded={!actionsCollapsed}
                    onClick={() => setActionsCollapsed((v) => !v)}
                  >
                    <svg className="cl-actionacc__chev" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <path d="M4.22 6.22a.75.75 0 011.06 0L8 8.94l2.72-2.72a.75.75 0 111.06 1.06l-3.25 3.25a.75.75 0 01-1.06 0L4.22 7.28a.75.75 0 010-1.06z" />
                    </svg>
                    <span className="cl-actionacc__label">6 actions</span>
                    <span className="cl-actionacc__time">Today 09:12 AM</span>
                  </button>
                  <div className="cl-actionacc__body">
                    {ACTION_ITEMS.map((item) => (
                      <div className="cl-action-item" key={item.label}>
                        <ActionIcon kind={item.icon} />
                        {item.label}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="cl-msg cl-msg--visitor">
                  <VisitorAvatar />
                  <div className="cl-msg-body">
                    <div className="cl-msg-meta">
                      <span className="cl-msg-actor">Visitor</span>
                      <time>Today 09:13</time>
                    </div>
                    <div className="cl-bubble cl-bubble--visitor">username386902</div>
                  </div>
                </div>

                <div className="cl-msg cl-msg--agent">
                  <div className="cl-msg-body cl-msg-body--end">
                    <div className="cl-msg-meta">
                      <span className="cl-msg-actor">AI agent</span>
                      <time>Today 09:14</time>
                    </div>
                    <div className="cl-bubble cl-bubble--agent-success">Your order has been successfully canceled.</div>
                  </div>
                  <AgentAvatar />
                </div>
              </div>
            </div>
          </div>

          <aside className="cl-context-panel" aria-hidden={!ctxOpen}>
            <div className="cl-context-panel-inner">
              <header className="cl-ctx-panel-head">
                <h2>{ctxTool ? CTX_TITLES[ctxTool] : CTX_TITLES.info}</h2>
              </header>
              <div className="cl-ctx-panel-scroll">
                <div className={`cl-ctx-pane${ctxTool === 'info' ? ' is-visible' : ''}`} aria-hidden={ctxTool !== 'info'}>
                  <section className={`cl-ctx-section${collapsedSections.details ? ' is-collapsed' : ''}`}>
                    <button
                      type="button"
                      className="cl-ctx-section__trigger"
                      aria-expanded={!collapsedSections.details}
                      onClick={() => toggleSection('details')}
                    >
                      <span>Details</span>
                      <svg className="cl-ctx-section__chev" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path d="M4.22 6.22a.75.75 0 011.06 0L8 8.94l2.72-2.72a.75.75 0 111.06 1.06l-3.25 3.25a.75.75 0 01-1.06 0L4.22 7.28a.75.75 0 010-1.06z" />
                      </svg>
                    </button>
                    <div className="cl-ctx-section__body">
                      <dl className="cl-ctx-kv">
                        <dt>AI agent Thinks</dt>
                        <dd>User is greeting</dd>
                      </dl>
                      <dl className="cl-ctx-kv">
                        <dt>Raw response</dt>
                        <dd>Hello, how can I help you?</dd>
                      </dl>
                    </div>
                  </section>
                  <section className={`cl-ctx-section${collapsedSections.instructions ? ' is-collapsed' : ''}`}>
                    <button
                      type="button"
                      className="cl-ctx-section__trigger"
                      aria-expanded={!collapsedSections.instructions}
                      onClick={() => toggleSection('instructions')}
                    >
                      <span>Active Instructions</span>
                      <svg className="cl-ctx-section__chev" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path d="M4.22 6.22a.75.75 0 011.06 0L8 8.94l2.72-2.72a.75.75 0 111.06 1.06l-3.25 3.25a.75.75 0 01-1.06 0L4.22 7.28a.75.75 0 010-1.06z" />
                      </svg>
                    </button>
                    <div className="cl-ctx-section__body">
                      <dl className="cl-ctx-kv">
                        <dt>FIFA brand name</dt>
                        <dd>Always say FIFA World Cup 2026™ instead of FIFA World Cup.</dd>
                      </dl>
                      <dl className="cl-ctx-kv">
                        <dt>No summarization</dt>
                        <dd>Keep it as close as possible to the source article without any summarization or making conclusions.</dd>
                      </dl>
                      <dl className="cl-ctx-kv">
                        <dt>Safe Travels</dt>
                        <dd>
                          Never say &quot;safe travels&quot; to the customer. Instead replace the word &quot;safe&quot; with
                          something more joyful such as &quot;happy&quot;, &quot;enjoy&quot;, &quot;good&quot; or something
                          appropriate to match the customer&apos;s tone and context of the conversation.
                        </dd>
                      </dl>
                      <button type="button" className="cl-ctx-linklike">Show less</button>
                    </div>
                  </section>
                </div>
                <div className={`cl-ctx-pane${ctxTool === 'actions' ? ' is-visible' : ''}`} aria-hidden={ctxTool !== 'actions'}>
                  <p className="cl-ctx-placeholder">Automation runs and step outputs for this message would appear here.</p>
                </div>
                <div className={`cl-ctx-pane${ctxTool === 'bot' ? ' is-visible' : ''}`} aria-hidden={ctxTool !== 'bot'}>
                  <p className="cl-ctx-placeholder">Model configuration, tools, and agent state for this turn would appear here.</p>
                </div>
              </div>
            </div>
          </aside>

          <aside className="cl-context-rail" aria-label="Conversation tools">
            <RailButton
              tool="info"
              active={ctxOpen && ctxTool === 'info'}
              title="Information"
              onClick={() => toggleRailTool('info')}
            >
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <g clipPath="url(#cl-rail-info-clip)">
                  <path
                    d="M16.0013 19.3337V16.0004M16.0013 12.667H16.0086M24.3346 16.0003C24.3346 20.6027 20.6037 24.3337 16.0013 24.3337C11.3989 24.3337 7.66797 20.6027 7.66797 16.0003C7.66797 11.398 11.3989 7.66699 16.0013 7.66699C20.6037 7.66699 24.3346 11.398 24.3346 16.0003Z"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="cl-rail-info-clip">
                    <rect width="20" height="20" fill="white" transform="translate(6 6)" />
                  </clipPath>
                </defs>
              </svg>
            </RailButton>
            <RailButton
              tool="actions"
              active={ctxOpen && ctxTool === 'actions'}
              title="Automations"
              onClick={() => toggleRailTool('actions')}
            >
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path
                  d="M9.42734 16.2303L13.1773 8.73033C13.2479 8.58917 13.3922 8.5 13.55 8.5H20.2649C20.5888 8.5 20.7888 8.85332 20.6222 9.13104L18.8795 12.0356C18.7128 12.3133 18.9129 12.6667 19.2367 12.6667H23.2398C23.6228 12.6667 23.8029 13.1398 23.517 13.3945L12.1484 23.5196C11.831 23.8023 11.3438 23.4842 11.4749 23.08L13.324 17.3785C13.4113 17.1094 13.2106 16.8333 12.9277 16.8333H9.80002C9.49027 16.8333 9.28882 16.5074 9.42734 16.2303Z"
                  stroke="currentColor"
                  strokeWidth={1.33}
                  strokeLinejoin="round"
                />
              </svg>
            </RailButton>
            <RailButton
              tool="bot"
              active={ctxOpen && ctxTool === 'bot'}
              title="AI agent details"
              onClick={() => toggleRailTool('bot')}
            >
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path
                  d="M13.4987 14.3333C13.4987 14.5635 13.3121 14.75 13.082 14.75C12.8519 14.75 12.6654 14.5635 12.6654 14.3333M13.4987 14.3333C13.4987 14.1032 13.3121 13.9167 13.082 13.9167C12.8519 13.9167 12.6654 14.1032 12.6654 14.3333M13.4987 14.3333H12.6654M19.332 14.3333C19.332 14.5635 19.1455 14.75 18.9154 14.75C18.6852 14.75 18.4987 14.5635 18.4987 14.3333M19.332 14.3333C19.332 14.1032 19.1455 13.9167 18.9154 13.9167C18.6852 13.9167 18.4987 14.1032 18.4987 14.3333M19.332 14.3333H18.4987M15.9987 10.1667V8.5M8.91536 13.5C8.45513 13.5 8.08203 13.8731 8.08203 14.3333C8.08203 14.7936 8.45513 15.1667 8.91536 15.1667M23.082 13.5C23.5423 13.5 23.9154 13.8731 23.9154 14.3333C23.9154 14.7936 23.5423 15.1667 23.082 15.1667M14.332 18.0833H17.6654M8.91536 19.3333V11.8333C8.91536 10.9129 9.66156 10.1667 10.582 10.1667H21.4154C22.3358 10.1667 23.082 10.9129 23.082 11.8333V19.3333C23.082 20.714 21.9627 21.8333 20.582 21.8333H11.4154C10.0347 21.8333 8.91536 20.714 8.91536 19.3333Z"
                  stroke="currentColor"
                  strokeWidth={1.33333}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </RailButton>
          </aside>
        </div>
      </div>
    </div>
  );
}

function RailButton({
  tool,
  active,
  title,
  onClick,
  children,
}: {
  tool: ContextTool;
  active: boolean;
  title: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={`cl-rail-btn${active ? ' is-active' : ''}`}
      data-cl-tool={tool}
      title={title}
      aria-label={title}
      aria-pressed={active}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
