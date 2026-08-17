/**
 * Topics, ported from v1/index.html #page-monitor-topics (lines 10403–10503):
 * an overview stat card-grid, a top/bottom topic leaderboard, a filter
 * toolbar and the full topic breakdown table.
 *
 * Row/metric data below is v1's `AGENT_CONTENT.default.topics` (index.html
 * ~19781–19800) — v2 has no per-agent content store yet for this page, so
 * it's inlined here the same way HomePage inlines its own row data.
 */
import { useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';
import { DataTable, type DataTableColumn, type DataTableRow } from '../../components/DataTable';
import './TopicsPage.css';

interface TopicRow {
  name: string;
  path: string;
  tickets: string;
  share: string;
  ticketsChange: string;
  ticketsBaseline: string;
  ticketsFavourable: boolean;
  frt: string;
  frtChange: string;
  frtBaseline: string;
  frtFavourable: boolean;
}

const TOPICS_TOTAL = '462';

const TOPIC_ROWS: TopicRow[] = [
  { name: 'New Fraudulent Charge Claims', path: 'Disputes - Unauthorized Activity', tickets: '366', share: '5.18%', ticketsChange: '-42.7%', ticketsBaseline: '639', ticketsFavourable: true, frt: '68', frtChange: '-67.4%', frtBaseline: '208.6', frtFavourable: true },
  { name: 'Incoming Call Details Inquiry Or Confirmation', path: 'Communications - Inbound Calls', tickets: '357', share: '5.05%', ticketsChange: '-47.8%', ticketsBaseline: '684', ticketsFavourable: true, frt: '9', frtChange: '-33.1%', frtBaseline: '13.5', frtFavourable: true },
  { name: 'Suspended User Uploaded Verification Documents', path: 'Identity Verification - Document Review', tickets: '350', share: '4.95%', ticketsChange: '-59.1%', ticketsBaseline: '856', ticketsFavourable: true, frt: '17', frtChange: '-32.5%', frtBaseline: '25.2', frtFavourable: true },
  { name: 'Provide Documentation To Unlock Checking Account', path: 'Identity Verification - Account Unlock', tickets: '281', share: '3.98%', ticketsChange: '-44.8%', ticketsBaseline: '509', ticketsFavourable: true, frt: '3', frtChange: '+41.2%', frtBaseline: '2.1', frtFavourable: false },
  { name: 'Assistance Needed For Account Verification', path: 'Identity Verification - General', tickets: '239', share: '3.38%', ticketsChange: '-51.6%', ticketsBaseline: '494', ticketsFavourable: true, frt: '27', frtChange: '-27.7%', frtBaseline: '37.4', frtFavourable: true },
  { name: 'Amazon Connect Call Details Or Attributes', path: 'Communications - Call Metadata', tickets: '201', share: '2.84%', ticketsChange: '-42.7%', ticketsBaseline: '351', ticketsFavourable: true, frt: '13', frtChange: '-37.9%', frtBaseline: '20.9', frtFavourable: true },
  { name: 'General Unlock Request', path: 'Account Access - Lockout Recovery', tickets: '183', share: '2.59%', ticketsChange: '-50.7%', ticketsBaseline: '371', ticketsFavourable: true, frt: '17', frtChange: '-55.5%', frtBaseline: '38.2', frtFavourable: true },
  { name: 'Freeze Lost Or Stolen Card', path: 'Account Management - Card Management', tickets: '147', share: '2.08%', ticketsChange: '+1030.8%', ticketsBaseline: '13', ticketsFavourable: false, frt: '15', frtChange: '+1049.9%', frtBaseline: '1.3', frtFavourable: false },
  { name: 'Cannot Log In', path: 'Account Access - Login Issues', tickets: '146', share: '2.07%', ticketsChange: '-46.9%', ticketsBaseline: '275', ticketsFavourable: true, frt: '21', frtChange: '-39%', frtBaseline: '34.4', frtFavourable: true },
  { name: 'Callback Or Return Call Request', path: 'Communications - Callbacks', tickets: '137', share: '1.94%', ticketsChange: '-44.7%', ticketsBaseline: '248', ticketsFavourable: true, frt: '1', frtChange: '-22.7%', frtBaseline: '1.3', frtFavourable: true },
];

const OVERVIEW = {
  categorized: '7,067',
  uncategorized: '1,204',
  fcr: '74.9%',
  frt: '25.7 hrs',
  fullres: '32 hrs',
  sentiment: '41.4%',
  reply: '11.4 hrs',
  replies: '1.17',
};

const BOARD_SIZE = 5;

function InfoIcon() {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx={12} cy={12} r={10} />
      <line x1={12} y1={16} x2={12} y2={12} />
      <line x1={12} y1={8} x2={12.01} y2={8} />
    </svg>
  );
}

