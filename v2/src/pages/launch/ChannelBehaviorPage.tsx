/**
 * Channel behavior, ported from v1/index.html #page-deploy-settings (lines
 * 11361-11413) — a per-channel messaging config form: an "article sources"
 * toggle (reuses global `.toggle`), a response-delay stepper, and a message
 * length select. The header's "Preview" CTA (wired via pageHeaderConfig's
 * `deploy-settings` entry) and this page's own "Edit messaging widget"
 * button both open a widget preview side panel, ported from v1's
 * `#widgetPreviewPanel` markup (~line 20153) and
 * `openWidgetPreviewPanel()`/`toggleWidgetPreviewPanel()` (~line 20848).
 *
 * Simplified from v1: the preview panel is local page state (`previewOpen`)
 * instead of v1's imperative `.body.panel-open`/`.animate-content` DOM
 * dance, and it renders a single static mock message rather than v1's
 * fade-in-on-open message list. The "Message length" control is a native
 * `<select>` (global `.form-select`) instead of porting v1's hand-rolled
 * `.chb-dropdown` open/close/selection state machine — same choice, less
 * bespoke plumbing.
 */
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { StickyHeader } from '../../nav/StickyHeader';
import { useAgent } from '../../state/AgentContext';
import './ChannelBehaviorPage.css';

export function ChannelBehaviorPage() {
  const { channelId } = useParams<{ channelId: string }>();
  const { selectedAgent } = useAgent();

  const [previewOpen, setPreviewOpen] = useState(false);
  const [articleSources, setArticleSources] = useState(true);
  const [responseDelay, setResponseDelay] = useState(3);
  const [messageLength, setMessageLength] = useState<'longer' | 'shorter'>('longer');

  return (
    <div className="channel-behavior-page">
      <StickyHeader pageId="deploy-settings" onCtaClick={() => setPreviewOpen((v) => !v)} />

      {channelId && (
        <p className="page-desc">
          Configure how {selectedAgent.label} behaves on the <strong>{channelId}</strong> channel.
        </p>
      )}

      <div className="chb-layout">
        <div className="chb-main">
          <div className="chb-section-header">
            <p className="chb-section-title">Messaging behavior</p>
            <button type="button" className="btn btn-basic btn-sm" onClick={() => setPreviewOpen(true)}>
              Edit messaging widget
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </button>
          </div>

          <div className="chb-card">
            <div className="chb-card-text">
              <p className="chb-card-label">Article sources</p>
              <p className="chb-card-desc">Always show article sources in the footer of messages</p>
            </div>
            <div
              className={`toggle${articleSources ? ' on' : ''}`}
              role="switch"
              aria-checked={articleSources}
              aria-label="Always show article sources"
              tabIndex={0}
              onClick={() => setArticleSources((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setArticleSources((v) => !v);
                }
              }}
            >
              <span className="toggle-label toggle-no">Off</span>
              <span className="toggle-label toggle-yes">On</span>
            </div>
          </div>

          <div className="chb-card">
            <div className="chb-card-text">
              <p className="chb-card-label">Response delay</p>
              <p className="chb-card-desc">Add a delay to make responses feel more natural</p>
            </div>
            <div className="chb-stepper-group">
              <button
                type="button"
                className="chb-stepper-btn"
                aria-label="Decrease"
                onClick={() => setResponseDelay((v) => Math.max(0, v - 1))}
              >
                <svg viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
                </svg>
              </button>
              <span className="chb-stepper-value">{responseDelay}</span>
              <button
                type="button"
                className="chb-stepper-btn"
                aria-label="Increase"
                onClick={() => setResponseDelay((v) => Math.min(10, v + 1))}
              >
                <svg viewBox="0 0 12 12" fill="none">
                  <path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
                </svg>
              </button>
              <span className="chb-stepper-unit">Seconds</span>
            </div>
          </div>

          <div className="chb-card">
            <div className="chb-card-text">
              <p className="chb-card-label">Message length</p>
              <p className="chb-card-desc">Send a series of shorter messages or a single longer message</p>
            </div>
            <select
              className="form-input form-select chb-length-select"
              value={messageLength}
              onChange={(e) => setMessageLength(e.target.value as 'longer' | 'shorter')}
              aria-label="Message length"
            >
              <option value="longer">Longer messages</option>
              <option value="shorter">Shorter messages</option>
            </select>
          </div>
        </div>
      </div>

      {previewOpen && <div className="chb-preview-scrim" onClick={() => setPreviewOpen(false)} aria-hidden="true" />}

      <div className={`chb-preview-panel${previewOpen ? ' open' : ''}`} aria-hidden={!previewOpen}>
        <header className="chb-preview-panel-header">
          <h2 className="chb-preview-panel-title">Widget Preview</h2>
          <button type="button" className="chb-preview-panel-close" aria-label="Close" onClick={() => setPreviewOpen(false)}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </header>
        <div className="chb-preview-panel-body">
          <div className="chb-widget-preview">
            <div className="chb-widget-header">
              <div className="chb-widget-logo">
                <img src={selectedAgent.iconSrc} alt={selectedAgent.label} />
              </div>
              <div className="chb-widget-info">
                <p className="chb-widget-title">{selectedAgent.label}</p>
                <p className="chb-widget-subtitle">Serving your needs 24/7</p>
              </div>
            </div>
            <div className="chb-widget-body">
              <div className="chb-msg">
                <div className="chb-msg-avatar">
                  <img src={selectedAgent.iconSrc} alt={selectedAgent.label} />
                </div>
                <div className="chb-msg-content">
                  <div className="chb-msg-label">
                    <span>{selectedAgent.label}</span>
                  </div>
                  <div className="chb-msg-bubble">
                    <p className="chb-msg-text">
                      {selectedAgent.label} connects riders, drivers, restaurants, and businesses through one mobility
                      platform. How can I help with your journey today?
                    </p>
                    {articleSources && <div className="chb-msg-sources">View sources</div>}
                  </div>
                </div>
              </div>
            </div>
            <div className="chb-widget-composer">
              <div className="chb-widget-attach">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
                </svg>
              </div>
              <div className="chb-widget-input">Type a message</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
