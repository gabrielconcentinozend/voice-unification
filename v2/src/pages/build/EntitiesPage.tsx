/**
 * Entities, ported from v1/index.html #page-skills-entities: a zero-state
 * card ("No entities yet") using the ported `.zero-state` classes.
 */
import { StickyHeader } from '../../nav/StickyHeader';

export function EntitiesPage() {
  return (
    <div className="entities-page">
      <StickyHeader pageId="skills-entities" />
      <div className="zero-state zero-state--tight">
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
