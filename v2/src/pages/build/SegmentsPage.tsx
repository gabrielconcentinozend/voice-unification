/**
 * Segments list, ported from v1/index.html #page-skills-segments
 * (lines 12304–12340) + renderSegmentsInventory() (lines 18861–18903).
 *
 * v1 rendered a page description + search box above the table, a "N
 * results" count line, and a clickable `.table-wrap` table (Segment
 * name+description / Usage / Last updated / row actions) backed by
 * `SEGMENTS_DEMO_ROWS`. This port drops the page description and search
 * box (per product direction — v2's list is short enough not to need
 * either) but keeps the result count and table.
 *
 * Row click and the row's "View" button open a Flora `Drawer` mirroring
 * v1's `renderSegmentDrawer()` (index.html ~16975–17046): an "Information"
 * section (name, description, rule readout, last updated, edit stub) and
 * a "References" section (search + list, ported from `SEGMENTS_REFERENCES`).
 * The rule/condition builder itself (drag-reorder, add condition/group)
 * is out of scope for this pass — the drawer only *reads* the rule via
 * `RuleReadout`, same as v1's read-only `renderSegmentRuleReadoutHtml()`.
 *
 * "+ New segment" opens a Flora `Modal` (ported from v1's
 * `openCreateSegmentModal()`, index.html ~13079–13152) with the Name/
 * Description fields; v1's "Start from example" preset picker and the
 * interactive conditions builder are out of scope here — a created
 * segment starts with no conditions, matching the "simple, not
 * exhaustive" tradeoff already used for delete (`window.confirm` in
 * place of v1's bespoke delete modal).
 */
import { Fragment, useState, type FormEvent } from 'react';
import { Drawer, Field, Input, Modal, Textarea } from '@zendesk-ui/react-components';
import { StickyHeader } from '../../nav/StickyHeader';
import { DataTable, type DataTableColumn, type DataTableRow } from '../../components/DataTable';
import './SegmentsPage.css';

type RootLogic = 'match_all' | 'match_any' | 'match_none';

interface RuleCondition {
  nodeType: 'condition';
  variableName: string;
  operator: string;
  value: string;
}

interface RuleGroup {
  nodeType: 'group';
  logic: RootLogic;
  children: RuleNode[];
}

type RuleNode = RuleCondition | RuleGroup;

interface SegmentReference {
  id: string;
  title: string;
  subtitle: string;
}

interface SegmentRow {
  id: string;
  name: string;
  description: string;
  referencesCount: number;
  updatedAt: string;
  rootLogic: RootLogic;
  nodes: RuleNode[];
  references: SegmentReference[];
}

const ROOT_LOGIC_LABELS: Record<RootLogic, string> = {
  match_all: 'Match ALL conditions',
  match_any: 'Match ANY conditions',
  match_none: 'Match NONE of these conditions',
};

