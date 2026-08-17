/**
 * Toasts + unsaved-changes save bar, ported from v1's `showToast`,
 * `commitToastMessage`, `dismissToasts`, `hideSaveBar` (index.html shared JS).
 */
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export interface Toast {
  id: number;
  message: string;
  tone: 'success' | 'error' | 'info';
}

interface ToastContextValue {
  toasts: Toast[];
  showToast: (message: string, tone?: Toast['tone']) => void;
  dismissToast: (id: number) => void;
  /** Unsaved-changes save bar shown above the page footer. */
  saveBarVisible: boolean;
  showSaveBar: () => void;
  hideSaveBar: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

let nextToastId = 1;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [saveBarVisible, setSaveBarVisible] = useState(false);

  const showToast = useCallback((message: string, tone: Toast['tone'] = 'success') => {
    const id = nextToastId++;
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const value = useMemo<ToastContextValue>(
    () => ({
      toasts,
      showToast,
      dismissToast,
      saveBarVisible,
      showSaveBar: () => setSaveBarVisible(true),
      hideSaveBar: () => setSaveBarVisible(false),
    }),
    [toasts, showToast, dismissToast, saveBarVisible],
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToasts(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToasts must be used within a ToastProvider');
  return ctx;
}
