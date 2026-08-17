/**
 * Simulation tests, ported from v1/index.html #page-testdeploy-simulation: an
 * illustrated zero-state ("No simulations yet") matching v1's document-sheet +
 * magnifier illustration and unboxed layout.
 */
import { StickyHeader } from '../../nav/StickyHeader';
import { ZeroStateIllu } from '../../components/ZeroStateIllu';

export function SimulationTestsPage() {
  return (
    <div className="simulation-tests-page">
      <StickyHeader pageId="testdeploy-simulation" />
      <div className="zero-state zero-state--tight zero-state--illustrated">
        <ZeroStateIllu />
        <p className="zero-state__title">No simulations yet</p>
        <p className="zero-state__desc">
          Create a simulation test to evaluate how your agent handles common scenarios
        </p>
        <div className="zero-state__cta">
          <button type="button" className="btn btn-primary">
            + Create simulation
          </button>
        </div>
      </div>
    </div>
  );
}
