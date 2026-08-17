/**
 * A/B testing, ported from v1/index.html #page-testdeploy-ab: a zero-state
 * card ("No A/B tests yet") using the ported `.zero-state` classes.
 */
import { StickyHeader } from '../../nav/StickyHeader';

export function AbTestingPage() {
  return (
    <div className="ab-testing-page">
      <StickyHeader pageId="testdeploy-ab" />
      <div className="zero-state zero-state--tight" data-use-illu>
        <p className="zero-state__title">No A/B tests yet</p>
        <p className="zero-state__desc">Create an A/B test to compare agent variants</p>
        <div className="zero-state__cta">
          <button type="button" className="btn btn-primary">
            Create A/B test
          </button>
        </div>
      </div>
    </div>
  );
}
