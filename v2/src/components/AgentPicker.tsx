/**
 * Agent picker — switches the active agent/brand shown across the app.
 * Ported from v1's `header-agent-wrap`/`selectHeaderAgent` header dropdown
 * (index.html ~9547–9553, 216–320, 15983–15997), which sits in the top bar
 * (not the Subnav) on every non-Dashboard page — the Dashboard has its own
 * brand filter over the full agent table instead (see BrandFilter.tsx).
 * Flora has no equivalent of v1's listbox — full-bleed brand bands over
 * avatar+label options — so this keeps v1's own markup and CSS
 * (`.header-agent-menu`/`-group`/`-option`, index.html ~283–319) and handles
 * open/close the way v1's toggleHeaderAgentMenu/closeHeaderAgentMenu did.
 */
import { Fragment, useEffect, useRef, useState } from 'react';
import { useAgent } from '../state/AgentContext';
import { BRAND_OPTIONS } from './BrandFilter';

export function AgentPicker() {
  const { agentOptions, selectedAgentId, selectedAgent, setSelectedAgentId } = useAgent();
  const [isOpen, setIsOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const brandLabel = BRAND_OPTIONS.find((b) => b.id === selectedAgent.brand)?.label;
  const brandGroups = BRAND_OPTIONS.filter((brand) => brand.id !== 'all')
    .map((brand) => ({ brand, agents: agentOptions.filter((agent) => agent.brand === brand.id) }))
    .filter((group) => group.agents.length > 0);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <div className={`header-agent-wrap${isOpen ? ' open' : ''}`} ref={wrapRef}>
      <button
        type="button"
        className="header-brand-selector"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="subnav-agent-picker-name">{selectedAgent.label}</span>
        {brandLabel && <span className="header-agent-tag">{brandLabel}</span>}
        <svg className="header-brand-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="header-agent-menu" role="listbox" aria-label="Select agent">
        {brandGroups.map(({ brand, agents }) => (
          <Fragment key={brand.id}>
            <div className="header-agent-group" role="presentation">
              {brand.label}
            </div>
            {agents.map((agent) => {
              const isSelected = agent.id === selectedAgentId;
              return (
                <button
                  key={agent.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`header-agent-option${isSelected ? ' selected' : ''}`}
                  onClick={() => {
                    setSelectedAgentId(agent.id);
                    setIsOpen(false);
                  }}
                >
                  <span className="subnav-agent-picker-avatar subnav-agent-picker-avatar--img" aria-hidden="true">
                    <img src={agent.iconSrc} alt="" />
                  </span>
                  <span>{agent.label}</span>
                </button>
              );
            })}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
