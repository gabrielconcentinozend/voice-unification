/**
 * Procedures list, ported from v1/index.html #page-agentbuilder-procedures
 * (lines 10714–10887) plus its data/render helpers: PROCEDURES_TABLE_ORDER /
 * PROCEDURES_DEMO_BY_ID, renderProceduresInventory(),
 * renderProcedureChannelsHtml(), renderProcedureSegmentTagsHtml(), and the
 * shared channel filter (procedureChannelFilter / toggleProcedureChannelFilter /
 * applyProcedureChannelFilter, index.html ~17414–17727). Two tabs — an
 * automated "Procedures" table (the main port) and a handful of hardcoded
 * "Scripted replies" rows — both filterable by the same channel filter and
 * search term.
 *
 * The four insight cards above the table (#procedureInsights: total
 * conversations / deflection / CSAT / fallback, each with a `.pi-donut`
 * ring) are reproduced using the `.card` / `.card-grid--metrics` / `.stat-*`
 * classes MonitorOverviewPage.tsx and TopicsPage.tsx already use for the
 * same "label + value + donut + trend" shape, rather than porting v1's
 * separate `.pi-card`/`.insights-grid` CSS a second time. `PiDonut` (from
 * components/InsightDonut.tsx) drives the animated rings.
 *
 * v1's per-row topic popover ([data-topic-path], anchored to <body>,
 * index.html lines 4385–4407) is substituted with the element's native
 * `title` tooltip on `.topic-leaf`, the same simplification TopicsPage.tsx
 * makes for its own topic cells.
 *
 * v1's "View templates" button opens a ~460-line modal (openTemplatesModal(),
 * #templatesBackdrop/#templatesDialog + .tpl-* card grid, index.html
 * ~12929–13428) with its own reveal animation. That modal was out of scope
 * to reproduce here — the button (from pageHeaderConfig's secondaryCta) is
 * rendered but left decorative (no `onSecondaryCtaClick` handler), same as
 * "+ Add procedure".
 */
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StickyHeader } from '../../nav/StickyHeader';
import { TabSwitch } from '../../components/TabSwitch';
import { DataTable, type DataTableColumn, type DataTableRow } from '../../components/DataTable';
import { PiDonut } from '../../components/InsightDonut';
import './ProceduresPage.css';

type Channel = 'messaging' | 'email' | 'voice';

interface Procedure {
  id: string;
  name: string;
  subtitle: string;
  topicLabel: string;
  topicPath: string;
  arPercent: string;
  channels: Channel[];
  segmentIds: string[];
  draft?: boolean;
}

/* v1's PROCEDURES_TABLE_ORDER + PROCEDURES_DEMO_BY_ID, index.html ~17414–17544. */
const PROCEDURES: Procedure[] = [
  {
    id: 'about-uber',
    name: 'About Uber',
    subtitle: 'General information on the business',
    topicLabel: 'Company overview',
    topicPath: 'Brand & company / Business guidelines / Company overview',
    arPercent: '15%',
    channels: ['messaging', 'email'],
    segmentIds: ['everyone'],
  },
  {
    id: 'ubers-philosophy',
    name: "Uber's philosophy",
    subtitle: 'General information on the business',
    topicLabel: 'Mission',
    topicPath: 'Brand & company / Business guidelines / Mission',
    arPercent: '43%',
    channels: ['messaging', 'voice', 'email'],
    segmentIds: ['everyone'],
  },
  {
    id: 'refunds',
    name: 'Refunds',
    subtitle: 'Refund requests for orders made less than 28 days since purchase.',
    topicLabel: 'Trip refunds',
    topicPath: 'Payments / Refunds & credits / Trip refunds',
    arPercent: '33%',
    channels: ['messaging', 'email'],
    segmentIds: ['signed-in-us-riders', 'california-residents'],
  },
  {
    id: 'knowledge-reply',
    name: 'Knowledge reply',
    subtitle: 'How the AI agent responds when it finds a knowledge based answer',
    topicLabel: 'Knowledge answers',
    topicPath: 'General enquiries / Automated replies / Knowledge answers',
    arPercent: '12%',
    channels: ['messaging', 'voice', 'email'],
    segmentIds: ['everyone'],
  },
  {
    id: 'subscription-cancellation',
    name: 'Subscription cancellation',
    subtitle: 'How the AI agent responds when customer messages fall below the language detection threshold.',
    topicLabel: 'Cancel membership',
    topicPath: 'Memberships / Uber One / Cancel membership',
    arPercent: '65%',
    channels: ['messaging', 'voice'],
    segmentIds: ['guest-riders'],
    draft: true,
  },
  {
    id: 'more-information-needed',
    name: 'More information needed',
    subtitle: "How the AI agent responds when a generative reply can't be provided and no other topic is recognized.",
    topicLabel: 'Clarifying questions',
    topicPath: 'General enquiries / Automated replies / Clarifying questions',
    arPercent: '23%',
    channels: ['messaging'],
    segmentIds: ['everyone'],
  },
  {
    id: 'dog-food-selector',
    name: 'Dog food selector',
    subtitle: 'Helping customers pick the right dog food for their pooch.',
    topicLabel: 'Food selector',
    topicPath: 'Products / Pet food / Food selector',
    arPercent: '12%',
    channels: ['messaging'],
    segmentIds: ['everyone'],
  },
  {
    id: 'allergies',
    name: 'Allergies',
    subtitle: 'Helping customers pick the right dog food for their pooch.',
    topicLabel: 'Allergies & dietary needs',
    topicPath: 'Products / Pet food / Allergies & dietary needs',
    arPercent: '12%',
    channels: ['messaging', 'voice'],
    segmentIds: ['latam-spanish-speakers'],
  },
  {
    id: 'collect-feedback',
    name: 'Collect feedback',
    subtitle: 'The AI agent will collect feedback from the customer.',
    topicLabel: 'CSAT survey',
    topicPath: 'Feedback / Surveys / CSAT survey',
    arPercent: '32%',
    channels: ['messaging', 'email'],
    segmentIds: ['everyone'],
  },
];

