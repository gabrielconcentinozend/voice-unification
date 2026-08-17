/**
 * Copilot "Menu" view — opened via the header's hamburger toggle, ported
 * from the Figma Copilot Sheet frame (node 2374:30085 within 2374:30088). A
 * "Recommendations" nav row plus a "Conversations" / "Most recent" history
 * list. Conversation titles are static demo data (ported from the Figma
 * dump) — there's no chat backend in this prototype, so rows are decorative.
 */
import SparkleStrokeIcon from '@zendesk-ui/assets/icons/20px/sparkle-stroke.svg?react';
import BubblesIcon from '@zendesk-ui/assets/icons/20px/bubbles-stroke.svg?react';
import { useCopilot } from '../../state/CopilotContext';
import './CopilotMenuView.css';

const CONVERSATIONS = [
  'Getting started with Zendesk',
  'Auto email reply trigger for all new tickets',
  'Review unused macros',
  'Trigger creation requirements',
  'Account recommendations',
  'Create VIP tag',
  'Route VIP tickets trigger',
  'Create top priority ticket view',
  'Check intent setup',
  'Intent-based routing',
  'Intent setup analysis',
];

export function CopilotMenuView() {
  const { setView } = useCopilot();

  return (
    <div className="copilot-menu">
      <button type="button" className="copilot-menu__row copilot-menu__row--nav" onClick={() => setView('recommendations')}>
        <SparkleStrokeIcon aria-hidden="true" />
        <span>Recommendations</span>
      </button>
      <div className="copilot-menu__divider" />
      <div className="copilot-menu__history">
        <div className="copilot-menu__section-title">
          <BubblesIcon aria-hidden="true" />
          <span>Conversations</span>
        </div>
        <p className="copilot-menu__subsection">Most recent</p>
        {CONVERSATIONS.map((title) => (
          <button type="button" key={title} className="copilot-menu__row">
            <span>{title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
