/**
 * Change Log, ported from v1/index.html #page-deploy-changelog
 * (lines 11415–11478). A simple audit table (date, change summary, agent,
 * user); rendered with the shared DataTable/.table-wrap shell instead of
 * v1's bespoke `.changelog-table` CSS. `.changelog-user`/`.changelog-avatar`
 * are page-scoped in ChangeLogPage.css since they don't exist in global.css.
 */
import './ChangeLogPage.css';
import { StickyHeader } from '../../nav/StickyHeader';
import { DataTable, type DataTableColumn, type DataTableRow } from '../../components/DataTable';

interface ChangeLogEntry {
  date: string;
  change: string;
  agent: string;
  user: string;
  avatarSrc: string;
}

const ENTRIES: ChangeLogEntry[] = [
  { date: '12 Jan 2026 at 8:15am', change: 'Procedure update', agent: 'Uber agent', user: "Mick O'Donnell", avatarSrc: '/assets/mick-odonnell.png' },
  { date: '3 Jan 2026 at 5:15pm', change: 'New AI agent added', agent: 'Uberites agent', user: "Mick O'Donnell", avatarSrc: '/assets/mick-odonnell.png' },
  { date: '26 Dec 2025 at 5:15pm', change: 'Tone of voice updated', agent: 'Uber agent', user: "Mick O'Donnell", avatarSrc: '/assets/mick-odonnell.png' },
  { date: '18 Dec 2025 at 5:15pm', change: 'Avatar update', agent: 'Uber Eats agent', user: "Mick O'Donnell", avatarSrc: '/assets/mick-odonnell.png' },
];

const COLUMNS: DataTableColumn[] = [
  { id: 'date', label: 'Last update' },
  { id: 'change', label: 'Changes' },
  { id: 'agent', label: 'Agent' },
  { id: 'user', label: 'User' },
];

const ROWS: DataTableRow[] = ENTRIES.map((entry) => ({
  date: entry.date,
  change: entry.change,
  agent: entry.agent,
  user: (
    <div className="changelog-user">
      <img className="changelog-avatar" src={entry.avatarSrc} alt="" />
      <span>{entry.user}</span>
    </div>
  ),
}));

export function ChangeLogPage() {
  return (
    <div>
      <StickyHeader pageId="deploy-changelog" />
      <DataTable columns={COLUMNS} rows={ROWS} options={{ caption: 'Change log' }} />
    </div>
  );
}
