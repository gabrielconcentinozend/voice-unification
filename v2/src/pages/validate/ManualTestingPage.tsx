/**
 * Manual testing, ported from v1/index.html #page-testdeploy-test
 * (lines 12348–12667): a live-conversation preview (messaging widget / email
 * compose / voice call, picked by the channel switch) beside a details aside
 * that a rail of icon buttons swaps between four views (Details, Knowledge,
 * Coaching, Procedures) — ported from `selectTestChannel`, `selectTestPanel`/
 * `closeTestPanel`, `renderTestContextMenu`/`toggleTestContextMenu`/
 * `selectTestContext`, `startVoiceCall`/`endVoiceCall`/`toggleVoiceTranscript`
 * (index.html ~20616–20846).
 *
 * v1 put the channel/language/segment context row in the sticky page header
 * (`#mtTestContext`, only ever unhidden for this page) because "a run is one
 * channel, one language and one segment". StickyHeader's `testContext` flag
 * is a documented no-op in v2 (see pageHeaderConfig.ts), so that row renders
 * here in the page body instead, directly above the conversation surfaces —
 * same controls, same intent, different position.
 *
 * Fidelity notes (decorative / abbreviated vs. v1):
 * - The messaging "replay" is simplified to a single typing-indicator beat
 *   before the canned exchange appears (v1 re-typed the whole captured
 *   transcript bubble-by-bubble via `replayMessagingWidget`).
 * - Email's Send button and the voice bar's record/mute/hold/transfer
 *   buttons, the "Show less" instruction toggle, and every knowledge/
 *   coaching/procedures "View" button are inert in v1 too (`onclick="return
 *   false;"` or no handler at all) — kept inert here for the same reason.
 * - v1's rail-*.svg / voice-*.svg / composer-paperclip.svg icons aren't yet
 *   copied into v2/public/assets, so those are redrawn as inline <svg> glyphs
 *   here instead (see RAIL_ICON / PaperclipIcon / MicIcon / etc. below); the
 *   "Actions used" system logo (`systems/shopify.svg`) does exist in v1's
 *   assets but not yet in v2/public, so it's referenced at the same path as
 *   v1 — matching the existing v2 pattern of pages that point at not-yet-
 *   copied assets (e.g. AutomationOpportunitiesPage's potential-icon.svg).
 * - The messaging/voice avatar and name reflect the active agent
 *   (`useAgent().selectedAgent`) instead of v1's hardcoded "Uber", so
 *   switching agents elsewhere in the app is reflected here; the scripted
 *   conversation text itself stays static demo content, as in v1.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';
import { TabSwitch } from '../../components/TabSwitch';
import { useAgent } from '../../state/AgentContext';
import { useToasts } from '../../state/ToastContext';
import './ManualTestingPage.css';

type Channel = 'messaging' | 'email' | 'voice';
type PanelKey = 'details' | 'knowledge' | 'coaching' | 'procedures';

const CHANNEL_ITEMS = [
  { label: 'Messaging', value: 'messaging' },
  { label: 'Email', value: 'email' },
  { label: 'Voice', value: 'voice' },
];

// The language the test speaks and the segment the test customer belongs to —
// ported from v1's MT_TEST_LANGUAGES / mtTestSegmentOptions() (index.html
// ~20732–20745). Segments mirror SegmentsPage's demo rows so the two agree.
const TEST_LANGUAGES = ['English', 'Spanish', 'French', 'German', 'Italian', 'Brazilian Portuguese'];

const TEST_SEGMENTS = [
  { id: 'everyone', name: 'Everyone' },
  { id: 'signed-in-us-riders', name: 'Signed-in US riders' },
  { id: 'guest-riders', name: 'Guest riders' },
  { id: 'latam-spanish-speakers', name: 'LATAM Spanish speakers' },
  { id: 'california-residents', name: 'California residents' },
];

const PANEL_TITLES: Record<PanelKey, string> = {
  details: 'Details',
  knowledge: 'Knowledge',
  coaching: 'Coaching',
  procedures: 'Procedures',
};

function formatClock(totalSeconds: number): string {
  const secs = totalSeconds % 60;
  return `${Math.floor(totalSeconds / 60)}:${secs < 10 ? '0' : ''}${secs}`;
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="filter-menu__check" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="3 8.5 6.5 12 13 4" />
    </svg>
  );
}

// Rail + call-bar glyphs, drawn inline rather than pointed at v1's rail-*.svg /
// voice-*.svg / composer-paperclip.svg files (not yet copied into v2/public/assets).
const RAIL_ICON: Record<PanelKey, ReactNode> = {
  details: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx={10} cy={10} r={7.25} />
      <path d="M10 13.2v-3.4M10 7h.01" />
    </svg>
  ),
  knowledge: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" aria-hidden="true">
      <path d="M10 5.3L4.4 4.1A1.6 1.6 0 002.4 5.7v8.2a1.6 1.6 0 001.2 1.6l6.4 1.4M10 5.3l5.6-1.2a1.6 1.6 0 012 1.6v8.2a1.6 1.6 0 01-1.2 1.6L10 16.9M10 5.3v11.6" />
    </svg>
  ),
  coaching: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9.5c0-3.4 3.1-6 7-6s7 2.6 7 6-3.1 6-7 6c-.8 0-1.5-.1-2.2-.3L4 17l1.1-3.3C3.8 12.6 3 11.1 3 9.5z" />
    </svg>
  ),
  procedures: (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 5.2h9.5M4 10h9.5M4 14.8h6" />
      <path d="M15.5 9l1.4 1.4L19.5 7.6" />
    </svg>
  ),
};

function PaperclipIcon() {
  return (
    <svg viewBox="0 0 20 20" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13.5 6.2l-5.8 5.8a2.2 2.2 0 003.1 3.1l6.1-6.1a3.6 3.6 0 00-5.1-5.1L5.7 9.9a5 5 0 007.1 7.1" />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x={7.25} y={2.5} width={5.5} height={9} rx={2.75} />
      <path d="M4.5 9.5a5.5 5.5 0 0011 0M10 15v2.5M7.5 17.5h5" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <rect x={5.5} y={4} width={3} height={12} rx={1} />
      <rect x={11.5} y={4} width={3} height={12} rx={1} />
    </svg>
  );
}

function TransferIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 7h11l-3-3M16.5 13h-11l3 3" />
    </svg>
  );
}

function RecordIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx={20} cy={20} r={19} stroke="currentColor" strokeWidth={1.4} />
      <circle cx={20} cy={20} r={8} fill="#cd3642" />
    </svg>
  );
}

function HangupIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M10 12.2c-2.9 0-5.6-.9-7.9-2.5a1.7 1.7 0 01-.4-2.3l1-1.5a1.6 1.6 0 012-.5l2 .9c.6.3.9 1 .7 1.6l-.3 1c1.1.6 2.5.6 3.6 0l-.3-1a1.3 1.3 0 01.7-1.6l2-.9a1.6 1.6 0 012 .5l1 1.5a1.7 1.7 0 01-.4 2.3c-2.3 1.6-5 2.5-7.9 2.5z" />
    </svg>
  );
}

export function ManualTestingPage() {
  const { selectedAgent } = useAgent();
  const { showToast } = useToasts();

  const [channel, setChannel] = useState<Channel>('messaging');
  const [panel, setPanel] = useState<PanelKey | null>('details');

  const [languageOpen, setLanguageOpen] = useState(false);
  const [segmentOpen, setSegmentOpen] = useState(false);
  const [language, setLanguage] = useState(TEST_LANGUAGES[0]);
  const [segmentId, setSegmentId] = useState('everyone');

  const [isTyping, setIsTyping] = useState(true);

  const [callLive, setCallLive] = useState(false);
  const [callSeconds, setCallSeconds] = useState(0);
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const callTimerRef = useRef<number | null>(null);

  const contextRef = useRef<HTMLDivElement>(null);
  const segment = TEST_SEGMENTS.find((s) => s.id === segmentId) ?? TEST_SEGMENTS[0];

  // Each visit to the voice test starts idle rather than mid-call, and the
  // messaging test re-plays its greeting — ported from selectTestChannel().
  useEffect(() => {
    if (callTimerRef.current !== null) {
      window.clearInterval(callTimerRef.current);
      callTimerRef.current = null;
    }
    setCallLive(false);
    setCallSeconds(0);
    setTranscriptOpen(false);
    if (channel !== 'messaging') return;
    setIsTyping(true);
    const t = window.setTimeout(() => setIsTyping(false), 900);
    return () => window.clearTimeout(t);
  }, [channel]);

  useEffect(
    () => () => {
      if (callTimerRef.current !== null) window.clearInterval(callTimerRef.current);
    },
    [],
  );

  useEffect(() => {
    if (!languageOpen && !segmentOpen) return;
    function onDocClick(e: MouseEvent) {
      if (!(e.target instanceof Node) || !contextRef.current?.contains(e.target)) {
        setLanguageOpen(false);
        setSegmentOpen(false);
      }
    }
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [languageOpen, segmentOpen]);

  function startCall() {
    if (callLive) return;
    setCallLive(true);
    setCallSeconds(0);
    callTimerRef.current = window.setInterval(() => setCallSeconds((s) => s + 1), 1000);
  }

  function endCall() {
    const spoken = formatClock(callSeconds);
    const wasLive = callLive;
    if (callTimerRef.current !== null) {
      window.clearInterval(callTimerRef.current);
      callTimerRef.current = null;
    }
    setCallLive(false);
    setCallSeconds(0);
    if (wasLive) showToast(`Call ended · ${spoken}`);
  }

  function selectPanel(key: PanelKey) {
    setPanel((current) => (current === key ? null : key));
  }

  return (
    <div className="mt-page">
      <StickyHeader pageId="testdeploy-test" />

      <div className="ab-test-shell">
        <div className="ab-test-main">
          {/* Channel, language and segment describe the run rather than the conversation —
              see the file header comment for why this lives here instead of StickyHeader. */}
          <div className="ab-test-context" role="group" aria-label="Test context" ref={contextRef}>
            <TabSwitch label="Test channel" items={CHANNEL_ITEMS} value={channel} onChange={(v) => setChannel(v as Channel)} />

            <div className="filter-dropdown">
              <button
                type="button"
                className="filter-btn"
                aria-haspopup="true"
                aria-expanded={languageOpen}
                onClick={() => {
                  setLanguageOpen((v) => !v);
                  setSegmentOpen(false);
                }}
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx={8} cy={8} r={6.25} />
                  <path d="M1.75 8h12.5M8 1.75c1.6 1.7 2.5 3.9 2.5 6.25S9.6 12.55 8 14.25C6.4 12.55 5.5 10.35 5.5 8S6.4 3.45 8 1.75z" />
                </svg>
                <span>{language}</span>
                <ChevronIcon />
              </button>
              <div className="filter-menu" role="menu" aria-label="Test language" hidden={!languageOpen}>
                <p className="filter-menu__label">Language</p>
                {TEST_LANGUAGES.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    className="filter-menu__option"
                    role="menuitemradio"
                    aria-checked={lang === language}
                    onClick={() => {
                      setLanguage(lang);
                      setLanguageOpen(false);
                    }}
                  >
                    <CheckIcon />
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-dropdown">
              <button
                type="button"
                className="filter-btn"
                aria-haspopup="true"
                aria-expanded={segmentOpen}
                onClick={() => {
                  setSegmentOpen((v) => !v);
                  setLanguageOpen(false);
                }}
              >
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx={6} cy={5.5} r={2.5} />
                  <path d="M1.75 13.25c0-2.07 1.9-3.75 4.25-3.75s4.25 1.68 4.25 3.75" />
                  <path d="M11 3.4a2.5 2.5 0 010 4.2M12.6 13.25c0-1.3-.5-2.45-1.3-3.25 2 .2 3.45 1.65 3.45 3.25" />
                </svg>
                <span>{segment.name}</span>
                <ChevronIcon />
              </button>
              <div className="filter-menu" role="menu" aria-label="Test segment" hidden={!segmentOpen}>
                <p className="filter-menu__label">Segment</p>
                {TEST_SEGMENTS.map((seg) => (
                  <button
                    key={seg.id}
                    type="button"
                    className="filter-menu__option"
                    role="menuitemradio"
                    aria-checked={seg.id === segmentId}
                    onClick={() => {
                      setSegmentId(seg.id);
                      setSegmentOpen(false);
                    }}
                  >
                    <CheckIcon />
                    {seg.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Messaging: the live messenger as the customer sees it (Figma 2159:6752) */}
          <div className="mt-surface mt-surface--messaging" hidden={channel !== 'messaging'} role="group" aria-label="Messaging widget preview">
            <div className="mt-widget-stack">
              <div className="mt-widget" role="group" aria-label="Messaging widget">
                <header className="mt-widget__header">
                  <span className="mt-widget__avatar">
                    <img src={selectedAgent.iconSrc} alt="" decoding="async" />
                  </span>
                  <div className="mt-widget__ident">
                    <p className="mt-widget__name">{selectedAgent.label}</p>
                    <p className="mt-widget__status">Online</p>
                  </div>
                  <button type="button" className="mt-widget__more" aria-label="More options">
                    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <circle cx={8} cy={3.25} r={1.5} />
                      <circle cx={8} cy={8} r={1.5} />
                      <circle cx={8} cy={12.75} r={1.5} />
                    </svg>
                  </button>
                </header>
                <div className="mt-widget__log">
                  <p className="mt-widget__timestamp">August 26, 12:10 PM</p>
                  <div className="mt-msg-group">
                    <p className="mt-msg-group__label">{selectedAgent.label}</p>
                    <div className="mt-msg-group__row">
                      <span className="mt-msg-group__avatar">
                        <img src={selectedAgent.iconSrc} alt="" decoding="async" />
                      </span>
                      {isTyping ? (
                        <div className="mt-bubble mt-bubble--typing">
                          <span className="mt-typing" role="status" aria-label="Agent is typing">
                            <span />
                            <span />
                            <span />
                          </span>
                        </div>
                      ) : (
                        <div className="mt-msg-group__bubbles">
                          <div className="mt-bubble mt-bubble--stack-top is-arriving">
                            <p>Hello 👋</p>
                          </div>
                          <div className="mt-bubble mt-bubble--stack-bottom is-arriving">
                            <p>How can I help you today?</p>
                            <p className="mt-bubble__ai">
                              <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                                <path d="M16.6169 8.26038C16.5111 7.9079 16.1867 7.6665 15.8187 7.6665C15.4507 7.6665 15.1263 7.9079 15.0205 8.26038C14.421 10.2586 13.644 11.6835 12.5732 12.7543C11.5024 13.8251 10.0774 14.6022 8.07923 15.2017C7.72674 15.3074 7.48535 15.6318 7.48535 15.9998C7.48535 16.3678 7.72674 16.6923 8.07923 16.798C10.0774 17.3975 11.5024 18.1745 12.5732 19.2453C13.644 20.3162 14.421 21.7411 15.0205 23.7393C15.1263 24.0918 15.4507 24.3332 15.8187 24.3332C16.1867 24.3332 16.5111 24.0918 16.6169 23.7393C17.2164 21.7411 17.9934 20.3162 19.0642 19.2453C20.135 18.1745 21.5599 17.3975 23.5581 16.798C23.9106 16.6923 24.152 16.3678 24.152 15.9998C24.152 15.6318 23.9106 15.3074 23.5581 15.2017C21.5599 14.6022 20.135 13.8251 19.0642 12.7543C17.9934 11.6835 17.2164 10.2586 16.6169 8.26038Z" />
                              </svg>
                              Generated by AI
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                    {!isTyping && <p className="mt-msg-group__receipt">Just now</p>}
                  </div>
                </div>
                <div className="mt-widget__composer">
                  <button type="button" className="mt-widget__attach" aria-label="Attach file">
                    <PaperclipIcon />
                  </button>
                  <div className="mt-widget__input">Type a message</div>
                </div>
              </div>
              <button type="button" className="mt-widget-launcher" aria-label="Close messenger">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </div>
          </div>

          {/* Email: send a test email and let the agent answer it */}
          <div className="mt-surface mt-surface--email" hidden={channel !== 'email'}>
            <div className="mt-email-compose">
              <div className="mt-email-compose__field">
                <label className="form-label" htmlFor="mtEmailSubject">
                  Email subject
                </label>
                <input className="form-input" type="text" id="mtEmailSubject" placeholder="I was charged for a trip the driver cancelled" />
              </div>
              <div className="mt-email-compose__field">
                <label className="form-label" htmlFor="mtEmailBody">
                  Message
                </label>
                <textarea
                  className="form-input form-textarea mt-email-compose__body"
                  id="mtEmailBody"
                  placeholder="My driver cancelled after waiting two minutes and I was still charged a €7.50 fee. Can you refund it?"
                />
              </div>
              <div className="mt-email-compose__row">
                <button type="button" className="btn btn-primary">
                  Send
                </button>
              </div>
            </div>
          </div>

          {/* Voice: the live call, nothing but the agent's voice and the call controls (Figma 2159:6785) */}
          <div className={`mt-surface mt-surface--voice${callLive ? ' is-live' : ''}`} hidden={channel !== 'voice'}>
            <div className="mt-voice__stage">
              <div className="mt-voice__stack">
                <svg className="mt-voice__orb" viewBox="0 0 171 171" width={171} height={171} aria-hidden="true">
                  <circle className="mt-voice__disc" cx={85.5} cy={85.5} r={85.5} />
                  <g className="mt-voice__wave">
                    {[
                      [53.16, 78.46, 12.88],
                      [60.77, 70.85, 28.11],
                      [68.39, 60.69, 48.42],
                      [76.0, 73.39, 23.03],
                      [83.62, 78.46, 12.89],
                      [91.24, 68.31, 33.19],
                      [98.85, 58.16, 53.49],
                      [106.47, 73.39, 23.03],
                      [114.08, 78.46, 12.88],
                    ].map(([x, y, h], i) => (
                      <rect key={i} className="mt-voice__bar" style={{ '--bar': i } as CSSProperties} x={x} y={y} width={4.76} height={h} rx={2.38} />
                    ))}
                  </g>
                </svg>
                <button
                  type="button"
                  className="btn btn-sm btn-outline mt-voice__transcript-btn"
                  aria-expanded={transcriptOpen}
                  aria-controls="mtVoiceTranscript"
                  onClick={() => setTranscriptOpen((v) => !v)}
                >
                  {transcriptOpen ? 'Hide transcript' : 'View transcript'}
                </button>
                <div className="mt-voice__transcript" id="mtVoiceTranscript" hidden={!transcriptOpen}>
                  <p className="mt-voice__line">
                    <span className="mt-voice__who">Customer</span>Hi, I think I&rsquo;ve been charged twice for a trip this morning.
                  </p>
                  <p className="mt-voice__line">
                    <span className="mt-voice__who">{selectedAgent.label}</span>Sorry about that. I can see two amounts against your 8:14am
                    trip to Dublin Airport &mdash; one of them is a pending authorisation rather than a charge.
                  </p>
                  <p className="mt-voice__line">
                    <span className="mt-voice__who">Customer</span>How long does that take to come off?
                  </p>
                  <p className="mt-voice__line">
                    <span className="mt-voice__who">{selectedAgent.label}</span>Normally three to five working days. I&rsquo;ve released it
                    now so you won&rsquo;t have to wait &mdash; you&rsquo;ll get an email confirming the &euro;24.60.
                  </p>
                  <p className="mt-voice__line">
                    <span className="mt-voice__who">Customer</span>That&rsquo;s great, thanks.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-voice__controls" role="group" aria-label="Call controls">
              <div className="mt-voice__caller">
                <span className="mt-voice__avatar">
                  <img src={selectedAgent.iconSrc} alt="" decoding="async" />
                </span>
                <div className="mt-voice__ident">
                  <p className="mt-voice__name">{selectedAgent.label}</p>
                  <p className="mt-voice__status">
                    <span className="mt-voice__dot" aria-hidden="true" />
                    <span>{callLive ? `On a call · ${formatClock(callSeconds)}` : 'Ready to call'}</span>
                  </p>
                </div>
              </div>
              <div className="mt-voice__tools">
                <button type="button" className="mt-voice__start" onClick={startCall}>
                  Start call
                </button>
                <div className="mt-voice__actions">
                  <button type="button" className="mt-voice__btn mt-voice__btn--record" aria-label="Record call" aria-pressed="true">
                    <RecordIcon />
                  </button>
                  <button type="button" className="mt-voice__btn" aria-label="Mute microphone">
                    <MicIcon />
                  </button>
                  <button type="button" className="mt-voice__btn" aria-label="Hold call">
                    <PauseIcon />
                  </button>
                  <button type="button" className="mt-voice__btn" aria-label="Transfer call">
                    <TransferIcon />
                  </button>
                </div>
                <button type="button" className="mt-voice__end" onClick={endCall}>
                  End
                  <HangupIcon />
                </button>
              </div>
            </div>
          </div>
        </div>

        <aside className={`ab-test-details${panel === null ? ' is-collapsed' : ''}`} aria-label="Details">
          <div className="ab-test-details__head">
            <h2 className="ab-test-details__title">{PANEL_TITLES[panel ?? 'details']}</h2>
            <button type="button" className="ab-test-details__close" aria-label="Close panel" title="Close panel" onClick={() => setPanel(null)}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
                <path d="M3.75 3.75l8.5 8.5M12.25 3.75l-8.5 8.5" />
              </svg>
            </button>
          </div>

          <div className="ab-test-details__body ab-test-panel" hidden={panel !== 'details'}>
            <details className="ab-det-acc" open>
              <summary className="ab-det-acc__summary">
                <span className="ab-det-acc__summary-text">Sources</span>
                <span className="ab-det-acc__chev" aria-hidden="true">
                  <ChevronIcon />
                </span>
              </summary>
              <div className="ab-det-acc__panel">
                <div className="ab-det-kv">
                  <p className="ab-det-kv__lbl">AI agent Thinks</p>
                  <p className="ab-det-kv__val">User is greeting</p>
                </div>
                <div className="ab-det-kv ab-det-kv--gap4">
                  <p className="ab-det-kv__lbl">Raw response</p>
                  <p className="ab-det-kv__val">Hello, how can I help you?</p>
                </div>
              </div>
            </details>
            <details className="ab-det-acc" open>
              <summary className="ab-det-acc__summary">
                <span className="ab-det-acc__summary-text">Active Instructions</span>
                <span className="ab-det-acc__chev" aria-hidden="true">
                  <ChevronIcon />
                </span>
              </summary>
              <div className="ab-det-acc__panel">
                <div className="ab-det-kv ab-det-kv--gap4">
                  <p className="ab-det-kv__lbl">Uber brand name</p>
                  <p className="ab-det-kv__val">Use the correct Uber product name for each customer journey.</p>
                </div>
                <div className="ab-det-kv ab-det-kv--gap4">
                  <p className="ab-det-kv__lbl">No summarization</p>
                  <p className="ab-det-kv__val">Keep it as close as possible to the source article without any summarization or making conclusions.</p>
                </div>
                <div className="ab-det-kv ab-det-kv--gap4">
                  <p className="ab-det-kv__lbl">Safe Travels</p>
                  <p className="ab-det-kv__val">
                    Never say &ldquo;safe travels&rdquo; to the customer. Instead replace the word &ldquo;safe&rdquo; with something more
                    joyful such as &ldquo;happy&rdquo;, &ldquo;enjoy&rdquo;, &ldquo;good&rdquo; or something appropriate to the
                    customer&rsquo;s tone and context of the conversation. If the text was long enough to appear in over 3 lines, it would
                    look like this.
                  </p>
                  <button type="button" className="ab-det-kv__toggle">
                    Show less
                  </button>
                </div>
              </div>
            </details>
            <details className="ab-det-acc" open>
              <summary className="ab-det-acc__summary">
                <span className="ab-det-acc__summary-text">Actions used</span>
                <span className="ab-det-acc__chev" aria-hidden="true">
                  <ChevronIcon />
                </span>
              </summary>
              <div className="ab-det-acc__panel">
                <div className="ab-det-actions-stack">
                  <div className="ab-det-action">
                    <img className="ab-det-action__icon" src="/assets/systems/shopify.svg" width={28} height={28} alt="" decoding="async" />
                    <div className="ab-det-action__meta">
                      <p className="ab-det-action__title">Shopify</p>
                      <p className="ab-det-action__desc">Look up account</p>
                    </div>
                  </div>
                  <div className="ab-det-action">
                    <img className="ab-det-action__icon" src="/assets/systems/shopify.svg" width={28} height={28} alt="" decoding="async" />
                    <div className="ab-det-action__meta">
                      <p className="ab-det-action__title">Shopify</p>
                      <p className="ab-det-action__desc">Update customer profile</p>
                    </div>
                  </div>
                </div>
              </div>
            </details>
          </div>

          <div className="ab-test-details__body ab-test-panel" hidden={panel !== 'knowledge'}>
            <div className="ab-det-stack">
              <p className="ab-det-note">Articles the agent drew on for its last reply.</p>
              <div className="ab-det-doc">
                <div className="ab-det-doc__head">
                  <p className="ab-det-doc__title">Cancellation fees explained</p>
                  <span className="tag">92% match</span>
                </div>
                <p className="ab-det-doc__meta">Help Center &middot; Updated 12 days ago</p>
                <div className="ab-det-doc__actions">
                  <button type="button" className="btn btn-sm btn-view">
                    View
                  </button>
                </div>
              </div>
              <div className="ab-det-doc">
                <div className="ab-det-doc__head">
                  <p className="ab-det-doc__title">When a driver cancels your trip</p>
                  <span className="tag">64% match</span>
                </div>
                <p className="ab-det-doc__meta">Help Center &middot; Updated 3 months ago</p>
                <div className="ab-det-doc__actions">
                  <button type="button" className="btn btn-sm btn-view">
                    View
                  </button>
                </div>
              </div>
              <div className="ab-det-doc">
                <div className="ab-det-doc__head">
                  <p className="ab-det-doc__title">Refund timelines by payment method</p>
                  <span className="tag">41% match</span>
                </div>
                <p className="ab-det-doc__meta">Internal guide &middot; Not cited in the reply</p>
                <div className="ab-det-doc__actions">
                  <button type="button" className="btn btn-sm btn-view">
                    View
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="ab-test-details__body ab-test-panel" hidden={panel !== 'coaching'}>
            <div className="ab-det-stack">
              <p className="ab-det-note">Correct the last reply and the agent will apply it to future conversations.</p>
              <div className="ab-det-coach__rate">
                <button type="button" className="btn btn-sm btn-view">
                  Reply was right
                </button>
                <button type="button" className="btn btn-sm btn-view">
                  Needs work
                </button>
              </div>
              <textarea className="ab-det-coach__field" placeholder="Tell the agent what to do differently…" aria-label="Coaching note" />
              <div className="ab-det-coach__actions">
                <button type="button" className="btn btn-primary btn-sm">
                  Save as instruction
                </button>
              </div>
              <details className="ab-det-acc" open>
                <summary className="ab-det-acc__summary">
                  <span className="ab-det-acc__summary-text">Recent coaching</span>
                  <span className="ab-det-acc__chev" aria-hidden="true">
                    <ChevronIcon />
                  </span>
                </summary>
                <div className="ab-det-acc__panel">
                  <div className="ab-det-kv ab-det-kv--gap4">
                    <p className="ab-det-kv__lbl">Caroline &middot; 2 days ago</p>
                    <p className="ab-det-kv__val">Quote the exact fee amount before offering a refund.</p>
                  </div>
                  <div className="ab-det-kv ab-det-kv--gap4">
                    <p className="ab-det-kv__lbl">Diego &middot; last week</p>
                    <p className="ab-det-kv__val">Don&rsquo;t promise a refund date &mdash; give the 3&ndash;5 business day window instead.</p>
                  </div>
                </div>
              </details>
            </div>
          </div>

          <div className="ab-test-details__body ab-test-panel" hidden={panel !== 'procedures'}>
            <div className="ab-det-stack">
              <p className="ab-det-note">The procedure the agent is following in this conversation.</p>
              <div className="ab-det-doc">
                <div className="ab-det-doc__head">
                  <p className="ab-det-doc__title">Refund a cancelled trip</p>
                  <span className="tag">Automated</span>
                </div>
                <p className="ab-det-doc__meta">3 of 4 steps complete</p>
                <ol className="ab-det-steps">
                  <li className="ab-det-step">
                    <span className="ab-det-step__mark" aria-hidden="true">
                      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="2 6.5 4.5 9 10 3" />
                      </svg>
                    </span>
                    Verified the rider&rsquo;s account
                  </li>
                  <li className="ab-det-step">
                    <span className="ab-det-step__mark" aria-hidden="true">
                      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="2 6.5 4.5 9 10 3" />
                      </svg>
                    </span>
                    Checked who cancelled the trip
                  </li>
                  <li className="ab-det-step">
                    <span className="ab-det-step__mark" aria-hidden="true">
                      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="2 6.5 4.5 9 10 3" />
                      </svg>
                    </span>
                    Refunded the &euro;12.40 cancellation fee
                  </li>
                  <li className="ab-det-step ab-det-step--pending">
                    <span className="ab-det-step__mark" aria-hidden="true" />
                    Confirm the refund window to the customer
                  </li>
                </ol>
                <div className="ab-det-doc__actions">
                  <button type="button" className="btn btn-sm btn-view">
                    View
                  </button>
                </div>
              </div>
              <div className="ab-det-doc">
                <div className="ab-det-doc__head">
                  <p className="ab-det-doc__title">Duplicate charge check</p>
                  <span className="tag">Considered</span>
                </div>
                <p className="ab-det-doc__meta">Ruled out &mdash; only one charge on the trip</p>
              </div>
            </div>
          </div>
        </aside>

        <nav className="ab-test-rail" aria-label="Side panel">
          {(Object.keys(PANEL_TITLES) as PanelKey[]).map((key) => (
            <button
              key={key}
              type="button"
              className="ab-test-rail__btn"
              data-panel={key}
              aria-pressed={panel === key}
              title={PANEL_TITLES[key]}
              onClick={() => selectPanel(key)}
            >
              {RAIL_ICON[key]}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
