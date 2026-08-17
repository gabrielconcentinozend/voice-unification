/**
 * Agent persona form, ported from v1/index.html #page-agentbuilder-identity
 * (lines 11617–11710). Demonstrates the "form page" pattern: Flora
 * <Field>/<Input>/<Textarea> for the name/business-profile inputs (direct
 * Flora equivalents), custom `.tov-card` tone-of-voice picker and avatar well
 * (no Flora equivalent — bespoke, styled from the ported v1 classes in
 * AgentPersonaPage.css).
 */
import { useState } from 'react';
import { Field, Input, Textarea } from '@zendesk-ui/react-components';
import { StickyHeader } from '../../nav/StickyHeader';
import { useAgent } from '../../state/AgentContext';
import './AgentPersonaPage.css';

const TONE_OPTIONS = [
  { id: 'professional', title: 'Professional', desc: 'Polite and direct' },
  { id: 'enthusiastic', title: 'Enthusiastic', desc: 'Upbeat and friendly' },
  { id: 'informal', title: 'Informal', desc: 'Casual and friendly' },
  { id: 'custom', title: 'Custom', desc: 'Define a custom tone of voice using natural language instructions' },
];

export function AgentPersonaPage() {
  const { selectedAgent } = useAgent();
  const [name, setName] = useState(selectedAgent.label);
  const [profile, setProfile] = useState(
    'Uber is a global mobility platform connecting riders, drivers, restaurants, and businesses. We provide clear, reliable support across every journey and help customers resolve issues quickly.',
  );
  const [tone, setTone] = useState('professional');

  return (
    <div className="persona-page">
      <StickyHeader pageId="agentbuilder-identity" />

      <div className="persona-form">
        <Field className="persona-field">
          <div className="persona-field-header">
            <Field.Label className="persona-field-label">Name</Field.Label>
            <Field.Hint className="persona-field-hint">This will appear in conversations with customers.</Field.Hint>
          </div>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </Field>

        <Field className="persona-field">
          <div className="persona-field-header">
            <Field.Label className="persona-field-label">Business profile</Field.Label>
            <Field.Hint className="persona-field-hint">
              Describe what you do in a few simple sentences to help shape your AI agent's behavior and responses.
            </Field.Hint>
          </div>
          <Textarea value={profile} onChange={(e) => setProfile(e.target.value)} rows={5} />
        </Field>

        <div className="tov-section">
          <label className="tov-section-label">Select tone of voice</label>
          <div className="tov-cards">
            {TONE_OPTIONS.map((opt) => (
              <div key={opt.id} className={`tov-card${tone === opt.id ? ' selected' : ''}`} onClick={() => setTone(opt.id)}>
                <div className="tov-card-icon" aria-hidden="true">
                  <svg width={32} height={32} viewBox="0 0 24 24" fill="none">
                    <circle cx={12} cy={12} r={12} fill="#11110D" />
                  </svg>
                </div>
                <div className="tov-card-text">
                  <div className="tov-card-title">{opt.title}</div>
                  <div className="tov-card-desc">{opt.desc}</div>
                </div>
                <div className="tov-card-action">
                  {tone === opt.id ? (
                    <button type="button" className="btn btn-primary btn-sm">
                      Selected
                    </button>
                  ) : (
                    <button type="button" className="btn btn-outline btn-sm" onClick={(e) => { e.stopPropagation(); setTone(opt.id); }}>
                      Select
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="avatar-section">
          <div className="avatar-header">
            <label className="avatar-label">Add avatar</label>
            <span className="avatar-hint">Use a JPG, PNG, or GIF smaller than 100KB. 50px by 50px works best.</span>
          </div>
          <div className="avatar-well">
            <div className="avatar-preview">
              <img src={selectedAgent.iconSrc} alt={selectedAgent.label} />
            </div>
            <div className="avatar-info">
              <div className="avatar-filename">{selectedAgent.label}.png</div>
              <div className="avatar-filesize">3.43 KB</div>
            </div>
            <svg className="avatar-remove" viewBox="0 0 16 16" fill="none">
              <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
