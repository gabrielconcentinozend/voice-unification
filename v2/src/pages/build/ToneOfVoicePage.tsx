/**
 * Tone of Voice, ported from v1/index.html #page-agentbuilder-tone. A single
 * card with a communication-style select, formality-level range, three
 * on/off toggle rows (v1's hand-rolled `.toggle`, ported class), and a
 * free-text tone-instructions field. Purely local UI state — nothing here
 * persists.
 */
import { useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';

interface ToggleRowProps {
  title: string;
  desc: string;
  on: boolean;
  onToggle: () => void;
}

function ToggleRow({ title, desc, on, onToggle }: ToggleRowProps) {
  return (
    <div className="toggle-row">
      <div className="toggle-info">
        <div className="toggle-title">{title}</div>
        <div className="toggle-desc">{desc}</div>
      </div>
      <div className={`toggle${on ? ' on' : ''}`} role="switch" aria-checked={on} tabIndex={0} onClick={onToggle}>
        <span className="toggle-label toggle-no">Off</span>
        <span className="toggle-label toggle-yes">On</span>
      </div>
    </div>
  );
}

export function ToneOfVoicePage() {
  const [style, setStyle] = useState('Friendly and professional');
  const [formality, setFormality] = useState(3);
  const [useEmojis, setUseEmojis] = useState(true);
  const [useName, setUseName] = useState(true);
  const [concise, setConcise] = useState(false);
  const [instructions, setInstructions] = useState(
    "Always acknowledge the customer's concern before providing a solution. Use positive language and avoid negative phrasing.",
  );

  return (
    <div className="tone-of-voice-page">
      <StickyHeader pageId="agentbuilder-tone" />
      <p className="page-desc">Add brand-specific tone of voice guidelines or choose from out-of-the-box settings.</p>

      <div className="card">
        <div className="form-group">
          <label className="form-label">Communication style</label>
          <select className="form-input form-select" value={style} onChange={(e) => setStyle(e.target.value)}>
            <option>Friendly and professional</option>
            <option>Formal and authoritative</option>
            <option>Casual and conversational</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Formality level</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
            <span style={{ fontSize: 12, color: 'var(--fg-subtle)' }}>Casual</span>
            <input
              type="range"
              min={1}
              max={5}
              value={formality}
              onChange={(e) => setFormality(Number(e.target.value))}
              style={{ flex: 1 }}
            />
            <span style={{ fontSize: 12, color: 'var(--fg-subtle)' }}>Formal</span>
          </div>
        </div>

        <ToggleRow
          title="Use emojis"
          desc="Include emojis in agent responses"
          on={useEmojis}
          onToggle={() => setUseEmojis((v) => !v)}
        />
        <ToggleRow
          title="Use customer's name"
          desc="Address customers by first name when available"
          on={useName}
          onToggle={() => setUseName((v) => !v)}
        />
        <ToggleRow
          title="Concise responses"
          desc="Keep responses brief and to the point"
          on={concise}
          onToggle={() => setConcise((v) => !v)}
        />

        <div className="form-group" style={{ marginTop: 16 }}>
          <label className="form-label">Custom tone instructions</label>
          <textarea
            className="form-input form-textarea"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 16 }}>
          <button type="button" className="btn btn-outline">
            Cancel
          </button>
          <button type="button" className="btn btn-primary">
            Save tone settings
          </button>
        </div>
      </div>
    </div>
  );
}
