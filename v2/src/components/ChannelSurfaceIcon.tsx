/**
 * Per-surface disc icon on the Deploy channel page's "Connected channels"
 * list, ported from v1's `CHANNEL_SURFACES` (index.html ~15649-15655): a
 * colored 32px disc with an inline brand mark for web/iOS/Android, or a
 * neutral disc with a generic glyph for email/phone.
 */
import type { ChannelSurfaceKind } from '../state/agentTypes';

export function ChannelSurfaceIcon({ kind }: { kind: ChannelSurfaceKind }) {
  switch (kind) {
    case 'web':
      return (
        <div className="ctc-channel-icon" style={{ background: '#17494D' }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M9.5 11.5L12.5 14.5V11.5H9.5ZM4.25 2.5C2.18 2.5 0.5 4.18 0.5 6.25C0.5 8.32 2.18 10 4.25 10H11.75C13.82 10 15.5 8.32 15.5 6.25C15.5 4.18 13.82 2.5 11.75 2.5H4.25Z" fill="white" />
          </svg>
        </div>
      );
    case 'ios':
      return (
        <div className="ctc-channel-icon" style={{ background: '#000' }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M11.8 8.15c0-1.26.74-2.34 1.82-2.87-.96-.88-2.2-.93-2.42-.93-.585 0-1.003.155-1.406.304-.39.144-.76.28-1.294.28-.534 0-.903-.136-1.294-.28C6.803 4.44 6.421 4.29 5.836 4.29 5.467 4.29 2.235 4.4 2.235 8.37c0 3.245 2.278 6.417 3.6 6.417.81 0 1.276-.184 1.687-.346.322-.127.6-.237 1.015-.237.415 0 .693.11 1.014.237.412.161.878.346 1.687.346.927 0 2.246-1.558 3-3.606-1.421-.358-2.398-1.61-2.398-3.075zM11.2 1.6c-1.758.35-3.018 1.76-3 3.5 1.758-.35 3.018-1.76 3-3.5z"
              fill="white"
            />
          </svg>
        </div>
      );
    case 'android':
      return (
        <div className="ctc-channel-icon" style={{ background: '#3DDC84' }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M9.844 8.363a.667.667 0 1 1 0-1.334.667.667 0 0 1 0 1.334Zm-3.681 0a.667.667 0 1 1 0-1.334.667.667 0 0 1 0 1.334Zm3.8-4.003.669-1.152a.167.167 0 0 0-.29-.167l-.677 1.164a5.98 5.98 0 0 0-2.665-.61c-.937 0-1.815.222-2.583.61L3.045 2.884a.167.167 0 0 0-.29.167l.665 1.153C1.964 5.204.767 6.98.5 9h11c-.148-1.818-1.263-3.373-2.537-4.64Z"
              fill="white"
            />
          </svg>
        </div>
      );
    case 'email':
      return (
        <div className="ctc-channel-icon ctc-channel-icon--glyph">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m2 6 10 7 10-7" />
          </svg>
        </div>
      );
    case 'phone':
      return (
        <div className="ctc-channel-icon ctc-channel-icon--glyph">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
          </svg>
        </div>
      );
  }
}
