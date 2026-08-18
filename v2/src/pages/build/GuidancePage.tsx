/**
 * Guidance, ported from v1/index.html #page-agentbuilder-instructions
 * (lines 12205-12300). v1 filtered by channel client-side by hiding
 * `<tr data-channels="...">` rows (`selectGuidanceChannel`); here the same
 * effect comes from filtering the `channels` field on each row before
 * handing rows to <DataTable>, driven by the channel tabs already wired up
 * in StickyHeader's `agentbuilder-instructions` config.
 */
import { useState, type CSSProperties } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';
import { DataTable, type DataTableColumn, type DataTableRow } from '../../components/DataTable';
import './GuidancePage.css';

type Channel = 'messaging' | 'email' | 'voice';

interface GuidanceRow {
  title: string;
  subtitle: string;
  channels: Channel[];
  segments: string[];
  lastUpdated: string;
}

const GUIDANCE_ROWS: GuidanceRow[] = [
  {
    title: 'Address formatting',
    subtitle: 'How to format a customer’s address',
    channels: ['messaging', 'email', 'voice'],
    segments: ['Everyone'],
    lastUpdated: '12 mins ago',
  },
  {
    title: 'Say “trip”, never “ride”',
    subtitle: 'Product terminology to use in every reply',
    channels: ['messaging', 'email', 'voice'],
    segments: ['Everyone'],
    lastUpdated: '2 days ago',
  },
  {
    title: 'Keep replies to three sentences',
    subtitle: 'Short answers first, detail only when asked',
    channels: ['messaging'],
    segments: ['Everyone'],
    lastUpdated: '1 month ago',
  },
  {
    title: 'Quote fares in local currency',
    subtitle: 'Never convert to USD when the trip was billed locally',
    channels: ['messaging', 'email'],
    segments: ['LATAM Spanish speakers'],
    lastUpdated: '3 days ago',
  },
  {
    title: 'Confirm pickup address aloud',
    subtitle: 'Read the address back before dispatching a driver',
    channels: ['voice'],
    segments: ['Signed-in US riders'],
    lastUpdated: '1 week ago',
  },
  {
    title: 'Sign off with the support team name',
    subtitle: 'Closing line for every emailed reply',
    channels: ['email'],
    segments: ['Everyone', 'California residents'],
    lastUpdated: '5 days ago',
  },
];

/* Masked rather than drawn, so the disc's glyph comes out in --flora-fg like
   every other channel disc — same treatment as v1 (.proc-channel__glyph,
   index.html line 4274). Assets copied across from ../assets. */
const CHANNEL_META: Record<Channel, { label: string; glyph: string }> = {
  messaging: {
    label: 'Messaging',
    glyph: '/assets/channels/messaging.svg',
  },
  email: {
    label: 'Email',
    glyph: '/assets/channels/email.svg',
  },
  voice: {
    label: 'Voice',
    glyph: '/assets/channels/voice.svg',
  },
};

const COLUMNS: DataTableColumn[] = [
  { id: 'name', label: 'Name', width: '34%' },
  { id: 'channel', label: 'Channel', width: '132px' },
  { id: 'segment', label: 'Segment', width: '22%' },
  { id: 'lastUpdated', label: 'Last updated', width: '18%' },
  { id: 'actions', label: <span className="visually-hidden">Actions</span>, width: '160px', align: 'end' },
];

function toRow(row: GuidanceRow): DataTableRow {
  return {
    name: (
      <>
        <span className="sd-topic-main">{row.title}</span>
        <span className="sd-topic-sub">{row.subtitle}</span>
      </>
    ),
    channel: (
      <span className="inst-channels">
        {row.channels.map((ch) => (
          <span
            key={ch}
            className={`proc-channel proc-channel--${ch}`}
            role="img"
            title={CHANNEL_META[ch].label}
            aria-label={CHANNEL_META[ch].label}
          >
            <span
              className="proc-channel__glyph"
              style={{ '--glyph': `url('${CHANNEL_META[ch].glyph}')` } as CSSProperties}
            />
          </span>
        ))}
      </span>
    ),
    segment: (
      <div className="proc-table-segments">
        {row.segments.map((seg) => (
          <span key={seg} className="proc-table-segment-tag" title={seg}>
            {seg}
          </span>
        ))}
      </div>
    ),
    lastUpdated: row.lastUpdated,
    actions: (
      <span className="instructions-actions-inner">
        <button type="button" className="btn btn-sm btn-view" onClick={(e) => e.preventDefault()}>
          <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          Test
        </button>
        <button type="button" className="more-btn" aria-label="Row actions">
          <svg viewBox="0 0 16 16" width={16} height={16} fill="currentColor" aria-hidden="true">
            <path d="M8 4a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM8 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM8 16a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
          </svg>
        </button>
      </span>
    ),
  };
}

