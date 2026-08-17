/**
 * Search rules, ported from v1/index.html #page-skills-search: a zero-state
 * card ("No search rules yet") using the ported `.zero-state` classes.
 */
import { StickyHeader } from '../../nav/StickyHeader';

export function SearchRulesPage() {
  return (
    <div className="search-rules-page">
      <StickyHeader pageId="skills-search" />
      <div className="zero-state zero-state--tight">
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
