/**
 * Data for the Platform connections page's integration cards + details
 * drawer, ported verbatim from v1/index.html's `INTEGRATIONS` (~18350-18431)
 * and `PLATFORM_CONNECTIONS` (~18595-18598).
 */
export interface IntegrationRecord {
  key: string;
  name: string;
  cta: string;
  ctaConnected?: string;
  logoSrc: string;
  tint: string;
  glyph: number;
  invert?: boolean;
  multiply?: boolean;
  /** One-liner, used as the details drawer's subtitle. */
  tagline: string;
  /** Card body copy — what the agent can do on this platform (Figma 2200:5483). */
  pitch: string;
  setupTitle: string;
  setupText: string;
  certLabel: string;
  displayName: string;
  selectLabel: string;
  selectOptions: string[];
  secretLabel: string;
  secretHint: string;
  userLabel: string;
  user: string;
  userHint: string;
  syncLines: [string, string][];
  connected: boolean;
  editedOn: string;
  syncedAt?: string;
}

export const INT_EDITED_BY = 'caroline.murphy@uber.com';

export const INTEGRATIONS: Record<string, IntegrationRecord> = {
  zendesk: {
    key: 'zendesk',
    name: 'Zendesk',
    cta: 'Connect',
    ctaConnected: 'Disconnect',
    logoSrc: '/assets/logo-zendesk.svg',
    tint: '#202121',
    glyph: 20,
    invert: true,
    tagline: 'The instance this AI agent runs on, including its knowledge, tickets and channels',
    pitch:
      "Zendesk's CX AI Agent can resolve customer queries across cases, emails and messages on your Zendesk instance. The Zendesk CX Agent connects seamlessly to your Zendesk instance and automatically connects with your existing knowledge and ticket data. Start automating across your Zendesk channels in a few simple steps.",
    setupTitle: 'Instance access',
    setupText:
      'The agent reads this instance directly, so there is nothing to authorise. Point it at a different subdomain if you are moving the agent to another instance.',
    certLabel: 'View instance settings',
    displayName: 'Uber (production)',
    selectLabel: 'Instance',
    selectOptions: ['uber.zendesk.com', 'uber-sandbox.zendesk.com'],
    secretLabel: 'API token',
    secretHint: 'Managed for you — rotate it from Admin Center if it is ever exposed',
    userLabel: 'Instance owner',
    user: 'caroline.murphy@uber.com',
    userHint: 'The admin the agent acts on behalf of for ticket and knowledge access',
    syncLines: [
      ['Objects read', 'Tickets, Help centre, Users'],
      ['Records in last run', '41,260'],
      ['Run time', '6.8s'],
    ],
    connected: true,
    editedOn: 'Aug 6, 2026',
    syncedAt: 'Aug 10, 2026 · 10:22',
  },
  salesforce: {
    key: 'salesforce',
    name: 'Salesforce',
    cta: 'Connect',
    logoSrc: '/assets/systems/salesforce.svg',
    tint: 'rgba(185,225,241,0.57)',
    glyph: 20,
    tagline: 'Solutions provider for sales, service, commerce, IT and customer relationship management',
    pitch:
      "Zendesk's CX AI Agent can resolve customer queries across cases, emails and messages on Service Cloud. The Zendesk CX Agent delivers superior performance, answers more complex questions, and is easier to set up, creating a better experience for your team and your customers.",
    setupTitle: 'External Client App setup',
    setupText:
      'To connect Salesforce with JWT authentication you need an External Client App in your Salesforce org, configured with the certificate generated below.',
    certLabel: 'Generate & download certificate',
    displayName: 'Salesforce (JWT)',
    selectLabel: 'Environment',
    selectOptions: ['Production', 'Sandbox'],
    secretLabel: 'Consumer key',
    secretHint: "Found in your External Client App's OAuth settings",
    userLabel: 'Integration username',
    user: 'ai.agent@uber.com',
    userHint: 'The Salesforce user the AI agent authenticates as for API access',
    syncLines: [
      ['Objects read', 'Cases, Contacts, Orders'],
      ['Records in last run', '12,480'],
      ['Run time', '4.2s'],
    ],
    connected: false,
    editedOn: '',
  },
  fin: {
    key: 'fin',
    name: 'Fin (Intercom)',
    cta: 'Connect',
    logoSrc: '/assets/systems/fin.png',
    tint: 'rgba(233,233,233,0.57)',
    glyph: 18,
    multiply: true,
    tagline: 'Customer service platform for messaging, help centre and AI-assisted support',
    pitch:
      "Zendesk's CX AI Agent can resolve customer queries across cases, emails and messages on Intercom. The Zendesk CX Agent delivers superior performance, answers more complex questions, and is easier to set up, creating a better experience for your team and your customers.",
    setupTitle: 'Intercom app install',
    setupText: 'Install the Zendesk CX Agent app from the Intercom App Store, then paste the access token it issues below.',
    certLabel: 'Open the Intercom App Store',
    displayName: 'Fin (Intercom)',
    selectLabel: 'Data region',
    selectOptions: ['United States', 'Europe', 'Australia'],
    secretLabel: 'Access token',
    secretHint: "Found under Authentication in your Intercom app's settings",
    userLabel: 'Workspace ID',
    user: 'uber-rider-support',
    userHint: 'The Intercom workspace the AI agent reads conversations from',
    syncLines: [
      ['Objects read', 'Conversations, Contacts'],
      ['Records in last run', '8,215'],
      ['Run time', '2.8s'],
    ],
    connected: false,
    editedOn: '',
  },
  freshdesk: {
    key: 'freshdesk',
    name: 'Freshdesk',
    cta: 'Connect',
    logoSrc: '/assets/systems/freshdesk.png',
    tint: 'rgba(35,183,105,0.23)',
    glyph: 18,
    tagline: 'Ticketing and helpdesk software for email, chat and phone support',
    pitch:
      "Zendesk's CX AI Agent can resolve customer queries across cases, emails and messages on Freshdesk. The Zendesk CX Agent delivers superior performance, answers more complex questions, and is easier to set up, creating a better experience for your team and your customers.",
    setupTitle: 'API key access',
    setupText: 'Create a dedicated agent in Freshdesk with ticket and contact scopes, then paste its API key below.',
    certLabel: 'View full setup instructions',
    displayName: 'Freshdesk (API key)',
    selectLabel: 'Environment',
    selectOptions: ['Production', 'Sandbox'],
    secretLabel: 'API key',
    secretHint: 'Found under Profile settings → API key in Freshdesk',
    userLabel: 'Freshdesk domain',
    user: 'uber.freshdesk.com',
    userHint: 'The helpdesk the AI agent reads tickets from',
    syncLines: [
      ['Objects read', 'Tickets, Contacts, Companies'],
      ['Records in last run', '6,940'],
      ['Run time', '3.1s'],
    ],
    connected: false,
    editedOn: '',
  },
  kustomer: {
    key: 'kustomer',
    name: 'Kustomer',
    cta: 'Connect',
    logoSrc: '/assets/systems/kustomer.png',
    tint: 'rgba(242,81,77,0.13)',
    glyph: 18,
    tagline: 'CRM platform built around the customer timeline rather than the ticket',
    pitch:
      "Zendesk's CX AI Agent can resolve customer queries across cases, emails and messages on Kustomer. The Zendesk CX Agent delivers superior performance, answers more complex questions, and is easier to set up, creating a better experience for your team and your customers.",
    setupTitle: 'API key access',
    setupText: 'Create an API key in Kustomer with customer and conversation read scopes, then paste it below.',
    certLabel: 'View full setup instructions',
    displayName: 'Kustomer (API key)',
    selectLabel: 'Environment',
    selectOptions: ['Production', 'Sandbox'],
    secretLabel: 'API key',
    secretHint: 'Found under Settings → Security → API keys in Kustomer',
    userLabel: 'Organisation name',
    user: 'uber',
    userHint: 'The Kustomer org the AI agent reads customer history from',
    syncLines: [
      ['Objects read', 'Customers, Conversations'],
      ['Records in last run', '5,120'],
      ['Run time', '2.4s'],
    ],
    connected: false,
    editedOn: '',
  },
};

export const PLATFORM_CONNECTIONS: Record<string, { displayName: string; user: string }> = {
  zendesk: { displayName: 'Uber (production)', user: 'caroline.murphy@uber.com' },
  fin: { displayName: 'Fin (Intercom) — Uber Eats', user: 'uber-eats-support' },
};
