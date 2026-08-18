/**
 * Procedure detail editor, ported from v1/index.html #page-procedure-detail
 * (lines 10889–11320+): a full-bleed document editor (header, formatting
 * toolbar, step/logic document body) with a right-hand config rail toggled
 * by a `.pd-nav` icon strip. No Flora equivalent for any of this — it's a
 * fully bespoke editor, built from the ported `.pd-*` classes in
 * ProcedureDetailPage.css.
 *
 * Fidelity note: v1's document body runs to ~400 lines covering multiple
 * sections ("Check eligibility", "Process refund", "Wrap up", …). This port
 * reproduces "1. Check eligibility" in full — including its nested
 * conditional logic block — to prove the pattern; the remaining sections
 * follow the same `.pd-section`/`.pd-step`/`.pd-logic` shapes and can be
 * added the same way.
 */
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TabSwitch } from '../../components/TabSwitch';
import './ProcedureDetailPage.css';

const CHANNEL_ITEMS = [
  { label: 'Messaging', value: 'messaging' },
  { label: 'Email', value: 'email' },
  { label: 'Voice', value: 'voice' },
];

/**
 * The context strip, matching v1's own set and order (index.html 11295-11316),
 * using the same exported glyphs. Only Details has a rail behind it here — v1's
 * other panels were unbuilt there too, so the rest are toggles with no content.
 */
type PanelKey = 'details' | 'history' | 'logic' | 'actions' | 'use-cases' | 'variables';

const PANEL_NAV: { key: string; label?: string; icon?: string; sep?: true }[] = [
  { key: 'details', label: 'Details', icon: '/assets/procedure-panel/details.svg' },
  { key: 'history', label: 'History', icon: '/assets/procedure-panel/history.svg' },
  { key: 'sep-1', sep: true },
  { key: 'logic', label: 'Logic and knowledge', icon: '/assets/procedure-panel/logic.svg' },
  { key: 'sep-2', sep: true },
  { key: 'actions', label: 'Actions', icon: '/assets/procedure-panel/actions.svg' },
  { key: 'use-cases', label: 'Use cases and templates', icon: '/assets/procedure-panel/use-cases.svg' },
  { key: 'variables', label: 'Variables', icon: '/assets/procedure-panel/variables.svg' },
];

