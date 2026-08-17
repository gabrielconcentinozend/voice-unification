/**
 * Content rendered inside the Copilot `Sheet` (see AppShell.tsx). No chat
 * functionality exists yet — this is a placeholder shell that proves the
 * open/close wiring between the header's `CopilotHeaderButton` and the
 * `Sheet`, both synchronized through `copilotAPI` via `useCopilot()`.
 */
import { IconButton } from '@zendesk-ui/react-components';
import CloseIcon from '@zendesk-ui/assets/icons/20px/x.svg?react';
import { useCopilot } from '../state/CopilotContext';
import './CopilotPanel.css';

export function CopilotPanel() {
  const { close } = useCopilot();

  return (
    <div className="copilot-panel">
      <div className="copilot-panel__header">
        <h2 className="copilot-panel__title">Copilot</h2>
        <IconButton isBasic onClick={close}>
          <CloseIcon />
        </IconButton>
      </div>
      <div className="copilot-panel__body">
        <p>Ask Copilot for insights about your AI agents.</p>
      </div>
    </div>
  );
}
