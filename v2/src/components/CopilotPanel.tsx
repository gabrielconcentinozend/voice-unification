/**
 * Content rendered inside the Copilot `Sheet` (see AppShell.tsx). Shell +
 * router for the three views defined by the Figma Copilot Sheet frame
 * (node 2374:30088 — https://www.figma.com/design/jhiGNJ2ettY41F7o31LfLE/CX-agent?node-id=2374-30088):
 * Home, Menu, and Recommendations — see components/copilot/.
 *
 * Header left control follows the Figma reference: Home and Menu both show a
 * hamburger toggle (Home ⇄ Menu); Recommendations replaces it with a
 * back-chevron (→ Menu) plus a visible title, matching the three reference
 * screenshots.
 *
 * `Sheet.ExpandButton` must render as a child of `Sheet` — it reads
 * `expansion`/`onExpansionChange` off the `SheetProvider` context `Sheet`
 * wraps around its children, not from props.
 * https://github.com/zendesk/ui/blob/main/packages/stable/Navigation/src/elements/SheetExpandButton.tsx
 */
import { IconButton } from '@zendesk-ui/react-components';
import { Sheet } from '@zendesk-ui/navigation';
import CloseIcon from '@zendesk-ui/assets/icons/20px/x.svg?react';
import MenuIcon from '@zendesk-ui/assets/icons/20px/align-justify.svg?react';
import BackIcon from '@zendesk-ui/assets/icons/20px/chevron-left.svg?react';
import { useCopilot } from '../state/CopilotContext';
import { CopilotHomeView } from './copilot/CopilotHomeView';
import { CopilotMenuView } from './copilot/CopilotMenuView';
import { CopilotRecommendationsView } from './copilot/CopilotRecommendationsView';
import './CopilotPanel.css';

export function CopilotPanel() {
  const { close, view, setView } = useCopilot();
  const isRecommendations = view === 'recommendations';

  return (
    <div className="copilot-panel">
      <div className="copilot-panel__header">
        <div className="copilot-panel__header-start">
          {isRecommendations ? (
            <IconButton isBasic onClick={() => setView('menu')} aria-label="Back">
              <BackIcon />
            </IconButton>
          ) : (
            <IconButton isBasic onClick={() => setView(view === 'home' ? 'menu' : 'home')} aria-label="Menu">
              <MenuIcon />
            </IconButton>
          )}
          {isRecommendations && <h2 className="copilot-panel__title">Recommendations</h2>}
        </div>
        <div className="copilot-panel__header-actions">
          <Sheet.ExpandButton />
          <IconButton isBasic onClick={close} aria-label="Close">
            <CloseIcon />
          </IconButton>
        </div>
      </div>
      <div className="copilot-panel__body">
        {view === 'home' && <CopilotHomeView />}
        {view === 'menu' && <CopilotMenuView />}
        {view === 'recommendations' && <CopilotRecommendationsView />}
      </div>
    </div>
  );
}
