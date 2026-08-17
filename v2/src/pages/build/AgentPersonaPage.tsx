/**
 * Agent persona form, ported from v1/index.html #page-agentbuilder-identity
 * (lines 11617–11710). Demonstrates the "form page" pattern: Flora
 * <Field>/<Input>/<Textarea> for the name/business-profile inputs (direct
 * Flora equivalents), custom `.tov-card` tone-of-voice picker and avatar well
 * (no Flora equivalent — bespoke, styled from the ported v1 classes in
 * AgentPersonaPage.css).
 */
import { useState, type ReactElement } from 'react';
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

/* Bot illustrations, one per tone, ported verbatim from v1's inline svgs
   (index.html lines 11644–11693) — a distinct little robot face per tone
   rather than a generic icon. */
const TOV_ICON: Record<string, ReactElement> = {
  professional: (
    <svg width={32} height={32} viewBox="0 0 24 27" fill="none">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 2C0 0.895431 0.895431 0 2 0H22C23.1046 0 24 0.895431 24 2V22.5143C24 23.6189 23.1046 24.5143 22 24.5143H2C0.89543 24.5143 0 23.6189 0 22.5143V2Z"
        fill="#11110D"
      />
      <path
        d="M5.07617 10.3711C5.84081 10.3712 6.46094 10.9912 6.46094 11.7559V11.8154C6.46073 12.5799 5.84068 13.1991 5.07617 13.1992C4.3116 13.1992 3.69161 12.58 3.69141 11.8154V11.7559C3.69141 10.9912 4.31147 10.3711 5.07617 10.3711ZM18.9219 10.3711C19.6866 10.3711 20.3066 10.9912 20.3066 11.7559V11.8154C20.3064 12.58 19.6865 13.1992 18.9219 13.1992C18.1574 13.1991 17.5373 12.5799 17.5371 11.8154V11.7559C17.5371 10.9913 18.1573 10.3713 18.9219 10.3711Z"
        fill="white"
      />
      <path
        d="M16.8359 19.998C17.8296 19.5415 18.9619 20.2677 18.9619 21.3613V24.8408C18.9617 25.9343 17.8296 26.6598 16.8359 26.2031L14.5283 25.1426C14.1279 24.9585 13.8351 24.612 13.7148 24.2021C13.4512 24.6326 12.9782 24.9209 12.4365 24.9209H11.5645C11.0225 24.9208 10.5496 24.632 10.2861 24.2012C10.1661 24.6113 9.87411 24.9584 9.47363 25.1426L7.16504 26.2031C6.17146 26.6596 5.03924 25.9342 5.03906 24.8408V21.3613C5.03906 20.2678 6.17141 19.5417 7.16504 19.998L9.47363 21.0586C9.87369 21.2426 10.1648 21.5895 10.2852 21.999C10.5487 21.5685 11.0227 21.2813 11.5645 21.2812H12.4365C12.9778 21.2813 13.4511 21.5682 13.7148 21.998C13.8353 21.5887 14.1283 21.2425 14.5283 21.0586L16.8359 19.998Z"
        fill="#545299"
        stroke="white"
      />
    </svg>
  ),
  enthusiastic: (
    <svg width={32} height={32} viewBox="0 0 24 24" fill="none">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 2C0 0.89543 0.895431 0 2 0H22C23.1046 0 24 0.895431 24 2V22C24 23.1046 23.1046 24 22 24H2C0.89543 24 0 23.1046 0 22V2Z"
        fill="#11110D"
      />
      <path
        d="M5.07617 10.1543C5.8408 10.1544 6.46094 10.7744 6.46094 11.5391C6.46086 12.3036 5.84075 12.9237 5.07617 12.9238C4.31152 12.9238 3.69149 12.3037 3.69141 11.5391C3.69141 10.7744 4.31147 10.1543 5.07617 10.1543ZM18.9219 10.1543C19.6866 10.1543 20.3066 10.7744 20.3066 11.5391C20.3066 12.3037 19.6865 12.9238 18.9219 12.9238C18.1574 12.9237 17.5372 12.3036 17.5371 11.5391C17.5371 10.7745 18.1573 10.1545 18.9219 10.1543Z"
        fill="white"
      />
      <path
        d="M16.3463 17.7298C16.6604 17.9772 16.7 18.4424 16.3972 18.7035C15.9208 19.1144 15.3793 19.457 14.7903 19.7189C13.9696 20.0838 13.0751 20.2836 12.1655 20.3053C11.2558 20.3269 10.3515 20.17 9.51177 19.8446C8.90747 19.6105 8.34639 19.293 7.84699 18.9039C7.53254 18.659 7.54825 18.1939 7.8485 17.9318C8.11894 17.6957 8.52309 17.7126 8.80899 17.9297C9.18627 18.2163 9.60724 18.4512 10.0592 18.6263C10.7142 18.88 11.4195 19.0025 12.129 18.9856C12.8385 18.9687 13.5362 18.8129 14.1763 18.5282C14.6164 18.3326 15.0224 18.0792 15.3823 17.7766C15.6584 17.5445 16.0629 17.5067 16.3463 17.7298Z"
        fill="white"
      />
    </svg>
  ),
  informal: (
    <svg width={32} height={32} viewBox="0 0 24 24" fill="none">
      <path fillRule="evenodd" clipRule="evenodd" d="M0 0H24V24H0V0Z" fill="#11110D" />
      <path
        d="M16.6136 16C16.6136 16.9793 16.1273 17.9184 15.2618 18.6109C14.3962 19.3033 13.2223 19.6923 11.9982 19.6923C10.7741 19.6923 9.60018 19.3033 8.73463 18.6109C7.86908 17.9184 7.38281 16.9793 7.38281 16L16.6136 16Z"
        fill="white"
      />
      <path
        d="M4 10.8462C4 10.6037 4.04775 10.3636 4.14053 10.1397C4.23331 9.91568 4.36929 9.71216 4.54073 9.54073C4.71216 9.36929 4.91568 9.23331 5.13966 9.14053C5.36365 9.04775 5.60371 9 5.84615 9C6.08859 9 6.32866 9.04775 6.55265 9.14053C6.77663 9.23331 6.98015 9.36929 7.15158 9.54073C7.32301 9.71216 7.459 9.91568 7.55178 10.1397C7.64456 10.3636 7.69231 10.6037 7.69231 10.8462L4 10.8462Z"
        fill="white"
      />
      <path
        d="M16.9231 10.8462C16.9231 10.6037 16.9708 10.3636 17.0636 10.1397C17.1564 9.91568 17.2924 9.71216 17.4638 9.54073C17.6352 9.36929 17.8388 9.23331 18.0627 9.14053C18.2867 9.04775 18.5268 9 18.7692 9C19.0117 9 19.2517 9.04775 19.4757 9.14053C19.6997 9.23331 19.9032 9.36929 20.0747 9.54073C20.2461 9.71216 20.3821 9.91568 20.4749 10.1397C20.5676 10.3636 20.6154 10.6037 20.6154 10.8462L16.9231 10.8462Z"
        fill="white"
      />
    </svg>
  ),
  custom: (
    <svg width={32} height={32} viewBox="0 0 24 25" fill="none">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 2C0 0.895431 0.895431 0 2 0H22C23.1046 0 24 0.895431 24 2V22.5143C24 23.6189 23.1046 24.5143 22 24.5143H2C0.89543 24.5143 0 23.6189 0 22.5143V2Z"
        fill="#C1E1F8"
      />
      <path
        d="M5.07617 10.3711C5.84081 10.3712 6.46094 10.9912 6.46094 11.7559V11.8154C6.46073 12.5799 5.84068 13.1991 5.07617 13.1992C4.3116 13.1992 3.69161 12.58 3.69141 11.8154V11.7559C3.69141 10.9912 4.31147 10.3711 5.07617 10.3711ZM18.9219 10.3711C19.6866 10.3711 20.3066 10.9912 20.3066 11.7559V11.8154C20.3064 12.58 19.6865 13.1992 18.9219 13.1992C18.1574 13.1991 17.5373 12.5799 17.5371 11.8154V11.7559C17.5371 10.9913 18.1573 10.3713 18.9219 10.3711Z"
        fill="white"
      />
    </svg>
  ),
};

function TovSelectedCheckIcon() {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none" style={{ marginLeft: 4 }} aria-hidden="true">
      <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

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
                  {TOV_ICON[opt.id]}
                </div>
                <div className="tov-card-text">
                  <div className="tov-card-title">{opt.title}</div>
                  <div className="tov-card-desc">{opt.desc}</div>
                </div>
                <div className="tov-card-action">
                  {tone === opt.id ? (
                    <button type="button" className="btn btn-primary btn-sm">
                      Selected
                      <TovSelectedCheckIcon />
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