export function GuidancePage() {
  const [channel, setChannel] = useState('all');

  const visibleRows = GUIDANCE_ROWS.filter((row) => channel === 'all' || row.channels.includes(channel as Channel));

  return (
    <div className="guidance-page">
      <StickyHeader pageId="agentbuilder-instructions" activeTab={channel} onTabSelect={setChannel} />

      <div className="inst-header-row">
        <p className="page-desc">
          Use guidance to customise AI responses beyond tone and formality. For example, specify reply formatting,
          phrases to use or avoid, and product-specific guidance.
        </p>
        <button type="button" className="btn btn-primary">
          Create instruction
        </button>
      </div>

      <div className="inst-tip-banner">
        <div className="ui-promo-banner__lead">
          <div className="inst-tip-illu" aria-hidden="true">
            <svg width={18} height={18} viewBox="0 0 18 18" fill="none">
              <path
                d="M10.3181 2.24977H5.1836C4.78826 2.24976 4.44715 2.24975 4.16624 2.2727C3.86972 2.29693 3.57481 2.35041 3.29102 2.49501C2.86766 2.71073 2.52345 3.05493 2.30774 3.47829C2.16314 3.76208 2.10965 4.05699 2.08543 4.35351C2.06248 4.63442 2.06249 4.97547 2.0625 5.37081V12.6287C2.06249 13.024 2.06248 13.3651 2.08543 13.6461C2.10965 13.9425 2.16314 14.2374 2.30774 14.5212C2.52345 14.9446 2.86766 15.2888 3.29102 15.5046C3.57481 15.6492 3.86972 15.7026 4.16624 15.7269C4.44716 15.7498 4.78823 15.7498 5.18358 15.7497H12.4415C12.8368 15.7498 13.1779 15.7498 13.4588 15.7269C13.7553 15.7026 14.0502 15.6492 14.334 15.5046C14.7574 15.2888 15.1016 14.9446 15.3173 14.5212C15.4619 14.2374 15.5153 13.9425 15.5396 13.6461C15.5625 13.3651 15.5625 13.024 15.5625 12.6287V7.86927L13.591 9.84079C13.169 10.2627 12.5968 10.4997 12 10.4997H9.75C8.50733 10.4997 7.5 9.49242 7.5 8.24974V5.99977C7.5 5.40303 7.73708 4.83074 8.15903 4.40878L10.3181 2.24977Z"
                fill="#0C0C0D"
                fillOpacity={0.8}
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M14.7803 3.09076C14.4875 2.79787 14.0126 2.79787 13.7197 3.09076L10.5 6.31044V7.49977H11.6894L14.909 4.2801C15.2019 3.98721 15.2019 3.51234 14.909 3.21944L14.7803 3.09076ZM12.659 2.0301C13.5377 1.15143 14.9623 1.15142 15.841 2.0301L15.9697 2.15878C16.8484 3.03746 16.8484 4.46208 15.9697 5.34076L12.5303 8.78007C12.3897 8.92077 12.1989 8.99974 12 8.99974H9.75C9.33578 8.99974 9 8.66397 9 8.24974V5.99977C9 5.80086 9.07905 5.61009 9.21968 5.46945L12.659 2.0301Z"
                fill="#0C0C0D"
                fillOpacity={0.8}
              />
            </svg>
          </div>
          <div className="inst-tip-body">
            <div className="inst-tip-title">Follow best practices for optimal results</div>
            <p className="inst-tip-desc">Keep your instructions clear, straightforward, and focused on a single topic. Avoid ambiguity.</p>
          </div>
        </div>
        <button type="button" className="btn btn-primary btn-sm">
          Learn more
        </button>
      </div>

      <DataTable columns={COLUMNS} rows={visibleRows.map(toRow)} options={{ caption: 'Guidance' }} />
      {visibleRows.length === 0 && <p className="inst-empty">No guidance for this channel yet.</p>}
    </div>
  );
}
