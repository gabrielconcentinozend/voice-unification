/**
 * Agent picker — switches the active agent/brand shown across the app.
 * Ported from v1's `header-agent-wrap`/`selectHeaderAgent` header dropdown
 * (index.html ~9547–9553, 216–320), which sits in the top bar (not the
 * Subnav) on every non-Dashboard page — the Dashboard has its own brand
 * filter over the full agent table instead (see BrandFilter.tsx).
 * No direct Flora equivalent for the avatar+name+brand-tag trigger, so this
 * uses Flora's `Menu` primitive with a custom render-prop trigger.
 */
import { Menu, Item, ItemGroup } from '@zendesk-ui/react-components';
import { useAgent } from '../state/AgentContext';
import { BRAND_OPTIONS } from './BrandFilter';

export function AgentPicker() {
  const { agentOptions, selectedAgentId, selectedAgent, setSelectedAgentId } = useAgent();
  const brandLabel = BRAND_OPTIONS.find((b) => b.id === selectedAgent.brand)?.label;

  return (
    <div className="header-agent-wrap">
      <Menu
        button={(buttonProps) => (
          <button type="button" {...buttonProps} className="header-brand-selector">
            <span className="subnav-agent-picker-name">{selectedAgent.label}</span>
            {brandLabel && <span className="header-agent-tag">{brandLabel}</span>}
            <svg className="header-brand-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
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
