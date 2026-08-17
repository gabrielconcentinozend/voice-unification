/**
 * Actions, ported from v1/index.html #page-skills-actions (lines 11323–11354)
 * plus its data/render helpers: CA_ACTION_SYSTEMS, CA_ACTION_LIBRARY,
 * actionCardHtml(), renderActionLibrary() (index.html ~18207–18344). Installed/
 * Available tabs, each a set of `.ca-group`s (by system family) of `.ca-card`s,
 * filterable by the shared search field.
 */
import { useMemo, useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';
import { TabSwitch } from '../../components/TabSwitch';
import './ActionsPage.css';

type ViewKey = 'installed' | 'available';

interface ActionItem {
  name: string;
  system: string;
  desc: string;
  active?: boolean;
  usage?: string;
  trend?: 'up' | 'down';
}

interface ActionGroup {
  label: string;
  actions: ActionItem[];
}

const CA_ACTION_SYSTEMS: Record<string, string> = {
  Zendesk: '/assets/systems/zendesk.svg',
  Shopify: '/assets/systems/shopify.svg',
  UPS: '/assets/systems/ups.svg',
  BigCommerce: '/assets/systems/bigcommerce.svg',
  Stripe: '/assets/systems/stripe.svg',
  Salesforce: '/assets/systems/salesforce.svg',
  Twilio: '/assets/systems/twilio.svg',
  'Oracle NetSuite': '/assets/systems/oracle.svg',
};

const CA_ACTION_LIBRARY: Record<ViewKey, ActionGroup[]> = {
  installed: [
    {
      label: 'Payments',
      actions: [
        { name: 'Refund a trip fare', system: 'Stripe', active: true, desc: 'Issues a full or partial refund to the card the rider paid with.', usage: '65% (2,627)', trend: 'up' },
        { name: 'Check card on file', system: 'Stripe', active: true, desc: 'Confirms the card on file and whether the last charge went through.', usage: '48% (1,912)', trend: 'up' },
        { name: 'Check driver payout', system: 'Oracle NetSuite', active: false, desc: "Matches a driver's weekly payout against the trips they completed." },
      ],
    },
    {
      label: 'Support desk',
      actions: [
        { name: 'Update ticket status', system: 'Zendesk', active: true, desc: 'Moves the ticket to solved or pending once the conversation ends.', usage: '72% (8,140)', trend: 'up' },
        { name: 'Create a ticket', system: 'Zendesk', active: true, desc: 'Opens a ticket for a human team when a case needs a specialist.', usage: '31% (2,204)', trend: 'down' },
        { name: 'Look up rider profile', system: 'Salesforce', active: true, desc: 'Pulls account tier, Uber One status and recent contact history.', usage: '54% (4,388)', trend: 'up' },
      ],
    },
    {
      label: 'Trips',
      actions: [
        { name: 'Track a lost item', system: 'UPS', active: true, desc: 'Returns the courier status for an item a driver shipped back.', usage: '12% (503)', trend: 'up' },
        { name: 'Text the driver', system: 'Twilio', active: true, desc: 'Sends the driver an SMS to check the vehicle for a missing item.', usage: '27% (1,180)', trend: 'down' },
        { name: 'Resend a trip receipt', system: 'Twilio', active: false, desc: 'Sends the receipt for a completed trip by email or text.' },
      ],
    },
    {
      label: 'Account and safety',
      actions: [
        { name: 'Verify rider identity', system: 'Salesforce', active: true, desc: 'Confirms the account holder before anything on the account changes.', usage: '38% (3,102)', trend: 'up' },
        { name: 'Check membership', system: 'Oracle NetSuite', active: true, desc: 'Reads Uber One status, renewal date and the benefits used so far.', usage: '23% (1,566)', trend: 'up' },
        { name: 'Flag a safety report', system: 'Zendesk', active: true, desc: 'Escalates a safety report to the incident team with the trip attached.', usage: '9% (388)', trend: 'down' },
      ],
    },
  ],
  available: [
    {
      label: 'Payments',
      actions: [
        { name: 'Dispute a charge', system: 'Stripe', desc: 'Opens a chargeback case and attaches the trip evidence to it.' },
        { name: 'Issue account credit', system: 'Oracle NetSuite', desc: "Applies a goodwill credit against the rider's next trip." },
        { name: 'Split a fare', system: 'Stripe', desc: 'Splits the cost of a trip across two riders who shared it.' },
      ],
    },
    {
      label: 'Support desk',
      actions: [
        { name: 'Route to a specialist', system: 'Salesforce', desc: 'Hands the conversation to the team that owns the topic.' },
        { name: 'Schedule a callback', system: 'Twilio', desc: 'Books a call window and dials the rider when an agent frees up.' },
        { name: 'Tag a ticket', system: 'Zendesk', desc: 'Records why a conversation escalated so reporting can group it.' },
      ],
    },
    {
      label: 'Trips',
      actions: [
        { name: 'Cancel a booked trip', system: 'Salesforce', desc: 'Cancels a trip booked for later and waives the fee when policy allows.' },
        { name: 'Check driver ETA', system: 'Twilio', desc: 'Reads the live ETA and vehicle details for a trip in progress.' },
        { name: 'Open a lost item claim', system: 'Zendesk', desc: 'Starts a claim and notifies the driver who took the trip.' },
      ],
    },
  ],
};

const VIEW_ITEMS = [
  { label: 'Installed', value: 'installed' },
  { label: 'Available', value: 'available' },
];

function TrendIcon({ trend }: { trend: 'up' | 'down' }) {
  return (
    <svg
      className={`ca-trend ca-trend--${trend}`}
      viewBox="0 0 24 24"
      width={16}
      height={16}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

function KebabIcon() {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} fill="currentColor" aria-hidden="true">
      <path d="M8 4a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM8 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM8 16a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M11.5 7a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm-.82 4.74a6 6 0 111.06-1.06l3.04 3.04a.75.75 0 11-1.06 1.06l-3.04-3.04z" clipRule="evenodd" />
    </svg>
  );
}

function ActionCard({ action, installed }: { action: ActionItem; installed: boolean }) {
  return (
    <article className="ca-card">
      <div className="ca-card__head">
        <span className="ca-card__logo">
          <img src={CA_ACTION_SYSTEMS[action.system] ?? ''} width={16} height={16} alt="" />
        </span>
        <span className="ca-card__ident">
          <span className="ca-card__titles">
            <span className="ca-card__name" title={action.name}>
              {action.name}
            </span>
            {installed && <span className={`tag${action.active ? ' tag-green' : ''}`}>{action.active ? 'Active' : 'Inactive'}</span>}
          </span>
          <span className="ca-card__system">{action.system}</span>
        </span>
        <button type="button" className="more-btn" aria-label="Action options">
          <KebabIcon />
        </button>
      </div>
      <p className="ca-card__desc">{action.desc}</p>
      <div className="ca-card__foot">
        {!installed ? (
          <button type="button" className="btn btn-sm btn-outline">
            Install
          </button>
        ) : (
          <span className="ca-usage">
            <strong>Usage</strong>
            <span>{action.usage ?? 'None'}</span>
            {action.usage && <TrendIcon trend={action.trend === 'down' ? 'down' : 'up'} />}
          </span>
        )}
      </div>
    </article>
  );
}

export function ActionsPage() {
  const [view, setView] = useState<ViewKey>('installed');
  const [query, setQuery] = useState('');

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CA_ACTION_LIBRARY[view]
      .map((group) => ({ ...group, actions: q ? group.actions.filter((a) => a.name.toLowerCase().includes(q)) : group.actions }))
      .filter((group) => group.actions.length > 0);
  }, [view, query]);

  return (
    <div className="actions-page">
      <StickyHeader pageId="skills-actions" onCtaClick={() => {}} />
      <p className="page-desc">
        Description for &lsquo;actions&rsquo;&hellip;{' '}
        <a href="#" onClick={(e) => e.preventDefault()}>
          Learn about actions
        </a>
      </p>

      <div className="actions-toolbar">
        <TabSwitch label="Action library" items={VIEW_ITEMS} value={view} onChange={(v) => setView(v as ViewKey)} />
        <div className="toolbar">
          <div className="search-field">
            <SearchIcon />
            <input
              type="search"
              placeholder={view === 'installed' ? 'Search installed actions' : 'Search available actions'}
              aria-label="Search actions"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button type="button" className="btn btn-outline">
            Create new
          </button>
          <button type="button" className="btn btn-primary">
            Create action
          </button>
        </div>
      </div>

      {groups.length > 0 ? (
        groups.map((group) => (
          <section key={group.label} className="ca-group">
            <h2 className="ca-group__label">{group.label}</h2>
            <div className="ca-card-grid">
              {group.actions.map((action) => (
                <ActionCard key={action.name} action={action} installed={view === 'installed'} />
              ))}
            </div>
          </section>
        ))
      ) : (
        <div className="zero-state zero-state--tight">
          <p className="zero-state__title">
            {view === 'installed' ? 'No actions installed yet' : 'No available actions match your search'}
          </p>
          <p className="zero-state__desc">
            {view === 'installed' ? 'Install an action from the Available tab, or create your own.' : 'Try a different name or configuration keyword.'}
          </p>
        </div>
      )}
    </div>
  );
}