interface ScriptedReply {
  name: string;
  topicLabel: string;
  topicPath: string;
  segmentIds: string[];
  channels: Channel[];
}

/* v1's hardcoded #proceduresPanelScripted rows, index.html lines 10850–10881. */
const SCRIPTED_REPLIES: ScriptedReply[] = [
  {
    name: 'Fallback message',
    topicLabel: 'Unrecognised requests',
    topicPath: 'Support operations / Conversation handling / Unrecognised requests',
    segmentIds: ['everyone'],
    channels: ['messaging', 'email', 'voice'],
  },
  {
    name: 'Welcome message',
    topicLabel: 'Session greeting',
    topicPath: 'Support operations / Conversation handling / Session greeting',
    segmentIds: ['everyone'],
    channels: ['messaging', 'email'],
  },
  {
    name: 'Uber One cancellation',
    topicLabel: 'Membership changes',
    topicPath: 'Memberships / Uber One / Membership changes',
    segmentIds: ['signed-in-us-riders', 'california-residents'],
    channels: ['messaging', 'email'],
  },
  {
    name: 'Report a lost item',
    topicLabel: 'Lost & found',
    topicPath: 'Trips / Post-trip issues / Lost & found',
    segmentIds: ['everyone'],
    channels: ['messaging', 'voice'],
  },
];

/* v1's SEGMENTS_DEMO_ROWS names, index.html lines 16742–16771. */
const SEGMENT_LABELS: Record<string, string> = {
  everyone: 'Everyone',
  'signed-in-us-riders': 'Signed-in US riders',
  'guest-riders': 'Guest riders',
  'latam-spanish-speakers': 'LATAM Spanish speakers',
  'california-residents': 'California residents',
};

const CHANNEL_LABELS: Record<Channel, string> = { messaging: 'Messaging', email: 'Email', voice: 'Voice' };
const CHANNEL_ORDER: Channel[] = ['messaging', 'email', 'voice'];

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

function TrendUpIcon() {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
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

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M11.5 7a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm-.82 4.74a6 6 0 111.06-1.06l3.04 3.04a.75.75 0 11-1.06 1.06l-3.04-3.04z" clipRule="evenodd" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="filter-menu__check" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="3 8.5 6.5 12 13 4" />
    </svg>
  );
}

/* Simple inline glyphs standing in for v1's masked channel-icon assets
   (../assets/Messaging channel.svg etc, index.html line 17573). */
function ChannelGlyph({ channel }: { channel: Channel }) {
  if (channel === 'messaging') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 1.5C4.13 1.5 1 4.2 1 7.5c0 1.7.86 3.24 2.27 4.33-.08.86-.34 1.75-.76 2.5a.4.4 0 00.47.57c1.13-.34 2.2-.86 2.98-1.37.63.16 1.31.25 2.04.25 3.87 0 7-2.7 7-6s-3.13-6-7-6z" />
      </svg>
    );
  }
  if (channel === 'voice') {
    return (
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3.6 1.6c.5-.3 1.1-.1 1.4.3l1.3 2c.3.4.2 1-.1 1.3l-1 .9c.6 1.4 1.7 2.5 3.1 3.1l.9-1c.3-.3.9-.4 1.3-.1l2 1.3c.4.3.6.9.3 1.4l-.7 1.2c-.3.5-.9.8-1.5.7-4-.7-7.1-3.8-7.8-7.8-.1-.6.2-1.2.7-1.5z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 3.5A1.5 1.5 0 013.5 2h9A1.5 1.5 0 0114 3.5v9a1.5 1.5 0 01-1.5 1.5h-9A1.5 1.5 0 012 12.5v-9zm1.4.2l4.6 3.6 4.6-3.6H3.4zM13 4.7l-5 3.9-5-3.9v7.8h10V4.7z" />
    </svg>
  );
}

