/**
 * DataTable — React port of js/data-table.js's {columns, rows, options} spec.
 * v1 rendered cell content as innerHTML strings; here cells are real ReactNode
 * so callers pass JSX (tags, links, icons) directly instead of HTML strings.
 * Visual chrome (.table-wrap, thead/tbody rules) lives in styles/global.css,
 * ported verbatim from v1 — see the binding rule in .cursor/rules/table-styling.md.
 */
import type { ReactNode } from 'react';

export interface DataTableColumn {
  id: string;
  label: ReactNode;
  align?: 'start' | 'end';
  shrink?: boolean;
  nowrap?: boolean;
  padEnd?: boolean;
  width?: string;
  headerClassName?: string;
  cellClassName?: string;
}

export type DataTableRow = Record<string, ReactNode> | { group: ReactNode };

export interface DataTableOptions {
  clickable?: boolean;
  wrapClassName?: string;
  caption?: string;
}

export interface DataTableProps {
  columns: DataTableColumn[];
  rows: DataTableRow[];
  options?: DataTableOptions;
  onRowClick?: (row: DataTableRow, index: number) => void;
}

function isGroupRow(row: DataTableRow): row is { group: ReactNode } {
  return typeof row === 'object' && row !== null && 'group' in row && !('id' in row);
}

function cellClasses(col: DataTableColumn, extra?: string) {
  return [
    col.align === 'end' ? 'table-cell--end' : '',
    col.shrink ? 'table-cell--shrink' : '',
    col.nowrap ? 'table-cell--nowrap' : '',
    col.padEnd ? 'table-cell--pad-end' : '',
    extra || '',
  ]
    .filter(Boolean)
    .join(' ');
}

export function DataTable({ columns, rows, options = {}, onRowClick }: DataTableProps) {
  const wrapClassName = ['table-wrap', options.clickable ? 'table-wrap--clickable-rows' : '', options.wrapClassName || '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapClassName}>
      <table>
        {options.caption && <caption className="visually-hidden">{options.caption}</caption>}
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.id}
                className={cellClasses(col, col.headerClassName) || undefined}
                style={col.width ? { width: col.width } : undefined}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            if (isGroupRow(row)) {
              return (
                <tr className="table-group-row" key={`group-${i}`}>
                  <td colSpan={columns.length}>{row.group}</td>
                </tr>
              );
            }
            return (
              <tr key={i} onClick={onRowClick ? () => onRowClick(row, i) : undefined}>
                {columns.map((col) => (
                  <td key={col.id} className={cellClasses(col, col.cellClassName) || undefined}>
                    {row[col.id]}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
