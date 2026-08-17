/**
 * Static filter pill, ported from v1's repeated `<div class="filter-chip">` markup
 * (e.g. index.html ~10336-10340). v1 wired these to dropdown menus per page; these
 * three ported pages don't have that filtering logic yet, so the chips render as
 * inert, decorative controls — matching how v1 itself never gave `monitor-journey`,
 * `monitor-reasons`, or `monitor-resolutions` working filter menus either.
 */
export function FilterChip({ label, value }: { label: string; value?: string }) {
  return (
    <div className="filter-chip">
      {label} {value && <span style={{ opacity: 0.7 }}>{value}</span>}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  );
}
