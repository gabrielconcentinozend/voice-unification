/**
 * Operating Hours, ported from v1/index.html #page-agentbuilder-hours. A
 * 24/7-availability toggle, a static weekly schedule (Mon–Fri active,
 * Saturday limited, Sunday closed) using the ported `.tag`/`.tag-green`/
 * `.tag-blue` classes, and an offline-message field. Purely local UI state.
 */
import { useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';

interface ScheduleRow {
  day: string;
  hours: string;
  tag?: 'green' | 'blue';
  tagLabel?: string;
  muted?: boolean;
}

const SCHEDULE: ScheduleRow[] = [
  { day: 'Monday', hours: '9:00 AM – 6:00 PM', tag: 'green', tagLabel: 'Active' },
  { day: 'Tuesday', hours: '9:00 AM – 6:00 PM', tag: 'green', tagLabel: 'Active' },
  { day: 'Wednesday', hours: '9:00 AM – 6:00 PM', tag: 'green', tagLabel: 'Active' },
  { day: 'Thursday', hours: '9:00 AM – 6:00 PM', tag: 'green', tagLabel: 'Active' },
  { day: 'Friday', hours: '9:00 AM – 6:00 PM', tag: 'green', tagLabel: 'Active' },
  { day: 'Saturday', hours: '10:00 AM – 2:00 PM', tag: 'blue', tagLabel: 'Limited' },
  { day: 'Sunday', hours: 'Closed', muted: true },
];

export function OperatingHoursPage() {
  const [available247, setAvailable247] = useState(true);
  const [offlineMessage, setOfflineMessage] = useState(
    "We're currently offline. Please leave a message and we'll get back to you during business hours.",
  );

  return (
    <div className="operating-hours-page">
      <StickyHeader pageId="agentbuilder-hours" />

      <div className="card">
        <div className="toggle-row">
          <div className="toggle-info">
            <div className="toggle-title">24/7 availability</div>
            <div className="toggle-desc">Your agent responds to customers at all times</div>
          </div>
          <div
            className={`toggle${available247 ? ' on' : ''}`}
            role="switch"
            aria-checked={available247}
            tabIndex={0}
            onClick={() => setAvailable247((v) => !v)}
          >
            <span className="toggle-label toggle-no">Off</span>
            <span className="toggle-label toggle-yes">On</span>
          </div>
        </div>

        <label className="form-label" style={{ marginTop: 16, display: 'block' }}>
          Custom schedule
        </label>
        <div>
          {SCHEDULE.map((row, i) => (
            <div
              key={row.day}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '8px 0',
                borderBottom: i === SCHEDULE.length - 1 ? 'none' : '1px solid var(--border-subtle)',
              }}
            >
              <span style={{ width: 100 }}>{row.day}</span>
              <span style={{ flex: 1, color: row.muted ? 'var(--fg-subtle)' : undefined }}>
                {row.muted ? 'Closed' : row.hours}
              </span>
              {row.tag ? (
                <span className={`tag tag-${row.tag}`}>{row.tagLabel}</span>
              ) : (
                <span style={{ fontSize: 12, color: 'var(--fg-subtle)' }}>Offline</span>
              )}
            </div>
          ))}
        </div>

        <div className="form-group" style={{ marginTop: 16 }}>
          <label className="form-label">Offline message</label>
          <input
            type="text"
            className="form-input"
            value={offlineMessage}
            onChange={(e) => setOfflineMessage(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 16 }}>
          <button type="button" className="btn btn-outline">
            Cancel
          </button>
          <button type="button" className="btn btn-primary">
            Save schedule
          </button>
        </div>
      </div>
    </div>
  );
}
