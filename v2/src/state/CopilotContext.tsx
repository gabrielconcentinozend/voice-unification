/**
 * Copilot side-panel state: open/closed, expanded ('page' vs 'default'
 * Sheet), and which of the three Figma-defined views (Home/Menu/
 * Recommendations — see components/copilot/) is showing.
 *
 * `isOpen` mirrors `@zendesk-ui/ai-assistant-chat`'s `copilotAPI` event bus —
 * the same bus `CopilotHeaderButton` (in AppShell's Header) subscribes to —
 * rather than owning independent state, so the header trigger and the
 * `Sheet` it opens/closes (see AppShell.tsx) always agree. `open`/`close`/
 * `toggle` dispatch onto that bus instead of setting local state directly;
 * the subscription below is what actually updates `isOpen`.
 */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { copilotAPI } from '@zendesk-ui/ai-assistant-chat';

/**
 * The three views defined by the Figma Copilot Sheet frame (node 2374:30088):
 * Home (welcome + quick prompts), Menu (hamburger nav: Recommendations link +
 * conversation history), Recommendations (search + recommendation cards).
 */
export type CopilotPanelView = 'home' | 'menu' | 'recommendations';

interface CopilotContextValue {
  isOpen: boolean;
  isFull: boolean;
  view: CopilotPanelView;
  open: () => void;
  close: () => void;
  toggle: () => void;
  toggleFull: () => void;
  setFull: (full: boolean) => void;
  setView: (view: CopilotPanelView) => void;
}

const CopilotContext = createContext<CopilotContextValue | null>(null);

export function CopilotProvider({ children }: { children: ReactNode }) {
  // Default closed, matching the persisted 'copilot-open' state main.tsx
  // seeds on first app load (CopilotHeaderButton reads that same default).
  const [isOpen, setIsOpen] = useState(false);
  const [isFull, setIsFull] = useState(false);
  const [view, setView] = useState<CopilotPanelView>('home');

  useEffect(
    () =>
      copilotAPI.subscribeToEvents((event) => {
        switch (event.type) {
          case 'open':
            setIsOpen(true);
            break;
          case 'close':
            // Always land back on Home the next time the panel opens.
            setIsOpen(false);
            setIsFull(false);
            setView('home');
            break;
          case 'toggle':
            setIsOpen((v) => !v);
            break;
          default:
            break;
        }
      }),
    [],
  );

  const value = useMemo<CopilotContextValue>(
    () => ({
      isOpen,
      isFull,
      view,
      open: () => copilotAPI.open(),
      close: () => copilotAPI.close(),
      toggle: () => copilotAPI.toggle(),
      toggleFull: () => setIsFull((v) => !v),
      setFull: setIsFull,
      setView,
    }),
    [isOpen, isFull, view],
  );

  return <CopilotContext.Provider value={value}>{children}</CopilotContext.Provider>;
}

export function useCopilot(): CopilotContextValue {
  const ctx = useContext(CopilotContext);
  if (!ctx) throw new Error('useCopilot must be used within a CopilotProvider');
  return ctx;
}