const SEGMENTS_DEMO_ROWS: SegmentRow[] = [
  {
    id: 'signed-in-us-riders',
    name: 'Signed-in US riders',
    description: 'Riders in the United States with an active Uber account signed in to the rider app',
    referencesCount: 6,
    updatedAt: 'Mon, Jul 07, 2025, 13:24',
    rootLogic: 'match_all',
    nodes: [
      { nodeType: 'condition', variableName: 'rider_id', operator: 'is present', value: '' },
      { nodeType: 'condition', variableName: 'service_region', operator: 'is', value: 'US' },
      { nodeType: 'condition', variableName: 'conversation_language', operator: 'is', value: 'en-US' },
    ],
    references: [
      { id: 'ref-us-1', title: 'US ride pricing & surcharges', subtitle: 'Search rule' },
      { id: 'ref-us-2', title: 'Cancel active ride', subtitle: 'Procedure' },
      { id: 'ref-us-3', title: 'Rider app — trip tracking', subtitle: 'Search rule' },
      { id: 'ref-us-4', title: 'Messaging — signed-in riders', subtitle: 'Channel behavior' },
      { id: 'ref-us-5', title: 'Lost item after trip', subtitle: 'Procedure' },
      { id: 'ref-us-6', title: 'Payment method update block', subtitle: 'Reply' },
    ],
  },
  {
    id: 'guest-riders',
    name: 'Guest riders',
    description: 'Visitors without a rider_id who may need account creation or guest checkout help',
    referencesCount: 2,
    updatedAt: 'Mon, Jul 07, 2025, 12:10',
    rootLogic: 'match_all',
    nodes: [
      { nodeType: 'condition', variableName: 'rider_id', operator: 'is not present', value: '' },
      { nodeType: 'condition', variableName: 'conversation_language', operator: 'is present', value: '' },
    ],
    references: [
      { id: 'ref-guest-1', title: 'Guest checkout onboarding', subtitle: 'Search rule' },
      { id: 'ref-guest-2', title: 'Create Uber account prompt', subtitle: 'Reply' },
    ],
  },
  {
    id: 'latam-spanish-speakers',
    name: 'LATAM Spanish speakers',
    description: 'Riders in Latin America who prefer Spanish-language support',
    referencesCount: 3,
    updatedAt: 'Wed, Jul 02, 2025, 13:15',
    rootLogic: 'match_all',
    nodes: [
      { nodeType: 'condition', variableName: 'service_region', operator: 'is', value: 'LATAM' },
      { nodeType: 'condition', variableName: 'conversation_language', operator: 'in', value: 'es,es-MX,es-419' },
      {
        nodeType: 'group',
        logic: 'match_any',
        children: [
          { nodeType: 'condition', variableName: 'service_city', operator: 'in', value: 'Mexico City,São Paulo,Bogotá,Lima' },
          { nodeType: 'condition', variableName: 'rider_phone', operator: 'begins with', value: '+52,+55,+57' },
        ],
      },
    ],
    references: [
      { id: 'ref-latam-1', title: 'LATAM Spanish help center', subtitle: 'Search rule' },
      { id: 'ref-latam-2', title: 'Precios y tarifas — LATAM', subtitle: 'Search rule' },
      { id: 'ref-latam-3', title: 'Spanish greeting block', subtitle: 'Reply' },
    ],
  },
  {
    id: 'california-residents',
    name: 'California residents',
    description: 'Riders whose service city is in California for CPRA-specific privacy and refund copy',
    referencesCount: 4,
    updatedAt: 'Tue, Jul 01, 2025, 10:05',
    rootLogic: 'match_all',
    nodes: [
      { nodeType: 'condition', variableName: 'service_city', operator: 'in', value: 'San Francisco,Los Angeles,San Diego,Sacramento' },
      { nodeType: 'condition', variableName: 'service_region', operator: 'is', value: 'US' },
      { nodeType: 'condition', variableName: 'rider_id', operator: 'is present', value: '' },
    ],
    references: [
      { id: 'ref-ca-1', title: 'CPRA privacy disclosure', subtitle: 'Reply' },
      { id: 'ref-ca-2', title: 'California refund policy', subtitle: 'Search rule' },
      { id: 'ref-ca-3', title: 'Prop 22 driver information', subtitle: 'Search rule' },
      { id: 'ref-ca-4', title: 'Clean air fee explanation', subtitle: 'Reply' },
    ],
  },
];

function segmentUsageLabel(referencesCount: number) {
  return referencesCount === 0 ? 'Not used' : `References: ${referencesCount}`;
}

function conditionRequiresValue(operator: string) {
  return operator !== 'is present' && operator !== 'is not present';
}

function formatConditionLine(node: RuleCondition) {
  if (!conditionRequiresValue(node.operator)) return `${node.variableName}  ${node.operator}`;
  const trimmed = node.value.trim();
  return `${node.variableName}  ${node.operator}  ${trimmed || '—'}`;
}

function RuleLines({ nodes, connectorLabel }: { nodes: RuleNode[]; connectorLabel: string }) {
  return (
    <>
      {nodes.map((node, index) => (
        <Fragment key={index}>
          {index > 0 && <p className="seg-drawer-rule__connector">{connectorLabel}</p>}
          {node.nodeType === 'group' ? (
            <div className="seg-drawer-rule__group">
              <p className="seg-drawer-rule__group-logic">{ROOT_LOGIC_LABELS[node.logic]}</p>
              <RuleLines nodes={node.children} connectorLabel="And" />
            </div>
          ) : (
            <p className="seg-drawer-rule__line">{formatConditionLine(node)}</p>
          )}
        </Fragment>
      ))}
    </>
  );
}

