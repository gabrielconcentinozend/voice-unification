/**
 * Entities, ported from v1/index.html #page-skills-entities: an illustrated
 * zero-state ("No entities yet") matching v1's document-sheet + magnifier
 * illustration and unboxed layout.
 */
import { StickyHeader } from '../../nav/StickyHeader';
import { ZeroStateIllu } from '../../components/ZeroStateIllu';

export function EntitiesPage() {
  return (
    <div className="entities-page">
      <StickyHeader pageId="skills-entities" />
      <div className="zero-state zero-state--tight zero-state--illustrated">
        <ZeroStateIllu />
        <p className="zero-state__title">No entities yet</p>
        <p className="zero-state__desc">Create an entity to get started</p>
        <div className="zero-state__cta">
          <button type="button" className="btn btn-primary">
            + Create entity
          </button>
        </div>
      </div>
    </div>
  );
}
