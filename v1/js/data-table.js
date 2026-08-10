/**
 * DataTable — reusable table renderer for the prototype.
 *
 * SECURITY NOTE: cell content is inserted as innerHTML. Only pass trusted,
 * statically-defined strings from this prototype's own data constants.
 * Never interpolate arbitrary user input into cell values.
 *
 * API
 * ───
 * DataTable.render(spec)         → HTML string for the full table
 * DataTable.mount(id, spec)      → renders into the element with the given id
 * DataTable.wrapOnly(innerHtml)  → wraps pre-authored <table> markup in .table-wrap
 *
 * Column schema
 * ─────────────
 * {
 *   id?:          string            keyed-row lookup key (optional for array rows)
 *   label:        string            header cell content (may contain HTML)
 *   align?:       'start' | 'end'   default 'start'; 'end' → table-cell--end
 *   shrink?:      boolean           table-cell--shrink (min-width column)
 *   nowrap?:      boolean           table-cell--nowrap
 *   width?:       string            inline width on the header cell, e.g. '140px'
 *   headerClass?: string            extra class(es) for <th>
 *   cellClass?:   string            extra class(es) for <td>
 * }
 *
 * Rows
 * ────
 * String arrays (column-order):   ['cell 0 html', 'cell 1 html', ...]
 * Keyed objects (uses col.id):    { colId: 'cell html', ... }
 * Group subheadings:              { group: 'label html' }
 *
 * Options
 * ───────
 * {
 *   clickable?: boolean   adds .table-wrap--clickable-rows
 *   wrapClass?: string    extra class(es) on the .table-wrap container
 *   caption?:   string    adds a visually-hidden <caption> for accessibility
 * }
 */
window.DataTable = (function () {
  'use strict';

  /** Build the CSS class string for a column given its descriptor. */
  function _colClasses(col, extra) {
    return [
      col.align === 'end'  ? 'table-cell--end'    : '',
      col.shrink            ? 'table-cell--shrink'  : '',
      col.nowrap            ? 'table-cell--nowrap'  : '',
      extra                 ? extra                 : '',
    ].filter(Boolean).join(' ');
  }

  /** Render a <th> for a column. */
  function _th(col) {
    const cls   = _colClasses(col, col.headerClass);
    const style = col.width ? ` style="width:${col.width}"` : '';
    const attrs = [cls && `class="${cls}"`, style].filter(Boolean).join('');
    return `<th${attrs ? ' ' + attrs : ''}>${col.label}</th>`;
  }

  /** Render a <td> for a column + cell value. */
  function _td(col, value) {
    const cls  = _colClasses(col, col.cellClass);
    const attr = cls ? ` class="${cls}"` : '';
    return `<td${attr}>${value ?? ''}</td>`;
  }

  /**
   * render({ columns, rows, options })
   * Returns the full table HTML as a string.
   */
  function render({ columns, rows, options = {} }) {
    const wrapClasses = [
      'table-wrap',
      options.clickable ? 'table-wrap--clickable-rows' : '',
      options.wrapClass || '',
    ].filter(Boolean).join(' ');

    const caption = options.caption
      ? `<caption class="visually-hidden">${options.caption}</caption>`
      : '';

    const thead = `<thead><tr>${columns.map(_th).join('')}</tr></thead>`;

    const tbody = '<tbody>' + rows.map(row => {
      if (row && !Array.isArray(row) && row.group !== undefined) {
        return `<tr class="table-group-row"><td colspan="${columns.length}">${row.group}</td></tr>`;
      }
      const tds = Array.isArray(row)
        ? row.map((cell, i) => _td(columns[i] || {}, cell)).join('')
        : columns.map(col => _td(col, row[col.id])).join('');
      return `<tr>${tds}</tr>`;
    }).join('') + '</tbody>';

    return `<div class="${wrapClasses}"><table>${caption}${thead}${tbody}</table></div>`;
  }

  /**
   * mount(id, spec)
   * Renders a table into the DOM element with the given id, replacing it entirely.
   * The id carries over to the rendered wrapper, so the same call can be made
   * again later to re-render the table with different data.
   */
  function mount(id, spec) {
    const el = document.getElementById(id);
    if (!el) { console.warn('DataTable.mount: element not found:', id); return; }
    const wrapper = document.createElement('div');
    wrapper.innerHTML = render(spec);
    const table = wrapper.firstElementChild;
    table.id = id;
    el.replaceWith(table);
  }

  /**
   * wrapOnly(innerHtml)
   * Wraps hand-authored <table> markup in the standard .table-wrap container.
   */
  function wrapOnly(innerHtml) {
    return `<div class="table-wrap">${innerHtml}</div>`;
  }

  return { render, mount, wrapOnly };
}());
