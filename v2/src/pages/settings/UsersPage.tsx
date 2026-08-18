/**
 * Manage Users, ported from v1/index.html #page-settings-users (line ~11609).
 * A single user-management table with role tags (.tag-blue/.tag-green/
 * .tag-yellow) and an active-status pill per row.
 */
import { StickyHeader } from '../../nav/StickyHeader';
import { DataTable, type DataTableColumn, type DataTableRow } from '../../components/DataTable';

interface UserRow {
  name: string;
  email: string;
  role: string;
  tagClass: 'tag-blue' | 'tag-green' | 'tag-yellow';
  lastActive: string;
}

const USER_ROWS: UserRow[] = [
  { name: 'Caroline Murphy', email: 'caroline@acme.com', role: 'Admin', tagClass: 'tag-blue', lastActive: 'Now' },
  { name: 'James Wilson', email: 'james@acme.com', role: 'Editor', tagClass: 'tag-green', lastActive: '2 hours ago' },
  { name: 'Sarah Chen', email: 'sarah@acme.com', role: 'Editor', tagClass: 'tag-green', lastActive: 'Yesterday' },
  { name: 'Mike Thompson', email: 'mike@acme.com', role: 'Viewer', tagClass: 'tag-yellow', lastActive: '3 days ago' },
];

const USER_COLUMNS: DataTableColumn[] = [
  { id: 'user', label: 'User' },
  { id: 'email', label: 'Email' },
  { id: 'role', label: 'Role' },
  { id: 'status', label: 'Status' },
  { id: 'lastActive', label: 'Last active' },
  { id: 'actions', label: '', shrink: true },
];

const USER_TABLE_ROWS: DataTableRow[] = USER_ROWS.map((row) => ({
  user: <strong>{row.name}</strong>,
  email: row.email,
  role: <span className={`tag ${row.tagClass}`}>{row.role}</span>,
  status: (
    <span className="status active">
      <span className="dot" /> Active
    </span>
  ),
  lastActive: row.lastActive,
  actions: <a className="action-link">Edit</a>,
}));

export function UsersPage() {
  return (
    <div>
      <StickyHeader pageId="settings-users" onCtaClick={() => {}} />
      <DataTable columns={USER_COLUMNS} rows={USER_TABLE_ROWS} options={{ caption: 'Manage users' }} />
    </div>
  );
}