function ChannelDiscs({ channels }: { channels: Channel[] }) {
  if (!channels.length) return <>—</>;
  return (
    <div className="proc-channels">
      {channels.map((c) => (
        <span key={c} className={`proc-channel proc-channel--${c}`} role="img" aria-label={CHANNEL_LABELS[c]} title={CHANNEL_LABELS[c]}>
          <ChannelGlyph channel={c} />
        </span>
      ))}
    </div>
  );
}

function SegmentTags({ segmentIds }: { segmentIds: string[] }) {
  const ids = segmentIds.length ? segmentIds : ['everyone'];
  return (
    <div className="proc-segment-tags">
      {ids.map((id) => {
        const label = SEGMENT_LABELS[id] || id;
        return (
          <span key={id} className="tag tag-neutral" title={label}>
            {label}
          </span>
        );
      })}
    </div>
  );
}

function matchesChannelFilter(channels: Channel[], filter: Channel[]): boolean {
  if (!filter.length) return true;
  return channels.some((c) => filter.includes(c));
}

export function ProceduresPage() {
  const navigate = useNavigate();
  const [view, setView] = useState<'auto' | 'scripted'>('auto');
  const [search, setSearch] = useState('');
  const [channelFilter, setChannelFilter] = useState<Channel[]>([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!filterOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) setFilterOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFilterOpen(false);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [filterOpen]);

  function toggleChannel(channel: Channel) {
    setChannelFilter((prev) => (prev.includes(channel) ? prev.filter((c) => c !== channel) : [...prev, channel]));
  }

  const query = search.trim().toLowerCase();
  const visibleProcedures = PROCEDURES.filter(
    (p) => matchesChannelFilter(p.channels, channelFilter) && (!query || p.name.toLowerCase().includes(query)),
  );
  const visibleScripted = SCRIPTED_REPLIES.filter(
    (r) => matchesChannelFilter(r.channels, channelFilter) && (!query || r.name.toLowerCase().includes(query)),
  );

  const filterLabel =
    channelFilter.length === 0 ? 'Filter' : channelFilter.length === 1 ? CHANNEL_LABELS[channelFilter[0]] : `${channelFilter.length} channels`;

  const procedureColumns: DataTableColumn[] = [
    /* Percentage widths (rather than left to natural content width) — like
       v1's own responsive minmax() grid columns — keep the table inside its
       container at narrower widths instead of forcing horizontal scroll. */
    { id: 'name', label: 'Procedure name', width: '28%' },
    { id: 'topic', label: 'Topic', width: '18%' },
    { id: 'channel', label: 'Channel', width: '15%' },
    { id: 'segment', label: 'Segment', width: '20%' },
    { id: 'ar', label: 'Total AR %', width: '9%', nowrap: true },
    /* table-layout:fixed (below) needs literal px, not .table-cell--shrink's
       width:1px trick, to reserve room for the pill + kebab. */
    { id: 'view', label: <span className="visually-hidden">View</span>, width: '64px', nowrap: true },
    { id: 'actions', label: <span className="visually-hidden">Actions</span>, width: '48px', nowrap: true },
  ];

  const procedureRows: DataTableRow[] = visibleProcedures.map((p) => ({
    name: (
      <div>
        <div className="proc-topic-title">
          <span className="proc-topic-name">{p.name}</span>
          {p.draft && <span className="tag tag-yellow">Draft</span>}
        </div>
        <div className="proc-topic-sub">{p.subtitle}</div>
      </div>
    ),
    topic: (
      <span className="topic-leaf" tabIndex={0} title={p.topicPath}>
        {p.topicLabel}
      </span>
    ),
    channel: <ChannelDiscs channels={p.channels} />,
    segment: <SegmentTags segmentIds={p.segmentIds} />,
    ar: p.arPercent,
    view: (
      <button
        type="button"
        className="btn btn-sm btn-view"
        onClick={(e) => {
          e.stopPropagation();
          navigate(`/build/procedures/${p.id}`);
        }}
      >
        View
      </button>
    ),
    actions: (
      <button type="button" className="more-btn" aria-label="Row actions" onClick={(e) => e.stopPropagation()}>
        <KebabIcon />
      </button>
    ),
  }));

  const scriptedColumns: DataTableColumn[] = [
    { id: 'name', label: 'Name' },
    { id: 'category', label: 'Category' },
    { id: 'topic', label: 'Topic' },
    { id: 'segment', label: 'Segment' },
    { id: 'actions', label: <span className="visually-hidden">Actions</span>, align: 'end' },
  ];

  const scriptedRows: DataTableRow[] = visibleScripted.map((r) => ({
    name: r.name,
    category: <span className="tag tag-purple">System</span>,
    topic: (
      <span className="topic-leaf" tabIndex={0} title={r.topicPath}>
        {r.topicLabel}
      </span>
    ),
    segment: <SegmentTags segmentIds={r.segmentIds} />,
    actions: (
      <div className="proc-row-actions">
        <button type="button" className="btn btn-sm btn-view">
          View
        </button>
        <button type="button" className="more-btn" aria-label="Row actions">
          <KebabIcon />
        </button>
      </div>
    ),
  }));

  return (
    <div className="proc-page">
      <StickyHeader pageId="agentbuilder-procedures" />

      <section className="card-grid--metrics proc-insights" aria-label="Procedure insights">
        <div className="card">
          <div className="stat-label">
            Total conversations <InfoIcon />
          </div>
          <div className="stat-value">
            72<span className="proc-value-unit">k</span>
          </div>
          <div className="stat-change">
            <TrendUpIcon />
            <span className="val">25%</span>
            <span className="lbl">from last month</span>
          </div>
        </div>

        <div className="card">
          <div className="stat-label">
            Deflection <InfoIcon />
          </div>
          <div className="stat-value-row stat-value-row--icon">
            <PiDonut percent={66} delayMs={0} />
            <span className="stat-value">66%</span>
          </div>
          <div className="stat-change">
            <TrendUpIcon />
            <span className="val">52,836</span>
          </div>
        </div>

        <div className="card">
          <div className="stat-label">
            CSAT <InfoIcon />
          </div>
          <div className="stat-value-row stat-value-row--icon">
            <PiDonut percent={70} delayMs={110} />
            <span className="stat-value">5.6</span>
          </div>
          <div className="stat-change">
            <TrendUpIcon />
            <span className="val">10% from last month</span>
          </div>
        </div>

        <div className="card">
          <div className="stat-label">
            Fallback <InfoIcon />
          </div>
          <div className="stat-value-row stat-value-row--icon">
            <PiDonut percent={5} warning delayMs={220} />
            <span className="stat-value">5%</span>
          </div>
          <div className="stat-change">
            <TrendUpIcon />
            <span className="val">3,761</span>
          </div>
        </div>
      </section>

      <section>
        <div className="proc-toolbar-row">
          <TabSwitch
            label="Procedure type"
            items={[
              { label: 'Procedures', value: 'auto' },
              { label: 'Scripted replies', value: 'scripted' },
            ]}
            value={view}
            onChange={(v) => setView(v as 'auto' | 'scripted')}
          />
          <div className="toolbar">
            <div className="search-field">
              <SearchIcon />
              <input
                placeholder={view === 'auto' ? 'Search procedures' : 'Search scripted replies'}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="filter-dropdown" ref={filterRef}>
              <button
                type="button"
                className={`filter-btn${channelFilter.length ? ' is-active' : ''}`}
                aria-haspopup="true"
                aria-expanded={filterOpen}
                onClick={() => setFilterOpen((v) => !v)}
              >
                <span>{filterLabel}</span> <ChevronIcon />
              </button>
              <div className="filter-menu" role="menu" aria-label="Filter procedures by channel" hidden={!filterOpen}>
                <p className="filter-menu__label">Channel</p>
                {CHANNEL_ORDER.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className="filter-menu__option"
                    role="menuitemcheckbox"
                    aria-checked={channelFilter.includes(c)}
                    onClick={() => toggleChannel(c)}
                  >
                    <CheckIcon />
                    {CHANNEL_LABELS[c]}
                  </button>
                ))}
                <div className="filter-menu__separator" role="separator" />
                <button
                  type="button"
                  className="filter-menu__clear"
                  role="menuitem"
                  disabled={!channelFilter.length}
                  onClick={() => setChannelFilter([])}
                >
                  Clear filters
                </button>
              </div>
            </div>
          </div>
        </div>

        {view === 'auto' ? (
          visibleProcedures.length ? (
            <DataTable
              columns={procedureColumns}
              rows={procedureRows}
              options={{ clickable: true, caption: 'Automated procedures' }}
              onRowClick={(_, index) => navigate(`/build/procedures/${visibleProcedures[index].id}`)}
            />
          ) : (
            <div className="table-wrap">
              <div className="proc-table-empty">No procedures on this channel</div>
            </div>
          )
        ) : visibleScripted.length ? (
          <DataTable columns={scriptedColumns} rows={scriptedRows} options={{ caption: 'Scripted replies' }} />
        ) : (
          <div className="table-wrap">
            <div className="proc-table-empty">No scripted replies on this channel</div>
          </div>
        )}
      </section>
    </div>
  );
}
