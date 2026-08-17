/**
 * Content rendered inside the Copilot `Sheet` (see AppShell.tsx). No chat
 * functionality exists yet — this is a placeholder shell that proves the
 * open/close/expand wiring between the header's `CopilotHeaderButton`, this
 * panel's own controls, and the `Sheet`, all synchronized through
 * `copilotAPI` via `useCopilot()`.
 *
 * `Sheet.ExpandButton` must render as a child of `Sheet` — it reads
 * `expansion`/`onExpansionChange` off the `SheetProvider` context `Sheet`
 * wraps around its children, not from props.
 * https://github.com/zendesk/ui/blob/main/packages/stable/Navigation/src/elements/SheetExpandButton.tsx
 */
import { IconButton } from '@zendesk-ui/react-components';
import { Sheet } from '@zendesk-ui/navigation';
import CloseIcon from '@zendesk-ui/assets/icons/20px/x.svg?react';
import { useCopilot } from '../state/CopilotContext';
import './CopilotPanel.css';

export function CopilotPanel() {
  const { close } = useCopilot();

  return (
    <div className="copilot-panel">
      <div className="copilot-panel__header">
        <h2 className="copilot-panel__title">Copilot</h2>
        <div className="copilot-panel__header-actions">
          <Sheet.ExpandButton />
          <IconButton isBasic onClick={close}>
            <CloseIcon />
          </IconButton>
        </div>
      </div>
      <div className="copilot-panel__body">
        <p>Ask Copilot for insights about your AI agents.</p>
      </div>
    </div>
  );
}
