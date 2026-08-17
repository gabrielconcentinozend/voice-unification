/**
 * Platform connections, ported from v1/index.html #page-deploy-integrations
 * (lines 11483–11572). Card-grid pattern: `.tpi-card` has no direct Flora
 * equivalent (bespoke integration card), so it's built from the ported
 * `.tpi-*` classes in styles/global.css rather than a Flora Card.
 */
import { StickyHeader } from '../../nav/StickyHeader';

interface IntegrationCard {
  id: string;
  name: string;
  logoSrc: string;
  glyphSize?: string;
  tint?: string;
  dark?: boolean;
  multiply?: boolean;
  connected?: boolean;
  desc: string;
  secondaryLabel: string;
  ctaLabel: string;
}

const CURRENT: IntegrationCard = {
  id: 'zendesk',
  name: 'Zendesk',
  logoSrc: '/assets/logo-zendesk.svg',
  glyphSize: '20px',
  dark: true,
  connected: true,
  desc:
    "Zendesk's CX AI Agent can resolve customer queries across cases, emails and messages on your Zendesk instance. It connects seamlessly to your instance and picks up your existing knowledge and ticket data automatically. Start automating across your Zendesk channels in a few simple steps.",
  secondaryLabel: 'Update instance',
  ctaLabel: 'View details',
};

const THIRD_PARTY: IntegrationCard[] = [
  {
    id: 'fin',
    name: 'Fin (Intercom)',
    logoSrc: '/assets/systems/fin.png',
    tint: 'rgba(233,233,233,0.57)',
    multiply: true,
    desc:
      "Zendesk's CX AI Agent can resolve customer queries across cases, emails and messages on Intercom. The Zendesk CX Agent delivers superior performance, answers more complex questions, and is easier to set up, creating a better experience for your team and your customers.",
    secondaryLabel: 'Learn more',
    ctaLabel: 'Connect to Fin',
  },
  {
    id: 'freshdesk',
    name: 'Freshdesk',
    logoSrc: '/assets/systems/freshdesk.png',
    tint: 'rgba(35,183,105,0.23)',
    desc:
      "Zendesk's CX AI Agent can resolve customer queries across cases, emails and messages on Freshdesk. The Zendesk CX Agent delivers superior performance, answers more complex questions, and is easier to set up, creating a better experience for your team and your customers.",
    secondaryLabel: 'Learn more',
    ctaLabel: 'Connect to Freshdesk',
  },
  {
    id: 'kustomer',
    name: 'Kustomer',
    logoSrc: '/assets/systems/kustomer.png',
    tint: 'rgba(242,81,77,0.13)',
    desc:
      "Zendesk's CX AI Agent can resolve customer queries across cases, emails and messages on Kustomer. The Zendesk CX Agent delivers superior performance, answers more complex questions, and is easier to set up, creating a better experience for your team and your customers.",
    secondaryLabel: 'Learn more',
    ctaLabel: 'Connect to Kustomer',
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    logoSrc: '/assets/systems/salesforce.svg',
    tint: 'rgba(185,225,241,0.57)',
    glyphSize: '20px',
    desc:
      "Zendesk's CX AI Agent can resolve customer queries across cases, emails and messages on Service Cloud. The Zendesk CX Agent delivers superior performance, answers more complex questions, and is easier to set up, creating a better experience for your team and your customers.",
    secondaryLabel: 'Learn more',
    ctaLabel: 'Connect to Salesforce',
  },
];

function IntegrationCardView({ card }: { card: IntegrationCard }) {
  return (
    <article className="tpi-card" data-integration={card.id}>
      <div className="tpi-card__ident">
        <span
          className={`tpi-card__logo${card.dark ? ' tpi-card__logo--dark' : ''}`}
          style={{ '--tint': card.tint, '--glyph': card.glyphSize } as React.CSSProperties}
        >
          <img
            className={card.dark ? 'tpi-card__glyph--invert' : card.multiply ? 'tpi-card__glyph--multiply' : undefined}
            src={card.logoSrc}
            width={20}
            height={20}
            alt=""
          />
        </span>
        <h2 className="tpi-card__name">{card.name}</h2>
        {card.id === 'zendesk' && <span className="tag tag-blue">Recommended</span>}
        {card.connected && (
          <span className="tag tag-green tpi-card__tag-check tpi-card__status">
            Connected
            <svg viewBox="0 0 16 16" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx={8} cy={8} r={6} />
              <path d="M5.4 8.2l1.9 1.9 3.4-3.7" />
            </svg>
          </span>
        )}
      </div>
      <p className="tpi-card__desc">{card.desc}</p>
      <div className="tpi-card__foot">
        <button type="button" className="btn btn-sm btn-outline">
          {card.secondaryLabel}
        </button>
        <button type="button" className="btn btn-sm btn-primary tpi-card__cta">
          {card.ctaLabel}
        </button>
      </div>
    </article>
  );
}

export function PlatformConnectionsPage() {
  return (
    <div>
      <StickyHeader pageId="deploy-integrations" />
      <div className="tpi-list">
        <section className="tpi-group">
          <h2 className="tpi-group__label">Current connection</h2>
          <div className="tpi-group__cards">
            <IntegrationCardView card={CURRENT} />
          </div>
        </section>
        <section className="tpi-group">
          <h2 className="tpi-group__label">Third party</h2>
          <div className="tpi-group__cards">
            {THIRD_PARTY.map((card) => (
              <IntegrationCardView key={card.id} card={card} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
