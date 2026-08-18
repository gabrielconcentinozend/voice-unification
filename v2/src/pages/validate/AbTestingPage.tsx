/**
 * A/B testing, ported from v1/index.html #page-testdeploy-ab: an illustrated
 * zero-state ("No A/B tests yet") matching v1's document-sheet + magnifier
 * illustration and unboxed layout.
 */
import { StickyHeader } from '../../nav/StickyHeader';
import { ZeroStateIllu } from '../../components/ZeroStateIllu';

export function AbTestingPage() {
  return (
    <div className="ab-testing-page">
      <StickyHeader pageId="testdeploy-ab" />
      <div className="zero-state zero-state--tight zero-state--illustrated">
        <ZeroStateIllu />
        <p className="zero-state__title">No A/B tests yet</p>
        <p className="zero-state__desc">Create an A/B test to compare agent variants</p>
        <div className="zero-state__cta">
          <button type="button" className="btn btn-primary">
            + Create A/B test
          </button>
        </div>
      </div>
    </div>
  );
}