function RuleReadout({ rootLogic, nodes }: { rootLogic: RootLogic; nodes: RuleNode[] }) {
  if (!nodes.length) return <p className="seg-drawer-rule">—</p>;
  return (
    <div className="seg-drawer-rule">
      <p className="seg-drawer-rule__logic">{ROOT_LOGIC_LABELS[rootLogic]}</p>
      <RuleLines nodes={nodes} connectorLabel="And" />
    </div>
  );
}

function formatSegmentTimestamp(date: Date) {
  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' });
  const month = date.toLocaleDateString('en-US', { month: 'short' });
  const day = String(date.getDate()).padStart(2, '0');
  const time = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  return `${weekday}, ${month} ${day}, ${date.getFullYear()}, ${time}`;
}

function slugifySegmentName(name: string, existingIds: Set<string>) {
  const base = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'segment';
  let candidate = base;
  let n = 2;
  while (existingIds.has(candidate)) {
    candidate = `${base}-${n}`;
    n += 1;
  }
  return candidate;
}

const SEGMENTS_COLUMNS: DataTableColumn[] = [
  { id: 'segment', label: 'Segment' },
  { id: 'usage', label: 'Usage', nowrap: true },
  { id: 'updatedAt', label: 'Last updated', nowrap: true },
  { id: 'actions', label: <span className="visually-hidden">Actions</span>, align: 'end', shrink: true },
];

