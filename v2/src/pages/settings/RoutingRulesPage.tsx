/**
 * Custom Routing Rules, ported from v1/index.html #page-settings-routing
 * (line ~11615). A rules table with a priority number per row and the
 * shared `.status.active` pill for status.
 */
import { StickyHeader } from '../../nav/StickyHeader';
import { DataTable, type DataTableColumn, type DataTableRow } from '../../components/DataTable';

interface RuleRow {
  name: string;
  condition: string;
  routeTo: string;
  priority: number;
}

const RULE_ROWS: RuleRow[] = [
  { name: 'VIP customers', condition: 'Customer segment = VIP', routeTo: 'Agent 003', priority: 1 },
  { name: 'Technical issues', condition: 'Topic contains "technical"', routeTo: 'Agent 004', priority: 2 },
  { name: 'Billing inquiries', condition: 'Topic = billing', routeTo: 'Agent 001', priority: 3 },
  { name: 'Default routing', condition: 'All other conversations', routeTo: 'Agent 002', priority: 99 },
];

const RULE_COLUMNS: DataTableColumn[] = [
  { id: 'name', label: 'Rule name' },
  { id: 'condition', label: 'Condition' },
  { id: 'routeTo', label: 'Route to' },
  { id: 'priority', label: 'Priority' },
  { id: 'status', label: 'Status' },
  { id: 'actions', label: '', shrink: true },
];

const RULE_TABLE_ROWS: DataTableRow[] = RULE_ROWS.map((row) => ({
  name: <strong>{row.name}</strong>,
  condition: row.condition,
  routeTo: row.routeTo,
  priority: row.priority,
  status: (
    <span className="status active">
      <span className="dot" /> Active
    </span>
  ),
  actions: <a className="action-link">Edit</a>,
}));

export function RoutingRulesPage() {
  return (
    <div>
      <StickyHeader pageId="settings-routing" onCtaClick={() => {}} />
      <DataTable columns={RULE_COLUMNS} rows={RULE_TABLE_ROWS} options={{ caption: 'Custom routing rules' }} />
    </div>
  );
}
