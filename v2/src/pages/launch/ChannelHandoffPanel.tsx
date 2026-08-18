/**
 * Handoff tab of the Deploy channel page, ported from v1's
 * `renderChannelHandoff()` and its builder helpers (index.html
 * ~20499-20614): escalation rules ("When to escalate") plus a business-hours
 * grid, both driven by `CHANNEL_HANDOFF[channel.type]`. Copy differs per
 * channel type (messaging/email/voice); structure is shared.
 */
import { useState } from 'react';
import type { AgentChannel } from '../../state/agentTypes';
import { CHANNEL_HANDOFF, FRUSTRATION_OPTIONS, HANDOFF_HOURS, HANDOFF_TIMES, HANDOFF_TIMEZONE, HANDOFF_TIMEZONES } from '../../state/channelContent';
import { FieldToggle } from '../../components/FieldToggle';

export function ChannelHandoffPanel({ channelType }: { channelType: AgentChannel['type'] }) {
  const cfg = CHANNEL_HANDOFF[channelType];
  const [topics, setTopics] = useState(cfg.topics);
  const [askEnabled, setAskEnabled] = useState(true);
  const [frustration, setFrustration] = useState(FRUSTRATION_OPTIONS[1]);
  const [timezone, setTimezone] = useState(HANDOFF_TIMEZONE);
  const [closedOption, setClosedOption] = useState(cfg.closedOptions[0]);
  const [hours, setHours] = useState(HANDOFF_HOURS);

  const updateDay = (index: number, patch: Partial<(typeof HANDOFF_HOURS)[number]>) => {
    setHours((rows) => rows.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  };

  return (
    <div className="hd-stack">
      <div className="recommendations-banner hd-banner" role="note">
        <div className="recommendations-banner__icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="3.4" cy="5.25" r="1.15" fill="#293239" />
            <circle cx="3.4" cy="9" r="1.15" fill="#293239" />
            <circle cx="3.4" cy="12.75" r="1.15" fill="#293239" />
            <rect x="6.3" y="4.5" width="9.45" height="1.5" rx="0.75" fill="#293239" />
            <rect x="6.3" y="8.25" width="7.2" height="1.5" rx="0.75" fill="#293239" />
            <rect x="6.3" y="12" width="5.4" height="1.5" rx="0.75" fill="#293239" />
          </svg>
        </div>
        <div className="recommendations-banner__content">
          <span className="recommendations-banner__title">Rules are checked from the top down</span>
          <span className="recommendations-banner__desc">{cfg.banner}</span>
        </div>
      </div>

      <section className="hd-section">
        <p className="hd-section-title">When to escalate</p>
        <div className="hd-card">
          <div className="hd-rule">
            <div className="hd-rule__text">
              <p className="hd-rule__label">Always escalate these topics</p>
              <p className="hd-rule__desc">Anything on this list goes straight to a teammate.</p>
              <div className="hd-chips">
                {topics.map((topic) => (
                  <span className="hd-chip" key={topic}>
                    {topic}
                    <button
                      type="button"
                      aria-label={`Remove ${topic}`}
                      onClick={() => setTopics((t) => t.filter((x) => x !== topic))}
                    >
                      <svg viewBox="0 0 8 8" fill="none">
                        <path d="M1 1l6 6M7 1l-6 6" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
                      </svg>
                    </button>
                  </span>
                ))}
                <button type="button" className="hd-chip-add">
                  + Add topic
                </button>
              </div>
            </div>
          </div>

          <div className="hd-rule">
            <div className="hd-rule__text">
              <p className="hd-rule__label">{cfg.askLabel}</p>
              <p className="hd-rule__desc">{cfg.askDesc}</p>
            </div>
            <div className="hd-rule__control">
              <FieldToggle checked={askEnabled} onChange={() => setAskEnabled((v) => !v)} label={cfg.askLabel} />
            </div>
          </div>

          <div className="hd-rule">
            <div className="hd-rule__text">
              <p className="hd-rule__label">Frustration detected</p>
              <p className="hd-rule__desc">Escalate once sentiment passes this point.</p>
            </div>
            <div className="hd-rule__control">
              <select
                className="form-input form-select ctc-select hd-select-sm"
                aria-label="Frustration threshold"
                value={frustration}
                onChange={(e) => setFrustration(e.target.value)}
              >
                {FRUSTRATION_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="hd-section">
        <p className="hd-section-title">Business hours</p>
        <div className="hd-card">
          <div className="hd-card__inset">
            <div className="hd-fields">
              <div className="hd-field">
                <label className="ctc-label" htmlFor="hd-timezone">
                  Timezone
                </label>
                <select
                  id="hd-timezone"
                  className="form-input form-select ctc-select"
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                >
                  {HANDOFF_TIMEZONES.map((tz) => (
                    <option key={tz} value={tz}>
                      {tz}
                    </option>
                  ))}
                </select>
              </div>
              <div className="hd-field">
                <label className="ctc-label" htmlFor="hd-closed-option">
                  {cfg.closedLabel}
                </label>
                <select
                  id="hd-closed-option"
                  className="form-input form-select ctc-select"
                  value={closedOption}
                  onChange={(e) => setClosedOption(e.target.value)}
                >
                  {cfg.closedOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {hours.map((row, i) => {
            const open = !row.closed;
            return (
              <div className={`hd-day${open ? '' : ' is-closed'}`} key={row.day}>
                <span className="hd-day__name">{row.day}</span>
                <FieldToggle checked={open} onChange={() => updateDay(i, { closed: !open })} label={`${row.day} hours`} />
                <div className="hd-day__times">
                  <select
                    className="form-input form-select ctc-select hd-time"
                    aria-label={`${row.day} opens`}
                    value={row.open}
                    onChange={(e) => updateDay(i, { open: e.target.value })}
                  >
                    {HANDOFF_TIMES.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                  <span className="hd-day__dash">to</span>
                  <select
                    className="form-input form-select ctc-select hd-time"
                    aria-label={`${row.day} closes`}
                    value={row.close}
                    onChange={(e) => updateDay(i, { close: e.target.value })}
                  >
                    {HANDOFF_TIMES.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
                <span className="hd-day__closed">Closed</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
