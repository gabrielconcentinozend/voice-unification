/**
 * Home dashboard brand filter, ported from v1's `renderHomeBrandFilterMenu`/
 * `toggleHomeBrandFilterMenu`/`setBrandFilter` (index.html ~16014–16121).
 * Narrows the AI agents table by brand; also narrows which agent can be
 * active (see AgentContext.setBrandFilter).
 */
import { useState } from 'react';
import { useAgent } from '../state/AgentContext';

export const BRAND_OPTIONS = [
  { id: 'all', label: 'All brands' },
  { id: 'uber', label: 'Uber' },
  { id: 'uber-eats', label: 'Uber Eats' },
  { id: 'uber-freight', label: 'Uber Freight' },
  { id: 'uber-fleet', label: 'Uber Fleet' },
];

export function BrandFilter() {
  const { brandFilter, setBrandFilter } = useAgent();
  const [open, setOpen] = useState(false);
  const current = BRAND_OPTIONS.find((b) => b.id === brandFilter) ?? BRAND_OPTIONS[0];

  return (
    <div className="filter-dropdown">
      <button
        type="button"
        className={`filter-btn${brandFilter !== 'all' ? ' is-active' : ''}`}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{current.label}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <div className="filter-menu" role="menu" aria-label="Filter agents by brand" hidden={!open}>
        <p className="filter-menu__label">Brand</p>
        {BRAND_OPTIONS.map((brand) => (
          <button
            key={brand.id}
            type="button"
            className="filter-menu__option"
            role="menuitemradio"
            aria-checked={brand.id === brandFilter}
            onClick={() => {
              setBrandFilter(brand.id);
              setOpen(false);
            }}
          >
            <svg
              className="filter-menu__check"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="3 8.5 6.5 12 13 4" />
            </svg>
            {brand.label}
          </button>
        ))}
      </div>
    </div>
  );
}
