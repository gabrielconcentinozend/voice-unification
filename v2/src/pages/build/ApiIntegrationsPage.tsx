/**
 * API Integrations, ported from v1/index.html #page-skills-api (line 11356):
 * a page header with a "+ Add integration" CTA followed by
 * `<div id="dt-api-integrations"></div>`, populated imperatively in v1 with
 * no static markup to port. Reproduced here as a DataTable with a few
 * representative rows, using system names consistent with
 * pages/launch/PlatformConnectionsPage.tsx's third-party integrations.
 */
import { StickyHeader } from '../../nav/StickyHeader';
import { DataTable, type DataTableColumn, type DataTableRow } from '../../components/DataTable';

interface IntegrationRow {
  name: string;
  type: string;
  status: string;
  tagClass: 'tag-green' | 'tag-yellow' | 'tag-neutral';
  lastSynced: string;
}

const INTEGRATION_ROWS: IntegrationRow[] = [
  { name: 'Stripe', type: 'Payments', status: 'Connected', tagClass: 'tag-green', lastSynced: 'Mar 18, 2:14 PM' },
  { name: 'Shopify', type: 'E-commerce', status: 'Connected', tagClass: 'tag-green', lastSynced: 'Mar 18, 11:05 AM' },
  { name: 'Salesforce', type: 'CRM', status: 'Syncing', tagClass: 'tag-yellow', lastSynced: 'Mar 17, 4:42 PM' },
  { name: 'Freshdesk', type: 'Helpdesk', status: 'Not configured', tagClass: 'tag-neutral', lastSynced: '—' },
];

const COLUMNS: DataTableColumn[] = [
  { id: 'name', label: 'Name' },
  { id: 'type', label: 'Type' },
  { id: 'status', label: 'Status' },
  { id: 'lastSynced', label: 'Last synced' },
];

const ROWS: DataTableRow[] = INTEGRATION_ROWS.map((row) => ({
  name: row.name,
  type: row.type,
  status: <span className={`tag ${row.tagClass}`}>{row.status}</span>,
  lastSynced: row.lastSynced,
}));

export function ApiIntegrationsPage() {
  return (
    <div className="api-integrations-page">
      <StickyHeader pageId="skills-api" onCtaClick={() => {}} />
      <p className="page-desc">Connect external APIs to extend your agent's capabilities.</p>

      <DataTable columns={COLUMNS} rows={ROWS} options={{ caption: 'API integrations' }} />
    </div>
  );
}
