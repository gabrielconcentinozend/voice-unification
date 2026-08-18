/**
 * Search rules, ported from v1/index.html #page-skills-search: an illustrated
 * zero-state ("No search rules yet") matching v1's document-sheet + magnifier
 * illustration and unboxed layout.
 */
import { StickyHeader } from '../../nav/StickyHeader';
import { ZeroStateIllu } from '../../components/ZeroStateIllu';

export function SearchRulesPage() {
  return (
    <div className="search-rules-page">
      <StickyHeader pageId="skills-search" />
      <div className="zero-state zero-state--tight zero-state--illustrated">
        <ZeroStateIllu />
        <p className="zero-state__title">No search rules yet</p>
        <p className="zero-state__desc">Create a search rule to get started</p>
        <div className="zero-state__cta">
          <button type="button" className="btn btn-primary">
            + Create search rule
          </button>
        </div>
      </div>
    </div>
  );
}
