/**
 * Copilot "Home" view — the default state of the Copilot Sheet, ported from
 * the Figma Copilot Sheet frame (node 2374:30086 within 2374:30088). Sparkle
 * + welcome title, quick-prompt suggestions, a "Powered by AI" disclaimer,
 * and a prompt input pinned at the bottom.
 *
 * Uses @zendesk-ui/ai-assistant-chat's public exports where they fit:
 * `SparkleIcon` (title icon) and `QuickPrompt` (suggestion pills — Figma's
 * pills have no leading icon, so `showIcon={false}`, confirmed against
 * QuickPrompt's source).
 *
 * No chat backend exists in this prototype (v2 is static/demo throughout),
 * so quick prompts and the input are decorative — clicking/sending doesn't
 * start a real conversation, matching every other page in the app.
 */
import { useState } from 'react';
import { SparkleIcon, QuickPrompt } from '@zendesk-ui/ai-assistant-chat';
import InfoIcon from '@zendesk-ui/assets/icons/20px/info-circle-stroke.svg?react';
import SendIcon from '@zendesk-ui/assets/icons/20px/paper-plane-fill.svg?react';
import './CopilotHomeView.css';

const QUICK_PROMPTS = ['Route specific ticket to assignee', 'Create a view of pending status tickets', 'Explain intent'];

export function CopilotHomeView() {
  const [draft, setDraft] = useState('');

  const send = () => {
    // Decorative — no chat backend to send to; just clears the composer.
    setDraft('');
  };

  return (
    <div className="copilot-home">
      <div className="copilot-home__gradient" aria-hidden="true" />
      <div className="copilot-home__content">
        <div className="copilot-home__title">
          <SparkleIcon aria-hidden="true" />
          <p>How can I help?</p>
        </div>
        <div className="copilot-home__prompts">
          {QUICK_PROMPTS.map((prompt) => (
            <QuickPrompt key={prompt} showIcon={false} onClick={() => setDraft(prompt)}>
              {prompt}
            </QuickPrompt>
          ))}
        </div>
      </div>
      <div className="copilot-home__disclaimer">
        <InfoIcon aria-hidden="true" />
        <span>Powered by AI</span>
      </div>
      <div className="copilot-home__footer">
        <div className="copilot-home__input">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && draft.trim()) send();
            }}
            placeholder="Ask admin copilot"
          />
          <button type="button" aria-label="Send" disabled={!draft.trim()} onClick={send}>
            <SendIcon aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
