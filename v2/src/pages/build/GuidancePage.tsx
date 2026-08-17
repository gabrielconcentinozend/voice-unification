/**
 * Guidance, ported from v1/index.html #page-agentbuilder-instructions
 * (lines 12205-12300). v1 filtered by channel client-side by hiding
 * `<tr data-channels="...">` rows (`selectGuidanceChannel`); here the same
 * effect comes from filtering the `channels` field on each row before
 * handing rows to <DataTable>, driven by the channel tabs already wired up
 * in StickyHeader's `agentbuilder-instructions` config.
 */
import { useState, type ReactElement } from 'react';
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

const CHANNEL_META: Record<Channel, { label: string; icon: ReactElement }> = {
  messaging: {
    label: 'Messaging',
    icon: (
      <svg width={12} height={12} viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M9.50117 1.5C10.3295 1.5 11.0011 2.17159 11.0012 3V6C11.0012 6.82846 10.3295 7.5 9.50117 7.5H9.00137V7.9998C9.00137 8.8282 8.32965 9.4997 7.50137 9.49981H5.38027L3.24395 10.6869C3.08918 10.7728 2.90026 10.7707 2.74766 10.6811C2.59512 10.5912 2.50098 10.4269 2.50098 10.2498V9.49981C1.67271 9.49962 1.00098 8.82814 1.00098 7.9998V4.9998C1.00112 4.17161 1.6728 3.49999 2.50098 3.4998H3.00137V3C3.00141 2.17165 3.67303 1.50008 4.50137 1.5H9.50117ZM2.50098 4.5C2.22508 4.50018 2.00132 4.7239 2.00117 4.9998V7.9998C2.00117 8.27584 2.22499 8.50001 2.50098 8.5002H3.00137C3.2774 8.5003 3.50113 8.72396 3.50117 9V9.4002L5.0082 8.56289L5.06563 8.53535C5.12438 8.51189 5.18771 8.50022 5.25137 8.5002H7.50137C7.7774 8.50009 8.00117 8.27588 8.00117 7.9998V7.02012C8.00091 7.01353 8 7.00685 8 7.0002C8.00001 6.99321 8.00089 6.98602 8.00117 6.9791V4.9998C8.00103 4.72386 7.77731 4.50011 7.50137 4.5H2.50098ZM4.50137 2.5002C4.22532 2.50027 4.00102 2.72394 4.00098 3V3.4998H7.50137C8.32957 3.49991 9.00122 4.17155 9.00137 4.9998V6.4998H9.50117C9.7773 6.4998 10.001 6.27614 10.001 6V3C10.0009 2.7239 9.77727 2.5002 9.50117 2.5002H4.50137Z"
          fill="#40787A"
        />
      </svg>
    ),
  },
  email: {
    label: 'Email',
    icon: (
      <svg width={11} height={11} viewBox="0 0 11 11" fill="none" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M7.78716 1.74988C8.02493 1.74988 8.22997 1.7495 8.39778 1.76321C8.57069 1.77734 8.74295 1.80864 8.90842 1.89292C9.15528 2.01873 9.35581 2.21977 9.48162 2.46663C9.56594 2.63213 9.59771 2.80436 9.61184 2.97727C9.62556 3.14504 9.62517 3.34977 9.62517 3.58738V6.91221C9.62517 7.14992 9.62557 7.35503 9.61184 7.52283C9.59771 7.69577 9.56595 7.86796 9.48162 8.03347C9.35582 8.2803 9.15524 8.48086 8.90842 8.60667C8.74291 8.691 8.57073 8.72275 8.39778 8.73689C8.22998 8.75062 8.02493 8.75022 7.78716 8.75022H2.7125C2.47471 8.75022 2.26973 8.75063 2.10188 8.73689C1.92899 8.72275 1.75671 8.69098 1.59124 8.60667C1.34449 8.48085 1.14382 8.28025 1.01804 8.03347C0.933735 7.86798 0.902466 7.69576 0.888331 7.52283C0.874625 7.35502 0.875001 7.14993 0.875001 6.91221V3.58738C0.875001 3.34976 0.874636 3.14504 0.888331 2.97727C0.902464 2.80439 0.933758 2.6321 1.01804 2.46663C1.14385 2.2198 1.34442 2.01874 1.59124 1.89292C1.75671 1.80861 1.92899 1.77735 2.10188 1.76321C2.26973 1.74949 2.47471 1.74988 2.7125 1.74988H7.78716ZM6.08091 5.57305C5.59748 5.96836 4.90217 5.96838 4.41875 5.57305L1.75017 3.38999V6.91221C1.75017 7.16438 1.7503 7.32758 1.76043 7.45156C1.77013 7.57035 1.78683 7.61447 1.79785 7.63613C1.83977 7.71832 1.90637 7.78542 1.98858 7.82737C2.01019 7.83839 2.05445 7.85508 2.17315 7.8648C2.2971 7.8749 2.46027 7.87505 2.7125 7.87505H7.78716C8.0394 7.87505 8.20253 7.8749 8.32651 7.8648C8.44515 7.8551 8.48939 7.83839 8.51108 7.82737C8.59334 7.78543 8.66038 7.71835 8.70232 7.63613C8.71335 7.61443 8.73005 7.57015 8.73975 7.45156C8.74985 7.32758 8.75 7.16439 8.75 6.91221V3.58738C8.75 3.51457 8.74926 3.44912 8.74898 3.38999L6.08091 5.57305ZM2.7125 2.62505C2.48306 2.62505 2.32753 2.62609 2.20801 2.63377L4.97297 4.89578C5.13405 5.02734 5.3656 5.02731 5.52669 4.89578L8.29165 2.63377C8.17216 2.62612 8.01638 2.62505 7.78716 2.62505H2.7125Z"
          fill="#39A03C"
        />
      </svg>
    ),
  },
  voice: {
    label: 'Voice',
    icon: (
      <svg width={11} height={11} viewBox="0 0 11 11" fill="none" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M3.19879 1.31299C3.77831 1.31304 4.28985 1.69308 4.45643 2.24814L4.6574 2.91824C4.78777 3.35358 4.66858 3.82581 4.34722 4.14717C4.23073 4.26374 4.22337 4.41358 4.28211 4.50862C4.71141 5.20235 5.29823 5.7892 5.99195 6.21846C6.0871 6.27706 6.23696 6.2697 6.3534 6.15335C6.67484 5.8319 7.14685 5.71311 7.58233 5.84368L8.25191 6.04414C8.80692 6.21075 9.18758 6.72218 9.18758 7.30178V7.87549C9.18744 8.58356 8.59954 9.22707 7.82278 9.13057C4.45639 8.71161 1.78912 6.04411 1.37 2.67778C1.27342 1.90092 1.91693 1.31306 2.62508 1.31299H3.19879ZM2.62508 2.18816C2.36699 2.18822 2.21547 2.38757 2.23799 2.5696C2.6076 5.53842 4.9621 7.89311 7.93096 8.26257C8.11292 8.28498 8.31279 8.13343 8.31292 7.87549V7.30178C8.31292 7.10864 8.18561 6.938 8.00069 6.8824L7.33111 6.68193C7.20395 6.64385 7.06607 6.67832 6.97222 6.77217C6.60695 7.13735 6.01588 7.2618 5.53155 6.96238C4.72259 6.4618 4.03829 5.77801 3.53768 4.96902C3.23811 4.48466 3.36324 3.8936 3.7284 3.52834C3.8222 3.43455 3.85711 3.29653 3.81915 3.16946L3.61817 2.49988C3.56267 2.31486 3.39194 2.18821 3.19879 2.18816H2.62508Z"
          fill="#9C8617"
        />
        <path
          d="M6.08116 0.848999C8.15056 0.849056 9.65106 2.34999 9.65106 4.41941C9.65092 4.65121 9.46298 4.83924 9.23116 4.83931C8.99939 4.83918 8.8114 4.65117 8.81126 4.41941C8.81126 2.81391 7.68664 1.68936 6.08116 1.68931C5.84939 1.68918 5.6614 1.50117 5.66126 1.26941C5.66126 1.03753 5.84931 0.849125 6.08116 0.848999Z"
          fill="#9C8617"
        />
        <path
          d="M6.34366 2.68701C7.15546 2.68708 7.81356 3.34509 7.81356 4.15691C7.81342 4.38871 7.62548 4.57674 7.39366 4.57681C7.16189 4.57668 6.9739 4.38867 6.97376 4.15691C6.97376 3.80901 6.69154 3.52687 6.34366 3.52681C6.11189 3.52668 5.9239 3.33867 5.92376 3.10691C5.92376 2.87503 6.11181 2.68714 6.34366 2.68701Z"
          fill="#9C8617"
        />
      </svg>
    ),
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
            {CHANNEL_META[ch].icon}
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
