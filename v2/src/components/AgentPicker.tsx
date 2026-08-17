/**
 * Agent picker — switches the active agent/brand shown across the app.
 * Ported from v1's `buildAgentPickerHtml`/`selectAgentFromPicker` subnav
 * dropdown (index.html ~15521–15567), which only ever appeared alongside an
 * open Subnav — hence its home here rather than in the global Header.
 * No direct Flora equivalent for the avatar+name trigger, so this uses
 * Flora's `Menu` primitive with a custom render-prop trigger.
 */
import { Menu, Item, ItemGroup } from '@zendesk-ui/react-components';
import { useAgent } from '../state/AgentContext';

export function AgentPicker() {
  const { agentOptions, selectedAgentId, selectedAgent, setSelectedAgentId } = useAgent();

  return (
    <div className="subnav-agent-picker-wrap">
      <Menu
        button={(buttonProps) => (
          <button type="button" {...buttonProps} className="subnav-agent-picker-trigger">
            <span className="subnav-agent-picker-avatar subnav-agent-picker-avatar--img" aria-hidden="true">
              <img src={selectedAgent.iconSrc} alt="" />
            </span>
            <span className="subnav-agent-picker-name">{selectedAgent.label}</span>
            <svg
              className="subnav-agent-picker-chevron"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        )}
        onChange={(changes) => {
          const value = changes.selectedItems?.[0]?.value;
          if (value) setSelectedAgentId(value);
        }}
      >
        <ItemGroup aria-label="Switch agent">
          {agentOptions.map((agent) => (
            <Item key={agent.id} value={agent.id} isSelected={agent.id === selectedAgentId}>
              <span className="subnav-agent-picker-avatar subnav-agent-picker-avatar--img" aria-hidden="true">
                <img src={agent.iconSrc} alt="" />
              </span>
              <span className="subnav-agent-picker-name">{agent.label}</span>
            </Item>
          ))}
        </ItemGroup>
      </Menu>
    </div>
  );
}
