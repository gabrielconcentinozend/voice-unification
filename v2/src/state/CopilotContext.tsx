/**
 * Copilot side-panel state, ported from v1's `openCopilotPanel`/`closeCopilotPanel`/
 * `toggleCopilotPanel`, `toggleCopilotPanelFull`, `setCopilotPanelView`,
 * `toggleCopilotSubpanel`/`setCopilotSubpanelView` (index.html shared JS).
 */
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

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
  setView: (view: CopilotPanelView) => void;
  setSubpanel: (subpanel: CopilotSubpanelView) => void;
}

const CopilotContext = createContext<CopilotContextValue | null>(null);

export function CopilotProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isFull, setIsFull] = useState(false);
  const [view, setView] = useState<CopilotPanelView>('chat');
  const [subpanel, setSubpanel] = useState<CopilotSubpanelView>(null);

  const value = useMemo<CopilotContextValue>(
    () => ({
      isOpen,
      isFull,
      view,
      subpanel,
      open: () => setIsOpen(true),
      close: () => {
        setIsOpen(false);
        setIsFull(false);
        setSubpanel(null);
      },
      toggle: () => setIsOpen((v) => !v),
      toggleFull: () => setIsFull((v) => !v),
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