export function ProcedureDetailPage() {
  const { procedureId } = useParams();
  const navigate = useNavigate();
  const [channel, setChannel] = useState('messaging');
  const [panel, setPanel] = useState<PanelKey | null>('details');
  const [sectionCollapsed, setSectionCollapsed] = useState(false);

  return (
    <div className="pd-page">
      <div className="pd-header">
        <div className="pd-header__left">
          <button type="button" className="pd-iconbtn" aria-label="Back to procedures" onClick={() => navigate('/build/procedures')}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4l-6 6 6 6" />
            </svg>
          </button>
          <h1 className="pd-header__title">Refund a trip{procedureId ? '' : ''}</h1>
          <span className="pd-tag">Draft</span>
          <div className="pd-channel-tabs">
            <TabSwitch label="Channel" items={CHANNEL_ITEMS} value={channel} onChange={setChannel} />
          </div>
        </div>
        <div className="pd-header__actions">
          <button type="button" className="btn btn-outline btn-sm">
            Save
          </button>
          <button type="button" className="btn btn-primary btn-sm">
            Publish
          </button>
          <button type="button" className="pd-iconbtn" aria-label="More options">
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <circle cx={10} cy={4.5} r={1.5} />
              <circle cx={10} cy={10} r={1.5} />
              <circle cx={10} cy={15.5} r={1.5} />
            </svg>
          </button>
        </div>
      </div>

      <div className="pd-toolbar">
        <button type="button" className="pd-para" aria-label="Paragraph style">
          P
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 8l5 5 5-5" />
          </svg>
        </button>
        <div className="pd-toolbar__group">
          <button type="button" className="pd-iconbtn" aria-label="Bold">
            <span className="pd-fmt-glyph pd-fmt-glyph--b">B</span>
          </button>
          <button type="button" className="pd-iconbtn" aria-label="Italic">
            <span className="pd-fmt-glyph pd-fmt-glyph--i">I</span>
          </button>
        </div>
        <span className="pd-toolbar__sep" />
        <div className="pd-toolbar__group">
          <button type="button" className="pd-iconbtn" aria-label="Bulleted list">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" aria-hidden="true">
              <path d="M6 4h8M6 8h8M6 12h8" />
              <circle cx={2.75} cy={4} r={1} fill="currentColor" stroke="none" />
              <circle cx={2.75} cy={8} r={1} fill="currentColor" stroke="none" />
              <circle cx={2.75} cy={12} r={1} fill="currentColor" stroke="none" />
            </svg>
          </button>
          <button type="button" className="pd-iconbtn" aria-label="Numbered list">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" aria-hidden="true">
              <path d="M6 4h8M6 8h8M6 12h8" />
              <path d="M2 2.6h1V5.4M1.6 8h1.8L1.6 10.2h1.8M1.6 11.6h1.6v1.1H2.2v1.1h1" />
            </svg>
          </button>
        </div>
        <span className="pd-toolbar__sep" />
        <button type="button" className="pd-toolbar__collapse" onClick={() => setSectionCollapsed((v) => !v)}>
          {sectionCollapsed ? 'Expand steps' : 'Collapse steps'}
        </button>
      </div>

      <div className="pd-body">
        <div className="pd-editor">
          <div className="pd-doc">
            <h2 className="pd-doc__title">Refund a trip</h2>
            <p className="pd-p pd-doc__intro">
              This procedure covers standard fare refunds for completed trips. It does not apply to Uber Eats orders, cancelled trips,
              or trips flagged for fraud review.
            </p>

            <section className={`pd-section${sectionCollapsed ? ' is-collapsed' : ''}`}>
              <div className="pd-section__head">
                <h3 className="pd-section__title">1. Check eligibility</h3>
                <span className="pd-tag">5 steps</span>
                <button type="button" className="pd-iconbtn" aria-label="Collapse section" onClick={() => setSectionCollapsed((v) => !v)}>
                  <svg className="pd-section__chev" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5-5 5 5" />
                  </svg>
                </button>
              </div>
              <div className="pd-steps">
                <p className="pd-p">
                  Refund eligibility window is 30 days for standard riders, 60 days for Uber One members. Airport trips have a 14-day
                  window regardless of status.
                </p>
                <div className="pd-step">
                  <span className="pd-step__num">1.</span>
                  <div className="pd-step__body">
                    <p className="pd-step__text">
                      Request the customer's <span className="pd-var">trip_id</span>
                    </p>
                  </div>
                </div>
                <div className="pd-step">
                  <span className="pd-step__num">2.</span>
                  <div className="pd-step__body">
                    <p className="pd-step__text">
                      Use <span className="pd-chip pd-chip--ref">Rider authentication</span> to verify the user before accessing trip
                      information.
                    </p>
                  </div>
                </div>
                <div className="pd-step">
                  <span className="pd-step__num">3.</span>
                  <div className="pd-step__body">
                    <p className="pd-step__text">
                      Use <span className="pd-chip pd-chip--action">Trip lookup<span className="pd-chip__badge">P</span></span> to
                      retrieve trip details such as <span className="pd-var">refundable</span> and{' '}
                      <span className="pd-var">trip_status</span>.
                    </p>
                  </div>
                </div>
                <div className="pd-step">
                  <span className="pd-step__num">4.</span>
                  <div className="pd-step__body">
                    <div className="pd-logic">
                      <span className="pd-logic__rail" aria-hidden="true" />
                      <div className="pd-logic__row">
                        <span className="pd-logic__icon">
                          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round" aria-hidden="true">
                            <path d="M8 2.2l5.8 5.8L8 13.8 2.2 8 8 2.2z" />
                          </svg>
                        </span>
                        <span className="pd-branch__pill">Check condition</span>
                      </div>
                      <div className="pd-logic__row">
                        <span className="pd-logic__marker">
                          <svg viewBox="0 0 16 20" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinecap="round" aria-hidden="true">
                            <path d="M8 0v5.5a4 4 0 004 4h4" />
                          </svg>
                        </span>
                        <span className="pd-branch__pill pd-branch__pill--cond">
                          <b>IF</b> <span className="pd-var">refundable</span> <b>is</b> <span className="pd-var">false</span>
                        </span>
                      </div>
                      <div className="pd-logic pd-logic--nested">
                        <span className="pd-logic__rail" aria-hidden="true" />
                        <div className="pd-logic__row pd-logic__row--head">
                          <span className="pd-logic__icon">
                            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round" aria-hidden="true">
                              <path d="M8 4.3L4.4 3.4A1.6 1.6 0 002.4 5v6a1.6 1.6 0 001.2 1.5L8 13.4M8 4.3l3.6-.9A1.6 1.6 0 0113.6 5v6a1.6 1.6 0 01-1.2 1.5L8 13.4M8 4.3v9.1" />
                            </svg>
                          </span>
                          <div className="pd-logic__card">
                            <div className="pd-logic__titlerow">
                              <p className="pd-logic__title">
                                Search knowledge <span>- Something unique</span>
                              </p>
                              <span className="pd-chip pd-chip--knowledge">Refund policies</span>
                            </div>
                            <p className="pd-logic__sub">Limit results to articles reviewed and updated within the past 2 years.</p>
                          </div>
                        </div>
                        <div className="pd-logic__row">
                          <span className="pd-logic__marker">
                            <span className="pd-branch__dot" />
                          </span>
                          <span className="pd-branch__pill">Knowledge found</span>
                        </div>
                        <ul className="pd-logic__substeps">
                          <li className="pd-step">
                            <span className="pd-step__num">a.</span>
                            <div className="pd-step__body">
                              <p className="pd-step__text">Share the reason the refund is ineligible with the customer.</p>
                            </div>
                          </li>
                          <li className="pd-step">
                            <span className="pd-step__num">b.</span>
                            <div className="pd-step__body">
                              <p className="pd-step__text">
                                If they want to be forwarded, use <span className="pd-chip pd-chip--ref">Escalation reply</span> to
                                escalate the conversation.
                              </p>
                            </div>
                          </li>
                          <li className="pd-step">
                            <span className="pd-step__num">c.</span>
                            <div className="pd-step__body">
                              <p className="pd-step__text">
                                Otherwise, continue from section <strong>&ldquo;4. Wrap up&rdquo;</strong> of the main procedure.
                              </p>
                            </div>
                          </li>
                        </ul>
                        <div className="pd-logic__row">
                          <span className="pd-logic__marker">
                            <span className="pd-branch__dot" />
                          </span>
                          <span className="pd-branch__pill">ELSE</span>
                        </div>
                        <ul className="pd-logic__substeps">
                          <li className="pd-step">
                            <span className="pd-step__num">a.</span>
                            <div className="pd-step__body">
                              <p className="pd-step__text">Acknowledge that no matching article was found.</p>
                            </div>
                          </li>
                          <li className="pd-step">
                            <span className="pd-step__num">b.</span>
                            <div className="pd-step__body">
                              <p className="pd-step__text">
                                Use <span className="pd-chip pd-chip--ref">Fallback reply</span> to respond with a fallback message.
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                      <div className="pd-logic__row">
                        <span className="pd-logic__marker">
                          <span className="pd-branch__dot" />
                        </span>
                        <span className="pd-branch__pill">ELSE</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pd-step">
                  <span className="pd-step__num">5.</span>
                  <div className="pd-step__body">
                    <p className="pd-step__text">Continue to section &ldquo;2. Process refund&rdquo;.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <aside className="pd-rail" hidden={panel !== 'details'} aria-label="Procedure details">
          <button type="button" className="pd-iconbtn pd-rail__close" aria-label="Close panel" onClick={() => setPanel(null)}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
              <path d="M3 13L13 3M13 13L3 3" />
            </svg>
          </button>
          <div className="pd-rail__head">
            <div>
              <p className="pd-rail__eyebrow">Procedure</p>
              <p className="pd-rail__title">Details</p>
            </div>
            <p className="pd-rail__help">How this procedure is identified and who it applies to.</p>
          </div>
          <div className="pd-rail__content">
            <div className="pd-field">
              <label className="pd-field__label" htmlFor="procDetailName">
                Name
              </label>
              <input id="procDetailName" type="text" defaultValue="Refund a trip" />
            </div>
            <div className="pd-field">
              <label className="pd-field__label" htmlFor="procDetailCategory">
                Category
              </label>
              <input id="procDetailCategory" type="text" defaultValue="Orders" />
            </div>
            <div className="pd-field">
              <label className="pd-field__label" htmlFor="procDetailWhenUsed">
                When it's used
              </label>
              <textarea id="procDetailWhenUsed" defaultValue="Refund requests for completed trips within the eligibility window." />
            </div>
            <div className="pd-field">
              <span className="pd-field__label">Segments</span>
              <p className="pd-field__hint">Target specific customer groups (like language or plan) to tailor replies.</p>
              <div className="proc-segment-ms">
                <button type="button" className="proc-segment-ms__trigger">
                  <div className="proc-segment-ms__chips">
                    <span className="proc-segment-ms__chip">All segments</span>
                  </div>
                  <svg className="proc-segment-ms__chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="4 6 8 10 12 6" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="pd-field">
              <span className="pd-field__label">Channels</span>
              <p className="pd-field__hint">Choose the channels this procedure runs on.</p>
              <div className="pd-check-group">
                <label className="pd-check">
                  <input type="checkbox" defaultChecked />
                  <span className="pd-check__mark" aria-hidden="true" />
                  Messaging
                </label>
                <label className="pd-check">
                  <input type="checkbox" defaultChecked />
                  <span className="pd-check__mark" aria-hidden="true" />
                  Email
                </label>
                <label className="pd-check">
                  <input type="checkbox" />
                  <span className="pd-check__mark" aria-hidden="true" />
                  Voice
                </label>
              </div>
            </div>
          </div>
        </aside>

        <nav className="pd-nav" aria-label="Context panels">
          {PANEL_NAV.map((item) =>
            item.sep ? (
              <span className="pd-nav__sep" key={item.key} />
            ) : (
              <button
                type="button"
                key={item.key}
                className={`pd-iconbtn${panel === item.key ? ' is-active' : ''}`}
                aria-label={item.label}
                aria-pressed={panel === item.key}
                onClick={() => setPanel(panel === item.key ? null : (item.key as PanelKey))}
              >
                <img src={item.icon} alt="" aria-hidden="true" />
              </button>
            ),
          )}
        </nav>
      </div>
    </div>
  );
}
