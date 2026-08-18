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
 *
 * "+ New segment" opens a Flora `Modal` shell (Header/Close/Body/Footer)
 * whose body content is a direct lift of v1's `openCreateSegmentModal()`
 * markup (index.html ~13079–13152, ~16906–17334/19012–19411): a "Start
 * from example" preset picker (rich dropdown, not a native `<select>`),
 * Name/Description fields with character counts, and a conditions
 * builder (root match-logic + condition rows/groups, each with Variable/
 * Operator/Value controls, add condition, add condition group, and
 * remove) — using v1's own `.form-input`/`.form-select`/`.seg-*` markup
 * and CSS classes (see SegmentsPage.css) rather than Garden `Field`/
 * `Select` primitives, so the form's look/spacing matches v1 exactly.
 * Condition rows/groups are also drag-reorderable within their parent
 * (root list or a single group's children), same as v1's grip handles +
 * native HTML5 drag events (index.html ~19204–19370, `renderSegment-
 * BuilderConditionDraggable`/`renderSegmentBuilderGroupHtml`/
 * `initSegmentBuilderDrag`).
 */
import { Fragment, useRef, useState, type DragEvent, type FormEvent, type ReactNode } from 'react';
import { Drawer, Modal } from '@zendesk-ui/react-components';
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
  children: RuleCondition[];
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

const SEGMENT_VARIABLE_OPTIONS = [
  { value: '', label: 'Select variable' },
  { value: 'rider_id', label: 'rider_id' },
  { value: 'driver_id', label: 'driver_id' },
  { value: 'restaurant_id', label: 'restaurant_id' },
  { value: 'service_city', label: 'service_city' },
  { value: 'service_region', label: 'service_region' },
  { value: 'conversation_language', label: 'conversation_language' },
  { value: 'trip_status', label: 'trip_status' },
  { value: 'order_status', label: 'order_status' },
  { value: 'uber_one_status', label: 'uber_one_status' },
  { value: 'rider_phone', label: 'rider_phone' },
  { value: 'rider_email', label: 'rider_email' },
  { value: 'account_age_days', label: 'account_age_days' },
  { value: 'loyalty_tier', label: 'loyalty_tier' },
];

const SEGMENT_OPERATOR_OPTIONS = [
  'is',
  'is not',
  'contains',
  'begins with',
  'ends with',
  'is present',
  'does not contain',
  'does not begin with',
  'does not end with',
  'in',
  'not in',
  'is not present',
];

const SEGMENT_EXAMPLE_PRESETS = [
  {
    id: 'example-language',
    label: 'Language — Spanish speakers in LATAM',
    useCase: 'Tailor search rules and replies for Spanish-speaking customers in Latin America.',
    sourceId: 'latam-spanish-speakers',
  },
  {
    id: 'example-region',
    label: 'Region — California residents',
    useCase: 'Apply region-specific privacy and refund copy for customers in California.',
    sourceId: 'california-residents',
  },
  {
    id: 'example-account',
    label: 'Account state — Guest riders',
    useCase: 'Route visitors without a signed-in account to onboarding or guest checkout flows.',
    sourceId: 'guest-riders',
  },
];

const SEGMENT_LOGIC_OPTIONS: { value: RootLogic; label: string }[] = [
  { value: 'match_all', label: 'Match ALL conditions' },
  { value: 'match_any', label: 'Match ANY conditions' },
  { value: 'match_none', label: 'Match NONE of these conditions' },
];

const SEGMENTS_NAME_MAX = 60;
const SEGMENTS_DESCRIPTION_MAX = 300;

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

function suggestExampleName(baseName: string, existingRows: SegmentRow[]) {
  const nameTaken = (name: string) => existingRows.some((row) => row.name.toLowerCase() === name.toLowerCase());
  const copyName = `${baseName} (copy)`;
  if (!nameTaken(copyName)) return copyName;
  let index = 2;
  while (nameTaken(`${baseName} (copy ${index})`)) index += 1;
  return `${baseName} (copy ${index})`;
}

// --- Create-segment condition builder ---------------------------------
// Builder nodes mirror RuleNode/RuleCondition but carry a client-side `id`
// for React keys/mutation, same role as v1's segmentCreateClientId() ids.

interface BuilderCondition {
  nodeType: 'condition';
  id: string;
  variableName: string;
  operator: string;
  value: string;
}

interface BuilderGroup {
  nodeType: 'group';
  id: string;
  logic: RootLogic;
  children: BuilderCondition[];
}

type BuilderNode = BuilderCondition | BuilderGroup;

function createEmptyCondition(nextId: () => string): BuilderCondition {
  return { nodeType: 'condition', id: nextId(), variableName: '', operator: 'is', value: '' };
}

function createEmptyGroup(nextId: () => string): BuilderGroup {
  return { nodeType: 'group', id: nextId(), logic: 'match_all', children: [createEmptyCondition(nextId)] };
}

function detailNodesToBuilderNodes(nodes: RuleNode[], nextId: () => string): BuilderNode[] {
  if (!nodes.length) return [createEmptyCondition(nextId)];
  return nodes.map((node) => {
    if (node.nodeType === 'group') {
      const children = node.children.map((child) => ({
        nodeType: 'condition' as const,
        id: nextId(),
        variableName: child.variableName,
        operator: child.operator,
        value: child.value,
      }));
      return {
        nodeType: 'group' as const,
        id: nextId(),
        logic: node.logic,
        children: children.length ? children : [createEmptyCondition(nextId)],
      };
    }
    return {
      nodeType: 'condition' as const,
      id: nextId(),
      variableName: node.variableName,
      operator: node.operator,
      value: node.value,
    };
  });
}

function builderNodesToRuleNodes(nodes: BuilderNode[]): RuleNode[] {
  return nodes.map((node) =>
    node.nodeType === 'group'
      ? {
          nodeType: 'group',
          logic: node.logic,
          children: node.children.map((child) => ({
            nodeType: 'condition',
            variableName: child.variableName,
            operator: child.operator,
            value: child.value,
          })),
        }
      : { nodeType: 'condition', variableName: node.variableName, operator: node.operator, value: node.value },
  );
}

function collectBuilderConditions(nodes: BuilderNode[]): BuilderCondition[] {
  return nodes.flatMap((node) => (node.nodeType === 'group' ? node.children : [node]));
}

function isConditionComplete(condition: BuilderCondition) {
  if (!condition.variableName.trim()) return false;
  if (conditionRequiresValue(condition.operator) && !condition.value.trim()) return false;
  return true;
}

interface ConditionRowProps {
  condition: BuilderCondition;
  showRemove: boolean;
  validated: boolean;
  onChange: (field: 'variableName' | 'operator' | 'value', value: string) => void;
  onRemove: () => void;
}

function RemoveGlyph() {
  return (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

function GripGlyph() {
  return (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M5 3.5a1 1 0 11-2 0 1 1 0 012 0zm0 4.5a1 1 0 11-2 0 1 1 0 012 0zm0 4.5a1 1 0 11-2 0 1 1 0 012 0zm6-9a1 1 0 11-2 0 1 1 0 012 0zm0 4.5a1 1 0 11-2 0 1 1 0 012 0zm0 4.5a1 1 0 11-2 0 1 1 0 012 0z" />
    </svg>
  );
}

interface DragHandlers {
  dragNodeId: string | null;
  dragOverId: string | null;
  onDragStart: (e: DragEvent<HTMLButtonElement>, nodeId: string, parentKey: string) => void;
  onDragOverNode: (e: DragEvent<HTMLDivElement>, nodeId: string, parentKey: string) => void;
  onDropNode: (e: DragEvent<HTMLDivElement>, nodeId: string, parentKey: string) => void;
  onDragEnd: () => void;
}

interface DraggableNodeProps {
  nodeId: string;
  parentKey: string;
  drag: DragHandlers;
  wrapClassName?: string;
  children: ReactNode;
}

function DraggableNode({ nodeId, parentKey, drag, wrapClassName, children }: DraggableNodeProps) {
  const isDragging = drag.dragNodeId === nodeId;
  const isDragOver = drag.dragOverId === nodeId;
  const content = wrapClassName ? <div className={wrapClassName}>{children}</div> : children;
  return (
    <div
      className={`seg-condition-draggable${isDragging ? ' is-dragging' : ''}${isDragOver ? ' is-drag-over' : ''}`}
      onDragOver={(e) => drag.onDragOverNode(e, nodeId, parentKey)}
      onDrop={(e) => drag.onDropNode(e, nodeId, parentKey)}
    >
      <button
        type="button"
        className="seg-condition-grip"
        draggable
        aria-label="Reorder condition"
        onDragStart={(e) => drag.onDragStart(e, nodeId, parentKey)}
        onDragEnd={drag.onDragEnd}
      >
        <GripGlyph />
      </button>
      {content}
    </div>
  );
}

function ConditionRow({ condition, showRemove, validated, onChange, onRemove }: ConditionRowProps) {
  const showValue = conditionRequiresValue(condition.operator);
  const variableError = validated && !condition.variableName.trim();
  const valueError = validated && showValue && !condition.value.trim();

  return (
    <div className="seg-condition-row">
      <div>
        <label className="form-label" htmlFor={`segmentVar-${condition.id}`}>
          Variable
        </label>
        <select
          id={`segmentVar-${condition.id}`}
          className={`form-input form-select${variableError ? ' is-error' : ''}`}
          value={condition.variableName}
          onChange={(e) => onChange('variableName', e.target.value)}
        >
          {SEGMENT_VARIABLE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {variableError && <p className="seg-form-error">Select a variable.</p>}
      </div>
      <div>
        <label className="form-label" htmlFor={`segmentOp-${condition.id}`}>
          Operator
        </label>
        <select
          id={`segmentOp-${condition.id}`}
          className="form-input form-select"
          value={condition.operator}
          onChange={(e) => onChange('operator', e.target.value)}
        >
          {SEGMENT_OPERATOR_OPTIONS.map((op) => (
            <option key={op} value={op}>
              {op}
            </option>
          ))}
        </select>
      </div>
      <div className="seg-condition-value" hidden={!showValue}>
        <label className="form-label" htmlFor={`segmentVal-${condition.id}`}>
          Value
        </label>
        <input
          type="text"
          id={`segmentVal-${condition.id}`}
          className={`form-input${valueError ? ' is-error' : ''}`}
          value={condition.value}
          placeholder="Type a value or {{ to insert a variable"
          onChange={(e) => onChange('value', e.target.value)}
        />
        {valueError && <p className="seg-form-error">Enter a value.</p>}
      </div>
      {showRemove ? (
        <button type="button" className="seg-condition-remove" aria-label="Remove condition" onClick={onRemove}>
          <RemoveGlyph />
        </button>
      ) : (
        <span aria-hidden="true" />
      )}
    </div>
  );
}

interface ConditionGroupBlockProps {
  group: BuilderGroup;
  showRemoveGroup: boolean;
  validated: boolean;
  drag: DragHandlers;
  onLogicChange: (logic: RootLogic) => void;
  onChildChange: (childId: string, field: 'variableName' | 'operator' | 'value', value: string) => void;
  onAddChild: () => void;
  onRemoveChild: (childId: string) => void;
  onRemoveGroup: () => void;
}

function ConditionGroupBlock({
  group,
  showRemoveGroup,
  validated,
  drag,
  onLogicChange,
  onChildChange,
  onAddChild,
  onRemoveChild,
  onRemoveGroup,
}: ConditionGroupBlockProps) {
  const showRemoveChild = group.children.length > 1;
  return (
    <div className="seg-condition-group">
      <div className="seg-condition-group__header">
        <div className="form-group seg-logic-field">
          <label className="form-label" htmlFor={`segmentGroupLogic-${group.id}`}>
            Match conditions
          </label>
          <select
            id={`segmentGroupLogic-${group.id}`}
            className="form-input form-select"
            value={group.logic}
            onChange={(e) => onLogicChange(e.target.value as RootLogic)}
          >
            {SEGMENT_LOGIC_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        {showRemoveGroup && (
          <button type="button" className="seg-condition-group__remove" aria-label="Remove condition group" onClick={onRemoveGroup}>
            <RemoveGlyph />
          </button>
        )}
      </div>
      <div className="seg-condition-group__body">
        {group.children.map((child, index) => (
          <Fragment key={child.id}>
            {index > 0 && (
              <p className="seg-condition-and" aria-hidden="true">
                And
              </p>
            )}
            <DraggableNode nodeId={child.id} parentKey={group.id} drag={drag} wrapClassName="seg-condition-row-wrap">
              <ConditionRow
                condition={child}
                showRemove={showRemoveChild}
                validated={validated}
                onChange={(field, value) => onChildChange(child.id, field, value)}
                onRemove={() => onRemoveChild(child.id)}
              />
            </DraggableNode>
          </Fragment>
        ))}
      </div>
      <div className="seg-condition-group__actions">
        <button type="button" className="btn btn-outline btn-sm" onClick={onAddChild}>
          Add condition
        </button>
      </div>
    </div>
  );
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

  const nodeIdRef = useRef(0);
  const nextNodeId = () => `node-${nodeIdRef.current++}`;

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [exampleId, setExampleId] = useState('');
  const [exampleMenuOpen, setExampleMenuOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newRootLogic, setNewRootLogic] = useState<RootLogic>('match_all');
  const [newNodes, setNewNodes] = useState<BuilderNode[]>([]);
  const [createValidated, setCreateValidated] = useState(false);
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

  const resetCreateForm = () => {
    setExampleId('');
    setExampleMenuOpen(false);
    setNewName('');
    setNewDescription('');
    setNewRootLogic('match_all');
    setNewNodes([createEmptyCondition(nextNodeId)]);
    setCreateValidated(false);
    setCreateErrors({});
  };

  const openCreateModal = () => {
    resetCreateForm();
    setShowCreateModal(true);
  };
  const closeCreateModal = () => setShowCreateModal(false);

  const handleExampleChange = (presetId: string) => {
    if (!presetId) {
      resetCreateForm();
      return;
    }
    const preset = SEGMENT_EXAMPLE_PRESETS.find((item) => item.id === presetId);
    const source = preset ? rows.find((row) => row.id === preset.sourceId) : undefined;
    if (!preset || !source) return;

    setExampleId(presetId);
    setNewName(suggestExampleName(source.name, rows));
    setNewDescription(source.description);
    setNewRootLogic(source.rootLogic);
    setNewNodes(detailNodesToBuilderNodes(source.nodes, nextNodeId));
    setCreateValidated(false);
    setCreateErrors({});
  };

  const updateCondition = (id: string, field: 'variableName' | 'operator' | 'value', value: string) => {
    setNewNodes((prev) =>
      prev.map((node) => {
        if (node.nodeType === 'condition') {
          if (node.id !== id) return node;
          const next = { ...node, [field]: value };
          if (field === 'operator' && !conditionRequiresValue(value)) next.value = '';
          return next;
        }
        return {
          ...node,
          children: node.children.map((child) => {
            if (child.id !== id) return child;
            const next = { ...child, [field]: value };
            if (field === 'operator' && !conditionRequiresValue(value)) next.value = '';
            return next;
          }),
        };
      }),
    );
  };

  const updateGroupLogic = (groupId: string, logic: RootLogic) => {
    setNewNodes((prev) =>
      prev.map((node) => (node.nodeType === 'group' && node.id === groupId ? { ...node, logic } : node)),
    );
  };

  const addConditionRow = () => setNewNodes((prev) => [...prev, createEmptyCondition(nextNodeId)]);
  const addConditionGroup = () => setNewNodes((prev) => [...prev, createEmptyGroup(nextNodeId)]);
  const addGroupCondition = (groupId: string) =>
    setNewNodes((prev) =>
      prev.map((node) =>
        node.nodeType === 'group' && node.id === groupId
          ? { ...node, children: [...node.children, createEmptyCondition(nextNodeId)] }
          : node,
      ),
    );

  const removeNode = (nodeId: string) => {
    setNewNodes((prev) => {
      const rootIndex = prev.findIndex((node) => node.id === nodeId);
      if (rootIndex >= 0) {
        const node = prev[rootIndex];
        if (node.nodeType === 'group') {
          const next = prev.filter((_, i) => i !== rootIndex);
          return next.length ? next : [createEmptyCondition(nextNodeId)];
        }
        return prev.length > 1 ? prev.filter((_, i) => i !== rootIndex) : prev;
      }
      return prev.map((node) =>
        node.nodeType === 'group' && node.children.length > 1
          ? { ...node, children: node.children.filter((child) => child.id !== nodeId) }
          : node,
      );
    });
  };

  const [dragNode, setDragNode] = useState<{ id: string; parentKey: string } | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const reorderNodes = (parentKey: string, dragId: string, dropId: string) => {
    if (dragId === dropId) return;
    setNewNodes((prev) => {
      if (parentKey === 'root') {
        const fromIndex = prev.findIndex((node) => node.id === dragId);
        const toIndex = prev.findIndex((node) => node.id === dropId);
        if (fromIndex < 0 || toIndex < 0) return prev;
        const next = [...prev];
        const [item] = next.splice(fromIndex, 1);
        next.splice(toIndex, 0, item);
        return next;
      }
      return prev.map((node) => {
        if (node.nodeType !== 'group' || node.id !== parentKey) return node;
        const fromIndex = node.children.findIndex((child) => child.id === dragId);
        const toIndex = node.children.findIndex((child) => child.id === dropId);
        if (fromIndex < 0 || toIndex < 0) return node;
        const children = [...node.children];
        const [item] = children.splice(fromIndex, 1);
        children.splice(toIndex, 0, item);
        return { ...node, children };
      });
    });
  };

  const conditionDrag: DragHandlers = {
    dragNodeId: dragNode?.id ?? null,
    dragOverId,
    onDragStart: (e, nodeId, parentKey) => {
      setDragNode({ id: nodeId, parentKey });
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', nodeId);
    },
    onDragOverNode: (e, nodeId, parentKey) => {
      if (!dragNode || dragNode.parentKey !== parentKey || dragNode.id === nodeId) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      setDragOverId(nodeId);
    },
    onDropNode: (e, nodeId, parentKey) => {
      if (!dragNode || dragNode.parentKey !== parentKey) return;
      e.preventDefault();
      reorderNodes(parentKey, dragNode.id, nodeId);
      setDragNode(null);
      setDragOverId(null);
    },
    onDragEnd: () => {
      setDragNode(null);
      setDragOverId(null);
    },
  };

  const handleCreateSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCreateValidated(true);

    const name = newName.trim();
    const description = newDescription.trim();
    const errors: { name?: string; description?: string } = {};
    if (!name) errors.name = 'Name is required.';
    else if (name.length > SEGMENTS_NAME_MAX) errors.name = `Name must be ${SEGMENTS_NAME_MAX} characters or fewer.`;
    else if (rows.some((row) => row.name.toLowerCase() === name.toLowerCase())) {
      errors.name = 'A segment with this name already exists.';
    }
    if (!description) errors.description = 'Description is required.';
    else if (description.length > SEGMENTS_DESCRIPTION_MAX) {
      errors.description = `Description must be ${SEGMENTS_DESCRIPTION_MAX} characters or fewer.`;
    }
    setCreateErrors(errors);

    const completeConditions = collectBuilderConditions(newNodes).filter(isConditionComplete);
    if (errors.name || errors.description || completeConditions.length === 0) return;

    const id = slugifySegmentName(name, new Set(rows.map((row) => row.id)));
    const newRow: SegmentRow = {
      id,
      name,
      description,
      referencesCount: 0,
      updatedAt: formatSegmentTimestamp(new Date()),
      rootLogic: newRootLogic,
      nodes: builderNodesToRuleNodes(newNodes),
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

  const selectedExamplePreset = SEGMENT_EXAMPLE_PRESETS.find((preset) => preset.id === exampleId);
  const exampleTriggerLabel = selectedExamplePreset ? selectedExamplePreset.label : 'Start blank';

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
            <Modal.Body onClick={() => setExampleMenuOpen(false)}>
              <div className="seg-example-section">
                <div className="form-group">
                  <label className="form-label" id="segmentExampleDdLabel">
                    Start from example
                  </label>
                  <div className={`seg-example-dd${exampleMenuOpen ? ' open' : ''}`}>
                    <div className="seg-example-dd__wrap">
                      <button
                        type="button"
                        className="seg-example-dd__trigger"
                        aria-haspopup="listbox"
                        aria-expanded={exampleMenuOpen}
                        aria-labelledby="segmentExampleDdLabel"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExampleMenuOpen((open) => !open);
                        }}
                      >
                        <span className="seg-example-dd__value">{exampleTriggerLabel}</span>
                        <svg
                          className="seg-example-dd__chevron"
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.5}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="4 6 8 10 12 6" />
                        </svg>
                      </button>
                      <div className="seg-example-dd__menu" hidden={!exampleMenuOpen} role="listbox" aria-labelledby="segmentExampleDdLabel">
                        <div className="seg-example-dd__list">
                          <button
                            type="button"
                            className={`seg-example-dd__option seg-example-dd__option--blank${!exampleId ? ' is-selected' : ''}`}
                            role="option"
                            aria-selected={!exampleId}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleExampleChange('');
                              setExampleMenuOpen(false);
                            }}
                          >
                            <span className="seg-example-dd__option-text">
                              <span className="seg-example-dd__option-name">Start blank</span>
                            </span>
                          </button>
                          {SEGMENT_EXAMPLE_PRESETS.map((preset) => (
                            <button
                              key={preset.id}
                              type="button"
                              className={`seg-example-dd__option${exampleId === preset.id ? ' is-selected' : ''}`}
                              role="option"
                              aria-selected={exampleId === preset.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleExampleChange(preset.id);
                                setExampleMenuOpen(false);
                              }}
                            >
                              <span className="seg-example-dd__option-text">
                                <span className="seg-example-dd__option-name">{preset.label}</span>
                                <span className="seg-example-dd__option-desc">{preset.useCase}</span>
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="seg-example-hint">
                    Examples show common segment types. Customize name and conditions before creating.
                  </p>
                </div>
              </div>

              <div className="form-group">
                <div className="seg-form-label-row">
                  <label className="form-label" htmlFor="segmentNameInput">
                    <span className="req" aria-hidden="true">
                      *
                    </span>{' '}
                    Name
                  </label>
                  <span className="seg-form-char-count">
                    {newName.length}/{SEGMENTS_NAME_MAX}
                  </span>
                </div>
                <input
                  type="text"
                  id="segmentNameInput"
                  className={`form-input${createErrors.name ? ' is-error' : ''}`}
                  maxLength={SEGMENTS_NAME_MAX}
                  placeholder="For example, 'Signed-in US riders'"
                  autoComplete="off"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
                {createErrors.name && <p className="seg-form-error">{createErrors.name}</p>}
              </div>

              <div className="form-group">
                <div className="seg-form-label-row">
                  <label className="form-label" htmlFor="segmentDescriptionInput">
                    <span className="req" aria-hidden="true">
                      *
                    </span>{' '}
                    Description
                  </label>
                  <span className="seg-form-char-count">
                    {newDescription.length}/{SEGMENTS_DESCRIPTION_MAX}
                  </span>
                </div>
                <textarea
                  id="segmentDescriptionInput"
                  className={`form-input form-textarea${createErrors.description ? ' is-error' : ''}`}
                  maxLength={SEGMENTS_DESCRIPTION_MAX}
                  rows={3}
                  placeholder="For example, 'Riders in the United States with an active account who prefer English-language support'"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                />
                {createErrors.description && <p className="seg-form-error">{createErrors.description}</p>}
              </div>

              <section className="seg-conditions-wrap" aria-labelledby="segmentConditionsHeading">
                <h3 className="seg-form-section-title" id="segmentConditionsHeading">
                  Conditions
                </h3>
                <p className="seg-form-section-intro">
                  Choose the conditions a customer must meet to be included in this segment.
                </p>

                <div className="form-group seg-logic-field">
                  <label className="form-label" htmlFor="segmentRootLogicSelect">
                    Match conditions
                  </label>
                  <select
                    id="segmentRootLogicSelect"
                    className="form-input form-select"
                    value={newRootLogic}
                    onChange={(e) => setNewRootLogic(e.target.value as RootLogic)}
                  >
                    {SEGMENT_LOGIC_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div id="segmentConditionRows">
                  {newNodes.map((node, index) => (
                    <Fragment key={node.id}>
                      {index > 0 && (
                        <p className="seg-condition-and" aria-hidden="true">
                          And
                        </p>
                      )}
                      {node.nodeType === 'group' ? (
                        <DraggableNode nodeId={node.id} parentKey="root" drag={conditionDrag}>
                          <ConditionGroupBlock
                            group={node}
                            showRemoveGroup={newNodes.length > 1}
                            validated={createValidated}
                            drag={conditionDrag}
                            onLogicChange={(logic) => updateGroupLogic(node.id, logic)}
                            onChildChange={updateCondition}
                            onAddChild={() => addGroupCondition(node.id)}
                            onRemoveChild={removeNode}
                            onRemoveGroup={() => removeNode(node.id)}
                          />
                        </DraggableNode>
                      ) : (
                        <DraggableNode nodeId={node.id} parentKey="root" drag={conditionDrag} wrapClassName="seg-condition-row-wrap">
                          <ConditionRow
                            condition={node}
                            showRemove={newNodes.length > 1}
                            validated={createValidated}
                            onChange={(field, value) => updateCondition(node.id, field, value)}
                            onRemove={() => removeNode(node.id)}
                          />
                        </DraggableNode>
                      )}
                    </Fragment>
                  ))}
                </div>

                <div className="seg-condition-actions">
                  <button type="button" className="btn btn-outline btn-sm" onClick={addConditionRow}>
                    Add condition
                  </button>
                  <button type="button" className="btn btn-basic btn-sm" onClick={addConditionGroup}>
                    Add condition group
                  </button>
                </div>
              </section>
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
