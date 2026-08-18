/**
 * Global active-agent + brand-filter state, ported from v1's module-level
 * `selectedAgentId` plus `selectHeaderAgent`/`selectAgentFromPicker`/
 * `setBrandFilter`/`syncAgentToSelectedBrand` (index.html ~15521–15616).
 *
 * v1 rewrote DOM regions imperatively on every agent switch (applyAgentProfile).
 * Here the active agent/profile is just state — pages that depend on it read
 * `useAgent()` and re-render naturally.
 */
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AgentSwitchOverlay } from '../components/AgentSwitchOverlay';
import { AGENT_PICKER_OPTIONS, AGENT_PLATFORMS, AGENT_PROFILES, DEFAULT_AGENT_ID, agentPlatform, agentProfile } from './agentProfiles';
import type { AgentPickerOption, AgentPlatform, AgentProfile } from './agentTypes';

/* v1's switchAgentWorkspace() timings (index.html ~15858-15871): the profile is
   written under the overlay, which then holds a beat before fading out. */
const APPLY_AT = 420;
const FADE_AT = 700;
const UNMOUNT_AT = 960;

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface AgentContextValue {
  agentOptions: AgentPickerOption[];
  selectedAgentId: string;
  selectedAgent: AgentPickerOption;
  profile: AgentProfile;
  platform: AgentPlatform;
  /** Brand filter used on the Home dashboard (defaults to the selected agent's brand). */
  brandFilter: string;
  setSelectedAgentId: (id: string) => void;
  setBrandFilter: (brand: string) => void;
}

const AgentContext = createContext<AgentContextValue | null>(null);

export function AgentProvider({ children }: { children: ReactNode }) {
  const [selectedAgentId, setSelectedAgentIdState] = useState(DEFAULT_AGENT_ID);
  // v1's selectedBrandId: independent of the agent, defaults to 'all'. Setting
  // it narrows which agent can be active (syncAgentToSelectedBrand) — the
  // relationship runs brand → agent, never agent → brand.
  const [brandFilter, setBrandFilterState] = useState('all');
  // The overlay's own fade is a class change, so it needs a beat mounted-but-closed
  // before opening and again before it goes away (v1's requestAnimationFrame +
  // `is-open` removal ahead of `hidden`).
  const [switching, setSwitching] = useState<{ agent: AgentPickerOption; open: boolean } | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const setSelectedAgentId = (id: string) => {
    const option = AGENT_PICKER_OPTIONS.find((a) => a.id === id);
    if (!option || id === selectedAgentId || prefersReducedMotion()) {
      setSelectedAgentIdState(id);
      return;
    }

    timers.current.forEach(clearTimeout);
    timers.current = [];
    setSwitching({ agent: option, open: false });
    requestAnimationFrame(() => setSwitching((s) => (s ? { ...s, open: true } : s)));
    timers.current = [
      window.setTimeout(() => setSelectedAgentIdState(id), APPLY_AT),
      window.setTimeout(() => setSwitching((s) => (s ? { ...s, open: false } : s)), FADE_AT),
      window.setTimeout(() => setSwitching(null), UNMOUNT_AT),
    ];
  };

  const setBrandFilter = (brand: string) => {
    setBrandFilterState(brand);
    if (brand === 'all') return;
    const available = AGENT_PICKER_OPTIONS.filter((a) => a.brand === brand);
    setSelectedAgentIdState((current) => (available.some((a) => a.id === current) ? current : available[0]?.id ?? current));
  };

  const value = useMemo<AgentContextValue>(() => {
    const selectedAgent = AGENT_PICKER_OPTIONS.find((a) => a.id === selectedAgentId) ?? AGENT_PICKER_OPTIONS[0];
    return {
      agentOptions: AGENT_PICKER_OPTIONS,
      selectedAgentId,
      selectedAgent,
      profile: agentProfile(selectedAgentId),
      platform: agentPlatform(selectedAgentId),
      brandFilter,
      setSelectedAgentId,
      setBrandFilter,
    };
  }, [selectedAgentId, brandFilter]);

  return (
    <AgentContext.Provider value={value}>
      {children}
      {switching && <AgentSwitchOverlay agent={switching.agent} open={switching.open} />}
    </AgentContext.Provider>
  );
}

export function useAgent(): AgentContextValue {
  const ctx = useContext(AgentContext);
  if (!ctx) throw new Error('useAgent must be used within an AgentProvider');
  return ctx;
}

export { AGENT_PROFILES, AGENT_PLATFORMS };
