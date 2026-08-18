/**
 * Agent switch overlay, ported from v1's `#agentSwitchOverlay` markup +
 * `switchAgentWorkspace()` (index.html ~3906-3950, ~13166, ~15833-15872):
 * the workspace dims behind the incoming agent's mark while the profile is
 * swapped, so the change reads as a reload rather than content mutating under
 * the cursor. The staging (when the new agent is applied, when the overlay
 * fades) lives in state/AgentContext.tsx, as it did in v1's switch function.
 */
import type { AgentPickerOption } from '../state/agentTypes';

export function AgentSwitchOverlay({ agent, open }: { agent: AgentPickerOption; open: boolean }) {
  return (
    <div className={`agent-switch${open ? ' is-open' : ''}`} role="status" aria-live="polite">
      <div className="agent-switch__card">
        <span className="agent-switch__avatar" aria-hidden="true">
          <img src={agent.iconSrc} alt="" />
        </span>
        <span className="agent-switch__label">Switching to {agent.label}</span>
        <span className="agent-switch__bar" aria-hidden="true">
          <span />
        </span>
      </div>
    </div>
  );
}