function TrendUpIcon() {
  return (
    <svg className="stat-trend-icon" viewBox="0 0 24 24" fill="none" stroke="var(--green-700)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

function TrendDownIcon({ tone }: { tone: 'green' | 'red' }) {
  return (
    <svg className="stat-trend-icon" viewBox="0 0 24 24" fill="none" stroke={tone === 'green' ? 'var(--green-700)' : 'var(--red-700)'} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
      <polyline points="17 18 23 18 23 12" />
    </svg>
  );
}

function BoardTrendIcon({ up }: { up: boolean }) {
  return up ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
      <polyline points="17 18 23 18 23 12" />
    </svg>
  );
}

/** Change is a signed string ("-42.7%", "+1030.8%") — direction comes from the sign. */
function boardTrend(change: string, favourable: boolean) {
  const up = !change.trim().startsWith('-');
  return (
    <span className={`tag ${favourable ? 'tag-green' : 'tag-red'} tp-board__trend`}>
      <BoardTrendIcon up={up} />
      {change}
    </span>
  );
}

function abbr(short: string, full: string) {
  return (
    <span className="tp-abbr" tabIndex={0}>
      {short}
      <span className="tp-abbr__tip" role="tooltip">{full}</span>
    </span>
  );
}

const COLUMNS: DataTableColumn[] = [
  { id: 'topic', label: <>Topic <span className="tp-sub">({TOPICS_TOTAL})</span></>, width: '34.5%' },
  { id: 'category', label: 'Category', width: '16%' },
  { id: 'tickets', label: 'Tickets', width: '11%', nowrap: true },
  { id: 'ticketsChg', label: '% of tickets', width: '13%', nowrap: true },
  { id: 'frt', label: abbr('FRT', 'First resolution time (hrs)'), width: '6%', nowrap: true },
  { id: 'frtChg', label: abbr('% FRT change', '% of first resolution time (hrs) change'), width: '13.5%', nowrap: true },
  { id: 'actions', label: <span className="visually-hidden">Actions</span>, width: '6%', nowrap: true },
];

function tableRows(rows: TopicRow[]): DataTableRow[] {
  return rows.map((r) => {
    const parts = r.path.split(' - ');
    const leaf = parts[parts.length - 1];
    return {
      topic: (
        <span className="tp-topic">
          <span className="tp-topic-name">{r.name}</span>
        </span>
      ),
      category: (
        <span className="topic-leaf" tabIndex={0} title={parts.join(' / ')}>
          {leaf}
        </span>
      ),
      tickets: (
        <>
          {r.tickets} <span className="tp-sub">({r.share})</span>
        </>
      ),
      ticketsChg: (
        <>
          <span className={`tp-delta ${r.ticketsFavourable ? 'tp-delta--good' : 'tp-delta--bad'}`}>{r.ticketsChange}</span>{' '}
          <span className="tp-sub">({r.ticketsBaseline})</span>
        </>
      ),
      frt: r.frt,
      frtChg: (
        <>
          <span className={`tp-delta ${r.frtFavourable ? 'tp-delta--good' : 'tp-delta--bad'}`}>{r.frtChange}</span>{' '}
          <span className="tp-sub">({r.frtBaseline})</span>
        </>
      ),
      actions: (
        <span className="tp-actions">
          <button type="button" className="tp-kebab" aria-label="More actions">
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <circle cx={8} cy={3} r={1.3} />
              <circle cx={8} cy={8} r={1.3} />
              <circle cx={8} cy={13} r={1.3} />
            </svg>
          </button>
        </span>
      ),
    };
  });
}

export function TopicsPage() {
  const [cardsCollapsed, setCardsCollapsed] = useState(false);
  const [boardWorst, setBoardWorst] = useState(false);

  const ranked = [...TOPIC_ROWS].sort(
    (a, b) => parseFloat(b.tickets.replace(/,/g, '')) - parseFloat(a.tickets.replace(/,/g, '')),
  );
  const shown = boardWorst ? ranked.slice(-BOARD_SIZE).reverse() : ranked.slice(0, BOARD_SIZE);

  return (
    <div className="tp-page">
      <StickyHeader pageId="monitor-topics" />

      <div className="tp-header-row">
        <p className="page-desc" style={{ maxWidth: 720 }}>
          Explore themes and topics extracted from conversations to spot trends and training opportunities.
        </p>
        <div className="tp-header-timeframe">
          <div className="tp-header-timeframe__label">TIMEFRAME</div>
          <div className="tp-header-timeframe__value">
            Last 30 days
            <svg viewBox="0 0 16 16" width={14} height={14} fill="none" aria-hidden="true">
              <path d="M13.3346 6L9.41553 9.91912C8.63448 10.7002 7.36815 10.7002 6.5871 9.91912L2.66797 6" stroke="currentColor" strokeWidth={1.33333} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      <div className="tp-overview-head">
        <div className="tp-overview-title">
          Topics overview <span>Last 30 days</span>
        </div>
        <button
          type="button"
          className={`tp-collapse${cardsCollapsed ? ' is-collapsed' : ''}`}
          aria-expanded={!cardsCollapsed}
          onClick={() => setCardsCollapsed((v) => !v)}
        >
          <span>{cardsCollapsed ? 'Expand cards' : 'Collapse cards'}</span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 10l5-5 5 5" />
          </svg>
        </button>
      </div>

      {!cardsCollapsed && (
        <div className="card-grid card-grid--metrics" style={{ marginBottom: 20 }}>
          <div className="card">
            <div className="stat-label">
              Categorized tickets <InfoIcon />
            </div>
            <div className="stat-value-trend">
              <span className="stat-value">{OVERVIEW.categorized}</span>
              <TrendUpIcon />
            </div>
          </div>
          <div className="card">
            <div className="stat-label">
              Uncategorized tickets <InfoIcon />
            </div>
            <div className="stat-value-trend">
              <span className="stat-value">{OVERVIEW.uncategorized}</span>
              <TrendDownIcon tone="green" />
            </div>
          </div>
          <div className="card">
            <div className="stat-label">
              First contact resolution <InfoIcon />
            </div>
            <div className="stat-value-trend">
              <span className="stat-value">{OVERVIEW.fcr}</span>
              <TrendUpIcon />
            </div>
          </div>
          <div className="card">
            <div className="stat-label">
              Avg. first resolution time <InfoIcon />
            </div>
            <div className="stat-value-trend">
              <span className="stat-value">{OVERVIEW.frt}</span>
              <TrendDownIcon tone="green" />
            </div>
          </div>
          <div className="card">
            <div className="stat-label">
              Avg. full resolution time <InfoIcon />
            </div>
            <div className="stat-value-trend">
              <span className="stat-value">{OVERVIEW.fullres}</span>
              <TrendUpIcon />
            </div>
          </div>
          <div className="card">
            <div className="stat-label">
              Sentiment <InfoIcon />
            </div>
            <div className="stat-value-row stat-value-row--icon">
              <svg className="stat-sentiment-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx={12} cy={12} r={9.25} stroke="currentColor" strokeWidth={1.5} />
                <circle cx={9} cy={10} r={1} fill="currentColor" />
                <circle cx={15} cy={10} r={1} fill="currentColor" />
                <line x1={9} y1={15} x2={15} y2={15} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
              </svg>
              <div className="stat-value-trend">
                <span className="stat-value">{OVERVIEW.sentiment}</span>
                <TrendUpIcon />
              </div>
            </div>
          </div>
          <div className="card">
            <div className="stat-label">
              Agent reply time <InfoIcon />
            </div>
            <div className="stat-value-trend">
              <span className="stat-value">{OVERVIEW.reply}</span>
              <TrendDownIcon tone="green" />
            </div>
          </div>
          <div className="card">
            <div className="stat-label">
              Agent replies <InfoIcon />
            </div>
            <div className="stat-value-trend">
              <span className="stat-value">{OVERVIEW.replies}</span>
              <TrendDownIcon tone="red" />
            </div>
          </div>
        </div>
      )}

      <section className="tp-board-section" aria-labelledby="topicsBoardTitle">
        <div className="tp-board__head">
          <h2 className="tp-board__title" id="topicsBoardTitle">
            Topic leaderboard
          </h2>
          <button
            type="button"
            className="tp-board__flip"
            onClick={() => setBoardWorst((v) => !v)}
            aria-pressed={boardWorst}
            title={boardWorst ? 'Show the highest volume topics' : 'Show the lowest volume topics'}
          >
            <span>Sort</span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4.5 2.5v11M2 11l2.5 2.5L7 11M11.5 13.5v-11M9 5l2.5-2.5L14 5" />
            </svg>
          </button>
        </div>
        <div className="tp-board">
          <div className="tp-board__row tp-board__row--head">
            <span>Topic</span>
            <span>No. of tickets</span>
            <span>Trending</span>
          </div>
          <div className="tp-board__card">
            <div className="tp-board__body">
              {shown.map((row, i) => {
                const rank = boardWorst ? ranked.length - i : i + 1;
                return (
                  <div key={row.name}>
                    {i > 0 && <div className="tp-board__div" />}
                    <div className="tp-board__row">
                      <span className="tp-board__topic">
                        <span className="tp-board__rank">{rank}</span>
                        <span className="tp-board__name" title={row.name}>
                          {row.name}
                        </span>
                      </span>
                      <span>{row.tickets}</span>
                      <span>{boardTrend(row.ticketsChange, !boardWorst && row.ticketsFavourable)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="tp-toolbar">
        <div className="toolbar">
          <div className="search-field">
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" clipRule="evenodd" d="M11.5 7a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm-.82 4.74a6 6 0 111.06-1.06l3.04 3.04a.75.75 0 11-1.06 1.06l-3.04-3.04z" />
            </svg>
            <input placeholder="Search for a topic" />
          </div>
        </div>
        <button type="button" className="tp-chip-dismiss">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x={2} y={3.5} width={12} height={11} rx={1.5} />
            <path d="M2 6.5h12M5.5 2v3M10.5 2v3" />
          </svg>
          Last 30 days
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
            <path d="M3 13L13 3M13 13L3 3" />
          </svg>
        </button>
        <button type="button" className="tp-chip-dismiss">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" aria-hidden="true">
            <path d="M2 4h12M4.5 8h7M6.5 12h3" />
          </svg>
          All filters
        </button>
        <a className="link-text" style={{ fontSize: 12 }}>
          Reset filters
        </a>
        <div className="tp-toolbar-right">
          <button type="button" className="tp-icon-btn" aria-label="Download">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 2v8" />
              <path d="M4.8 7.2L8 10.4l3.2-3.2" />
              <path d="M2.5 13h11" />
            </svg>
          </button>
        </div>
      </div>

      <DataTable columns={COLUMNS} rows={tableRows(TOPIC_ROWS)} options={{ caption: 'Topics by ticket volume' }} />
    </div>
  );
}
