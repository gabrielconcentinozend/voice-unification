/**
 * Segments list, ported from v1/index.html #page-skills-segments
 * (lines 12304–12340) + renderSegmentsInventory() (lines 18861–18903).
 *
 * v1 rendered a search box, a "N results" count line, and a clickable
 * `.table-wrap` table (Segment name+description / Usage / Last updated /
 * row actions) backed by `SEGMENTS_DEMO_ROWS`. Row click and the row's
 * "View" button both opened `openSegmentDrawer()`; the overflow menu's
 * "Delete" opened `openSegmentDeleteModal()`.
 *
 * This port keeps the list faithful (DataTable + search + result count +
 * empty-search state) and adds a lightweight Flora `Drawer` on row click
 * showing the segment's name/description (plus usage/last-updated) in
 * read-only form — a simplified stand-in for v1's full segment-detail
 * drawer (rule builder readout + references list), which is out of scope
 * for this pass. Delete uses a plain `window.confirm` in place of v1's
 * bespoke delete modal (which also branches on in-use vs. not-in-use
 * segments) — same "simple, not exhaustive" tradeoff.
 */
import { useMemo, useState } from 'react';
import { Drawer } from '@zendesk-ui/react-components';
import { StickyHeader } from '../../nav/StickyHeader';
import { DataTable, type DataTableColumn, type DataTableRow } from '../../components/DataTable';
import './SegmentsPage.css';

interface SegmentRow {
  id: string;
  name: string;
  description: string;
  referencesCount: number;
  updatedAt: string;
}

const SEGMENTS_DEMO_ROWS: SegmentRow[] = [
  {
    id: 'signed-in-us-riders',
    name: 'Signed-in US riders',
    description: 'Riders in the United States with an active Uber account signed in to the rider app',
    referencesCount: 6,
    updatedAt: 'Mon, Jul 07, 2025, 13:24',
  },
  {
    id: 'guest-riders',
    name: 'Guest riders',
    description: 'Visitors without a rider_id who may need account creation or guest checkout help',
    referencesCount: 2,
    updatedAt: 'Mon, Jul 07, 2025, 12:10',
  },
  {
    id: 'latam-spanish-speakers',
    name: 'LATAM Spanish speakers',
    description: 'Riders in Latin America who prefer Spanish-language support',
    referencesCount: 3,
    updatedAt: 'Wed, Jul 02, 2025, 13:15',
  },
  {
    id: 'california-residents',
    name: 'California residents',
    description: 'Riders whose service city is in California for CPRA-specific privacy and refund copy',
    referencesCount: 4,
    updatedAt: 'Tue, Jul 01, 2025, 10:05',
  },
];

function segmentUsageLabel(referencesCount: number) {
  return referencesCount === 0 ? 'Not used' : `References: ${referencesCount}`;
}

const SEGMENTS_COLUMNS: DataTableColumn[] = [
  { id: 'segment', label: 'Segment' },
  { id: 'usage', label: 'Usage', nowrap: true },
  { id: 'updatedAt', label: 'Last updated', nowrap: true },
  { id: 'actions', label: <span className="visually-hidden">Actions</span>, align: 'end', shrink: true },
];

export function SegmentsPage() {
  const [rows, setRows] = useState(SEGMENTS_DEMO_ROWS);
  const [query, setQuery] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [drawerSegmentId, setDrawerSegmentId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (row) => row.name.toLowerCase().includes(q) || row.description.toLowerCase().includes(q),
    );
  }, [rows, query]);

  const drawerSegment = drawerSegmentId ? rows.find((row) => row.id === drawerSegmentId) ?? null : null;

  const openDrawer = (id: string) => {
    setOpenMenuId(null);
    setDrawerSegmentId(id);
  };
  const closeDrawer = () => setDrawerSegmentId(null);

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

  const showEmptySearch = Boolean(query.trim()) && filtered.length === 0;

  const tableRows: DataTableRow[] = filtered.map((row) => ({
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

  return (
    <div className="segments-page" onClick={() => setOpenMenuId(null)}>
      <StickyHeader pageId="skills-segments" onCtaClick={() => window.alert('Segment creation is not implemented in this preview.')} />

      <p className="page-desc">
        Target riders, drivers, and partners by language, region, account status, and other customer attributes—so
        search rules, procedures, and channel behavior fit who is contacting you.{' '}
        <a
          href="https://support.zendesk.com/hc/en-us/articles/9413046533530-Creating-segments-to-target-specific-customers-in-AI-agent-conversations"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn about segments
        </a>
      </p>

      <div className="seg-inventory-toolbar">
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
            placeholder="Search by name or description"
            aria-label="Search by name or description"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      <p className="seg-inventory-count">{filtered.length === 1 ? '1 result' : `${filtered.length} results`}</p>

      {showEmptySearch ? (
        <div className="zero-state zero-state--tight">
          <p className="zero-state__title">No segments match your search</p>
          <p className="zero-state__desc">Try a different search term.</p>
        </div>
      ) : (
        <DataTable
          columns={SEGMENTS_COLUMNS}
          rows={tableRows}
          options={{ clickable: true, caption: 'Segments' }}
          onRowClick={(row) => openDrawer((row as Record<string, string>).__rowId)}
        />
      )}

      <Drawer isOpen={Boolean(drawerSegment)} onClose={closeDrawer}>
        {drawerSegment && (
          <>
            <Drawer.Header tag="h2">{drawerSegment.name}</Drawer.Header>
            <Drawer.Body>
              <div className="seg-drawer-field">
                <span className="seg-drawer-field__label">Description</span>
                <p className="seg-drawer-field__value">{drawerSegment.description}</p>
              </div>
              <div className="seg-drawer-field">
                <span className="seg-drawer-field__label">Usage</span>
                <p className="seg-drawer-field__value">{segmentUsageLabel(drawerSegment.referencesCount)}</p>
              </div>
              <div className="seg-drawer-field">
                <span className="seg-drawer-field__label">Last updated</span>
                <p className="seg-drawer-field__value">{drawerSegment.updatedAt}</p>
              </div>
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
    </div>
  );
}
