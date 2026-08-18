/**
 * Custom Resolutions, ported from v1/index.html #page-monitor-resolutions
 * (a single line at ~10506). Filter bar (Agent / Date range / Channel,
 * non-functional here as in the other two ported monitor pages) plus a
 * resolved-conversations table with resolution-type tags reusing the ported
 * `.tag`/`.tag-blue`/`.tag-green`/`.tag-yellow` classes from global.css.
 */
import { StickyHeader } from '../../nav/StickyHeader';
import { DataTable, type DataTableColumn, type DataTableRow } from '../../components/DataTable';
import { FilterChip } from './FilterChip';
import './monitor-filters.css';

interface ResolutionRow {
  conversationId: string;
  agent: string;
  resolutionType: string;
  tagClass: 'tag-blue' | 'tag-green' | 'tag-yellow';
  resolvedBy: string;
  date: string;
  csat: string;
}

const RESOLUTION_ROWS: ResolutionRow[] = [
  { conversationId: '#CONV-001290', agent: 'Agent 001', resolutionType: 'Custom rule', tagClass: 'tag-blue', resolvedBy: 'Agent 001', date: 'Mar 18, 2:14 PM', csat: '4.8 ★' },
  { conversationId: '#CONV-001288', agent: 'Agent 003', resolutionType: 'Self-serve', tagClass: 'tag-green', resolvedBy: 'Customer', date: 'Mar 18, 1:42 PM', csat: '4.5 ★' },
  { conversationId: '#CONV-001285', agent: 'Agent 002', resolutionType: 'Custom rule', tagClass: 'tag-blue', resolvedBy: 'Agent 002', date: 'Mar 18, 11:05 AM', csat: '4.2 ★' },
  { conversationId: '#CONV-001280', agent: 'Agent 001', resolutionType: 'Partial', tagClass: 'tag-yellow', resolvedBy: 'Agent 001', date: 'Mar 18, 9:58 AM', csat: '3.9 ★' },
];

const RESOLUTION_COLUMNS: DataTableColumn[] = [
  { id: 'conversationId', label: 'Conversation ID' },
  { id: 'agent', label: 'Agent' },
  { id: 'resolutionType', label: 'Resolution type' },
  { id: 'resolvedBy', label: 'Resolved by' },
  { id: 'date', label: 'Date' },
  { id: 'csat', label: 'CSAT' },
];

const RESOLUTION_TABLE_ROWS: DataTableRow[] = RESOLUTION_ROWS.map((row) => ({
  conversationId: <code>{row.conversationId}</code>,
  agent: row.agent,
  resolutionType: <span className={`tag ${row.tagClass}`}>{row.resolutionType}</span>,
  resolvedBy: row.resolvedBy,
  date: row.date,
  csat: row.csat,
}));

export function CustomResolutionsPage() {
  return (
    <div className="resolutions-page">
      <StickyHeader pageId="monitor-resolutions" />
      <p className="page-desc">Track conversations marked as resolved through custom criteria outside of standard automation.</p>

      <div className="filter-bar">
        <FilterChip label="Agent" />
        <FilterChip label="Date range" />
        <FilterChip label="Channel" />
        <button className="export-btn">Export</button>
      </div>

      <DataTable columns={RESOLUTION_COLUMNS} rows={RESOLUTION_TABLE_ROWS} options={{ caption: 'Custom resolutions' }} />
    </div>
  );
}