export function SegmentsPage() {
  const [rows, setRows] = useState(SEGMENTS_DEMO_ROWS);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [drawerSegmentId, setDrawerSegmentId] = useState<string | null>(null);
  const [refSearch, setRefSearch] = useState('');
  const [collapsedSections, setCollapsedSections] = useState<{ info: boolean; refs: boolean }>({
    info: false,
    refs: false,
  });

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [createErrors, setCreateErrors] = useState<{ name?: string; description?: string }>({});

  const drawerSegment = drawerSegmentId ? rows.find((row) => row.id === drawerSegmentId) ?? null : null;

  const openDrawer = (id: string) => {
    setOpenMenuId(null);
    setDrawerSegmentId(id);
    setRefSearch('');
    setCollapsedSections({ info: false, refs: false });
  };
  const closeDrawer = () => setDrawerSegmentId(null);

  const toggleSection = (key: 'info' | 'refs') =>
    setCollapsedSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleDelete = (row: SegmentRow) => {
    setOpenMenuId(null);
    if (row.referencesCount > 0) {
      window.alert(
        `This segment '${row.name}' is used in ${row.referencesCount} ${row.referencesCount === 1 ? 'instance' : 'instances'}. Remove the use of this segment, and try deleting again.`,
      );
      return;
    }
    if (window.confirm(`This segment '${row.name}' is not in use.\n\nProceed to delete segment?`)) {
      setRows((prev) => prev.filter((r) => r.id !== row.id));
      if (drawerSegmentId === row.id) closeDrawer();
    }
  };

  const openCreateModal = () => {
    setNewName('');
    setNewDescription('');
    setCreateErrors({});
    setShowCreateModal(true);
  };
  const closeCreateModal = () => setShowCreateModal(false);

  const handleCreateSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = newName.trim();
    const description = newDescription.trim();
    const errors: { name?: string; description?: string } = {};
    if (!name) errors.name = 'Enter a name for this segment.';
    if (!description) errors.description = 'Enter a description for this segment.';
    if (errors.name || errors.description) {
      setCreateErrors(errors);
      return;
    }

    const id = slugifySegmentName(name, new Set(rows.map((row) => row.id)));
    const newRow: SegmentRow = {
      id,
      name,
      description,
      referencesCount: 0,
      updatedAt: formatSegmentTimestamp(new Date()),
      rootLogic: 'match_all',
      nodes: [],
      references: [],
    };
    setRows((prev) => [newRow, ...prev]);
    setShowCreateModal(false);
  };

  const tableRows: DataTableRow[] = rows.map((row) => ({
    segment: (
      <>
        <span className="seg-name">{row.name}</span>
        <span className="seg-desc">{row.description}</span>
      </>
    ),
    usage: segmentUsageLabel(row.referencesCount),
    updatedAt: row.updatedAt,
    actions: (
      <span className="seg-actions-cell">
        <span className="seg-actions-inner">
          <button
            type="button"
            className="btn btn-sm btn-view"
            onClick={(e) => {
              e.stopPropagation();
              openDrawer(row.id);
            }}
          >
            View
          </button>
          <button
            type="button"
            className="more-btn"
            aria-label={`Actions for ${row.name}`}
            onClick={(e) => {
              e.stopPropagation();
              setOpenMenuId((cur) => (cur === row.id ? null : row.id));
            }}
          >
            <svg viewBox="0 0 16 16" width={16} height={16} fill="currentColor" aria-hidden="true">
              <path d="M8 4a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM8 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM8 16a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
            </svg>
          </button>
        </span>
        <div className={`overflow-menu${openMenuId === row.id ? ' open' : ''}`}>
          <button
            type="button"
            className="danger"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(row);
            }}
          >
            Delete
          </button>
        </div>
      </span>
    ),
    __rowId: row.id,
  }));

  const refQuery = refSearch.trim().toLowerCase();
  const filteredReferences = drawerSegment
    ? refQuery
      ? drawerSegment.references.filter(
          (ref) => ref.title.toLowerCase().includes(refQuery) || ref.subtitle.toLowerCase().includes(refQuery),
        )
      : drawerSegment.references
    : [];

  return (
    <div className="segments-page" onClick={() => setOpenMenuId(null)}>
      <StickyHeader pageId="skills-segments" onCtaClick={openCreateModal} />

      <p className="seg-inventory-count">{rows.length === 1 ? '1 result' : `${rows.length} results`}</p>

      <DataTable
        columns={SEGMENTS_COLUMNS}
        rows={tableRows}
        options={{ clickable: true, caption: 'Segments' }}
        onRowClick={(row) => openDrawer((row as Record<string, string>).__rowId)}
      />

      <Drawer isOpen={Boolean(drawerSegment)} onClose={closeDrawer}>
        {drawerSegment && (
          <>
            <Drawer.Header tag="h2">Segment details</Drawer.Header>
            <Drawer.Body className="seg-drawer-scroll">
              <section className={`seg-drawer-section${collapsedSections.info ? ' is-collapsed' : ''}`}>
                <button
                  type="button"
                  className="seg-drawer-section__trigger"
                  aria-expanded={!collapsedSections.info}
                  onClick={() => toggleSection('info')}
                >
                  <span>Information</span>
                  <svg className="seg-drawer-section__chev" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M4.22 6.22a.75.75 0 011.06 0L8 8.94l2.72-2.72a.75.75 0 111.06 1.06l-3.25 3.25a.75.75 0 01-1.06 0L4.22 7.28a.75.75 0 010-1.06z" />
                  </svg>
                </button>
                <div className="seg-drawer-section__body">
                  <dl className="seg-drawer-kv">
                    <dt>Name</dt>
                    <dd>{drawerSegment.name}</dd>
                  </dl>
                  <dl className="seg-drawer-kv">
                    <dt>Description</dt>
                    <dd>{drawerSegment.description || '—'}</dd>
                  </dl>
                  <dl className="seg-drawer-kv">
                    <dt>Rule</dt>
                    <dd>
                      <RuleReadout rootLogic={drawerSegment.rootLogic} nodes={drawerSegment.nodes} />
                    </dd>
                  </dl>
                  <dl className="seg-drawer-kv">
                    <dt>Last updated</dt>
                    <dd>{drawerSegment.updatedAt}</dd>
                  </dl>
                  <div className="seg-drawer-edit-row">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => window.alert('Editing segments is not implemented in this preview.')}
                    >
                      Edit segment
                    </button>
                  </div>
                </div>
              </section>

              <section className={`seg-drawer-section${collapsedSections.refs ? ' is-collapsed' : ''}`}>
                <button
                  type="button"
                  className="seg-drawer-section__trigger"
                  aria-expanded={!collapsedSections.refs}
                  onClick={() => toggleSection('refs')}
                >
                  <span>References ({drawerSegment.referencesCount})</span>
                  <svg className="seg-drawer-section__chev" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M4.22 6.22a.75.75 0 011.06 0L8 8.94l2.72-2.72a.75.75 0 111.06 1.06l-3.25 3.25a.75.75 0 01-1.06 0L4.22 7.28a.75.75 0 010-1.06z" />
                  </svg>
                </button>
                <div className="seg-drawer-section__body">
                  <div className="seg-drawer-ref-search">
                    <label className="search-field">
                      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path
                          fillRule="evenodd"
                          d="M11.5 7a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm-.82 4.74a6 6 0 111.06-1.06l3.04 3.04a.75.75 0 11-1.06 1.06l-3.04-3.04z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <input
                        type="search"
                        placeholder="Search references"
                        aria-label="Search references"
                        autoComplete="off"
                        value={refSearch}
                        onChange={(e) => setRefSearch(e.target.value)}
                      />
                    </label>
                  </div>
                  {drawerSegment.referencesCount === 0 ? (
                    <p className="seg-drawer-ref-empty">No search rules or dialogues reference this segment yet.</p>
                  ) : filteredReferences.length === 0 ? (
                    <p className="seg-drawer-ref-empty">No references match your search</p>
                  ) : (
                    <ul className="seg-drawer-ref-list">
                      {filteredReferences.map((ref) => (
                        <li className="seg-drawer-ref-item" key={ref.id}>
                          <p className="seg-drawer-ref-item__title">{ref.title}</p>
                          <p className="seg-drawer-ref-item__type">{ref.subtitle}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            </Drawer.Body>
            <Drawer.Footer>
              <Drawer.FooterItem>
                <button type="button" className="btn btn-outline" onClick={closeDrawer}>
                  Close
                </button>
              </Drawer.FooterItem>
            </Drawer.Footer>
          </>
        )}
      </Drawer>

      {showCreateModal && (
        <Modal isLarge isCentered focusOnMount restoreFocus onClose={closeCreateModal} className="seg-create-modal">
          <Modal.Header tag="h2">Create segment</Modal.Header>
          <Modal.Close aria-label="Close modal" />
          <form onSubmit={handleCreateSubmit}>
            <Modal.Body>
              <Field className="seg-modal-field">
                <Field.Label>Name</Field.Label>
                <Input
                  value={newName}
                  maxLength={60}
                  autoFocus
                  placeholder="For example, 'Signed-in US riders'"
                  onChange={(e) => setNewName(e.target.value)}
                  validation={createErrors.name ? 'error' : undefined}
                />
                {createErrors.name && <Field.Message validation="error">{createErrors.name}</Field.Message>}
              </Field>
              <Field className="seg-modal-field">
                <Field.Label>Description</Field.Label>
                <Textarea
                  value={newDescription}
                  maxLength={300}
                  rows={3}
                  placeholder="For example, 'Riders in the United States with an active account who prefer English-language support'"
                  onChange={(e) => setNewDescription(e.target.value)}
                  validation={createErrors.description ? 'error' : undefined}
                />
                {createErrors.description && (
                  <Field.Message validation="error">{createErrors.description}</Field.Message>
                )}
              </Field>
              <p className="seg-modal-conditions-hint">Conditions can be added after the segment is created.</p>
            </Modal.Body>
            <Modal.Footer>
              <Modal.FooterItem>
                <button type="button" className="btn btn-outline" onClick={closeCreateModal}>
                  Cancel
                </button>
              </Modal.FooterItem>
              <Modal.FooterItem>
                <button type="submit" className="btn btn-primary">
                  Create segment
                </button>
              </Modal.FooterItem>
            </Modal.Footer>
          </form>
        </Modal>
      )}
    </div>
  );
}
