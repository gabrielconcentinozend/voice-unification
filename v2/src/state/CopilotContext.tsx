/**
 * Copilot side-panel state, ported from v1's `openCopilotPanel`/`closeCopilotPanel`/
 * `toggleCopilotPanel`, `toggleCopilotPanelFull`, `setCopilotPanelView`,
 * `toggleCopilotSubpanel`/`setCopilotSubpanelView` (index.html shared JS).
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

export type CopilotPanelView = 'chat' | 'history';
export type CopilotSubpanelView = null | 'attach' | 'sources';

interface CopilotContextValue {
  isOpen: boolean;
  isFull: boolean;
  view: CopilotPanelView;
  subpanel: CopilotSubpanelView;
  open: () => void;
  close: () => void;
  toggle: () => void;
  toggleFull: () => void;
  setFull: (full: boolean) => void;
  setView: (view: CopilotPanelView) => void;
  setSubpanel: (subpanel: CopilotSubpanelView) => void;
}

const CopilotContext = createContext<CopilotContextValue | null>(null);

export function CopilotProvider({ children }: { children: ReactNode }) {
  // Default closed, matching the persisted 'copilot-open' state main.tsx
  // seeds on first app load (CopilotHeaderButton reads that same default).
  const [isOpen, setIsOpen] = useState(false);
  const [isFull, setIsFull] = useState(false);
  const [view, setView] = useState<CopilotPanelView>('chat');
  const [subpanel, setSubpanel] = useState<CopilotSubpanelView>(null);

  useEffect(
    () =>
      copilotAPI.subscribeToEvents((event) => {
        switch (event.type) {
          case 'open':
            setIsOpen(true);
            break;
          case 'close':
            setIsOpen(false);
            setIsFull(false);
            setSubpanel(null);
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
      subpanel,
      open: () => copilotAPI.open(),
      close: () => copilotAPI.close(),
      toggle: () => copilotAPI.toggle(),
      toggleFull: () => setIsFull((v) => !v),
      setFull: setIsFull,
      setView,
      setSubpanel,
    }),
    [isOpen, isFull, view, subpanel],
  );

  return <CopilotContext.Provider value={value}>{children}</CopilotContext.Provider>;
}

export function useCopilot(): CopilotContextValue {
  const ctx = useContext(CopilotContext);
  if (!ctx) throw new Error('useCopilot must be used within a CopilotProvider');
  return ctx;
}
