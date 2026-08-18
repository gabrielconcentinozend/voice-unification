/**
 * Settings tab of the Deploy channel page, ported from v1's
 * `channelSettingsHtml()` (index.html ~15729-15757): a zero-state when the
 * channel has no connected surfaces, otherwise an agent visibility/status
 * card plus a "Connected {type} channels" list (`channelSurfaceRowHtml()`,
 * ~15682-15703).
 */
import { useState } from 'react';
import type { AgentChannel } from '../../state/agentTypes';
import { CHANNEL_TYPES, SURFACE_TYPE_LABEL, VISIBILITY_OPTIONS } from '../../state/channelContent';
import { ChannelSurfaceIcon } from '../../components/ChannelSurfaceIcon';
import { ZeroStateIllu } from '../../components/ZeroStateIllu';
import { ChannelStatusDropdown, type ChannelStatus } from '../../components/ChannelStatusDropdown';

export function ChannelSettingsPanel({ channel, agentLabel }: { channel: AgentChannel; agentLabel: string }) {
  const type = CHANNEL_TYPES[channel.type];
  const surfaces = channel.surfaces ?? [];
  const [visibility, setVisibility] = useState(VISIBILITY_OPTIONS[0]);
  const [status, setStatus] = useState<ChannelStatus>('live');

  if (!surfaces.length) {
    return (
      <div className="zero-state zero-state--tight zero-state--illustrated">
        <ZeroStateIllu />
        <p className="zero-state__title">{type.emptyTitle}</p>
        <p className="zero-state__desc">{type.emptyDesc}</p>
        <div className="zero-state__cta">
          <button type="button" className="btn btn-primary">
            {type.emptyCta}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 2.5v11M2.5 8h11" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="hd-stack">
      <section className="hd-section">
        <p className="hd-section-title">{agentLabel}</p>
        <div className="ctc-card ctc-card--fields">
          <div className="ctc-form-row">
            <div className="ctc-form-group">
              <label className="ctc-label" htmlFor="channel-visibility">
                Visibility
              </label>
              <select
                id="channel-visibility"
                className="form-input form-select ctc-select"
                value={visibility}
                onChange={(e) => setVisibility(e.target.value)}
              >
                {VISIBILITY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="ctc-form-group">
              <label className="ctc-label" id="channel-status-label">
                Current status
              </label>
              <ChannelStatusDropdown labelledBy="channel-status-label" value={status} onChange={setStatus} />
            </div>
          </div>
        </div>
      </section>

      <section className="hd-section">
        <p className="hd-section-title">Connected {type.label.toLowerCase()} channels</p>
        <div className="ctc-card">
          <div className="ctc-channel-list">
            {surfaces.map((surface, i) => {
              const off = surface.active === false;
              return (
                <div className={`ctc-channel-row${off ? ' is-inactive' : ''}`} key={`${surface.name}-${i}`}>
                  <div className="ctc-channel-left">
                    <ChannelSurfaceIcon kind={surface.kind} />
                    <div className="ctc-channel-info">
                      <span className="ctc-channel-name">{surface.name}</span>
                      <span className="ctc-channel-type">{SURFACE_TYPE_LABEL[surface.kind]}</span>
                    </div>
                  </div>
                  <div className="ctc-channel-right">
                    <span className={`tag ${off ? 'tag-neutral' : 'tag-green'}`}>{off ? 'Inactive' : 'Active'}</span>
                    <button type="button" className="ctc-overflow-btn" aria-label="More options">
                      <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                        <circle cx="8" cy="2.5" r="1.5" />
                        <circle cx="8" cy="8" r="1.5" />
                        <circle cx="8" cy="13.5" r="1.5" />
                      </svg>
                    </button>
                    <div className={`ctc-checkbox${off ? '' : ' is-checked'}`} aria-hidden="true">
                      <svg viewBox="0 0 10 8" fill="none">
                        <path d="M1 4l2.5 2.5L9 1" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
