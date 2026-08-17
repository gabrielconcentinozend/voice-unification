/**
 * Channels, ported from v1/index.html #page-deploy-channels (line 11359).
 * Six channel cards in a 3-col grid; icon glyphs/colors/status text are
 * copied verbatim from v1's inline SVGs and inline `style` background/fill
 * values (`.grid-3`/`.ch-card*` are page-scoped in ChannelsPage.css since
 * they don't exist in global.css yet).
 */
import './ChannelsPage.css';
import { StickyHeader } from '../../nav/StickyHeader';

interface ChannelCard {
  id: string;
  name: string;
  bg: string;
  fill: string;
  icon: React.ReactNode;
  active?: boolean;
}

const MESSAGING_ICON = (
  <path d="M18 2H2a1 1 0 00-1 1v14l3-3h14a1 1 0 001-1V3a1 1 0 00-1-1z" />
);
const EMAIL_ICON = (
  <path d="M18 4H2a1 1 0 00-1 1v10a1 1 0 001 1h16a1 1 0 001-1V5a1 1 0 00-1-1zm0 3l-8 5-8-5V5l8 5 8-5v2z" />
);
const VOICE_ICON = (
  <path d="M17.924 13.617a14.003 14.003 0 01-3.128-.515.998.998 0 00-1.018.252l-2.2 2.2a15.08 15.08 0 01-6.593-6.593l2.2-2.2a.999.999 0 00.252-1.018A14.003 14.003 0 016.922 2.615.999.999 0 005.924 2H3a1 1 0 00-1 1c0 9.389 7.611 17 17 17a1 1 0 001-1v-2.924a.999.999 0 00-.076-.459z" />
);
const WEB_WIDGET_ICON = (
  <path
    fillRule="evenodd"
    clipRule="evenodd"
    d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 012-2h1.064a8.07 8.07 0 01.236 2H15a2 2 0 00-2 2v2.5a.5.5 0 01-.5.5H11a2 2 0 00-2 2v2.062A7.96 7.96 0 014.332 8.027z"
  />
);
const APP_ICON = (
  <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm14 1a1 1 0 00-1-1H5a1 1 0 000 2h10a1 1 0 001-1z" />
);

const CHANNELS: ChannelCard[] = [
  {
    id: 'messaging',
    name: 'Messaging',
    bg: 'var(--opacity-primary-200)',
    fill: 'var(--fg-primary)',
    icon: MESSAGING_ICON,
    active: true,
  },
  {
    id: 'email',
    name: 'Email',
    bg: 'var(--yellow-100)',
    fill: 'var(--yellow-700)',
    icon: EMAIL_ICON,
  },
  {
    id: 'voice',
    name: 'Voice',
    bg: 'var(--royal-100)',
    fill: 'var(--royal-700)',
    icon: VOICE_ICON,
  },
  {
    id: 'web-widget',
    name: 'Web Widget',
    bg: 'var(--green-100)',
    fill: 'var(--green-700)',
    icon: WEB_WIDGET_ICON,
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    bg: 'var(--green-100)',
    fill: 'var(--green-700)',
    icon: APP_ICON,
  },
  {
    id: 'slack',
    name: 'Slack',
    bg: 'var(--royal-100)',
    fill: 'var(--royal-700)',
    icon: APP_ICON,
  },
];

function ChannelCardView({ channel }: { channel: ChannelCard }) {
  return (
    <div className="ch-card">
      <div className="ch-card-icon" style={{ background: channel.bg }}>
        <svg width={20} height={20} viewBox="0 0 20 20" fill={channel.fill}>
          {channel.icon}
        </svg>
      </div>
      <div>
        <div className="ch-card-name">{channel.name}</div>
        {channel.active ? (
          <div className="ch-card-status">
            <span className="status active">
              <span className="dot" /> Active
            </span>
          </div>
        ) : (
          <div className="ch-card-status" style={{ color: 'var(--fg-subtle)' }}>
            Not configured
          </div>
        )}
      </div>
    </div>
  );
}

export function ChannelsPage() {
  return (
    <div>
      <StickyHeader pageId="deploy-channels" />
      <div className="grid-3">
        {CHANNELS.map((channel) => (
          <ChannelCardView key={channel.id} channel={channel} />
        ))}
      </div>
    </div>
  );
}
