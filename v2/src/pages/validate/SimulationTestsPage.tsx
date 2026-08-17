/**
 * Simulation tests, ported from v1/index.html #page-testdeploy-simulation: a
 * zero-state card ("No simulations yet") using the ported `.zero-state` classes.
 */
import { StickyHeader } from '../../nav/StickyHeader';

export function SimulationTestsPage() {
  return (
    <div className="simulation-tests-page">
      <StickyHeader pageId="testdeploy-simulation" />
      <div className="zero-state zero-state--tight" data-use-illu>
        <p className="zero-state__title">No simulations yet</p>
        <p className="zero-state__desc">
          Run scenario-based simulations against your AI agent to validate behaviour at scale
        </p>
        <div className="zero-state__cta">
          <button type="button" className="btn btn-primary">
            Create simulation
          </button>
        </div>
      </div>
    </div>
  );
}
