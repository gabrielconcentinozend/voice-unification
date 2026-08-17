/**
 * Agent/profile data, ported verbatim from v1/index.html lines ~15099–15483.
 * The demo runs two stacks side by side: the Uber agents answer on Zendesk,
 * the Uber Eats agent answers on Fin (Intercom) through a platform connection.
 * `default` is the Uber content the pages ship with; picker options without a
 * matching key (driver, uber-freight, uber-fleet) fall back to `default`,
 * exactly like v1's `agentProfile()` helper.
 */
import type { AgentPickerOption, AgentPlatform, AgentProfile, OverviewChannelKey } from './agentTypes';

export const AGENT_PICKER_OPTIONS: AgentPickerOption[] = [
  { id: 'uber', label: 'Uber agent', brand: 'uber', iconSrc: '/assets/uber.png' },
  { id: 'driver', label: 'Uberites agent', brand: 'uber', iconSrc: '/assets/uber-driver.png' },
  { id: 'uber-eats', label: 'Uber Eats agent', brand: 'uber-eats', iconSrc: '/assets/uber-eats.png' },
  { id: 'uber-freight', label: 'Uber Freight agent', brand: 'uber-freight', iconSrc: '/assets/uber-freight.png' },
  { id: 'uber-fleet', label: 'Uber Fleet agent', brand: 'uber-fleet', iconSrc: '/assets/uber-fleet.png' },
];

export const DEFAULT_AGENT_ID = 'uber';

export const AGENT_PLATFORMS: Record<string, AgentPlatform> = {
  zendesk: {
    id: 'zendesk',
    label: 'Zendesk',
    short: 'Zendesk',
    logo: '/assets/systems/zendesk.svg',
    channels: { messaging: 'Zendesk Messaging', email: 'Zendesk Email', voice: 'Zendesk Voice' },
  },
  fin: {
    id: 'fin',
    label: 'Fin (Intercom)',
    short: 'Fin',
    logo: '/assets/systems/fin.png',
    multiply: true,
    channels: { messaging: 'Fin Messenger', email: 'Fin Email', voice: 'Fin Voice' },
  },
};

const OVERVIEW_CHANNEL_METRICS: AgentProfile['performance']['metrics'] = {
  all: { label: 'All channels', volume: '6,853', excluded: '0', categorized: '6,853', fcr: '75.2%', frt: '25.5 hrs', fullres: '31.7 hrs', sentiment: '41.4%', reply: '11.3 hrs' },
  messaging: { label: 'Messaging', volume: '3,912', excluded: '0', categorized: '3,912', fcr: '81.4%', frt: '9.8 hrs', fullres: '14.3 hrs', sentiment: '46.8%', reply: '2.4 hrs' },
  email: { label: 'Email', volume: '2,146', excluded: '0', categorized: '2,146', fcr: '68.9%', frt: '41.2 hrs', fullres: '48.9 hrs', sentiment: '33.5%', reply: '19.6 hrs' },
  voice: { label: 'Voice', volume: '795', excluded: '0', categorized: '795', fcr: '72.6%', frt: '4.6 hrs', fullres: '7.2 hrs', sentiment: '44.1%', reply: '0.6 hrs' },
};

const OVERVIEW_CHART_DATA: AgentProfile['performance']['charts'] = {
  all: {
    deflRate: 61, deflPrev: 54, deflCount: '4,181', nonDeflCount: '2,672', nonDeflShare: '39%',
    saved: '$52,260', savedPrev: '$42,880 previous',
    csat: 88, csatDelta: 3.4,
    csatNow: [83, 84.5, 85, 87, 86.5, 89, 88.5, 90],
    csatPrev: [80, 81, 80.5, 82, 81.5, 83.5, 83, 84.5],
    relevance: 92, relCount: '3,857', relOff: '324', relDelta: 1.8,
    fbTotal: '1,204', fbUp: '1,058', fbDown: '146', fbUpShare: 88,
  },
  messaging: {
    deflRate: 71, deflPrev: 63, deflCount: '2,777', nonDeflCount: '1,135', nonDeflShare: '29%',
    saved: '$34,710', savedPrev: '$28,940 previous',
    csat: 91, csatDelta: 2.6,
    csatNow: [87, 88, 89, 90.5, 90, 92, 91.5, 93],
    csatPrev: [84, 85, 86, 87, 86.5, 88, 88, 89],
    relevance: 94, relCount: '2,610', relOff: '167', relDelta: 1.2,
    fbTotal: '786', fbUp: '712', fbDown: '74', fbUpShare: 91,
  },
  email: {
    deflRate: 51, deflPrev: 44, deflCount: '1,094', nonDeflCount: '1,052', nonDeflShare: '49%',
    saved: '$13,675', savedPrev: '$10,980 previous',
    csat: 84, csatDelta: 4.1,
    csatNow: [79, 80, 81, 83, 82.5, 85, 84.5, 87],
    csatPrev: [75, 76, 77, 78, 78.5, 80, 79.5, 81],
    relevance: 89, relCount: '974', relOff: '120', relDelta: 2.4,
    fbTotal: '318', fbUp: '262', fbDown: '56', fbUpShare: 82,
  },
  voice: {
    deflRate: 39, deflPrev: 31, deflCount: '310', nonDeflCount: '485', nonDeflShare: '61%',
    saved: '$3,875', savedPrev: '$2,960 previous',
    csat: 86, csatDelta: 5.2,
    csatNow: [80, 82, 83, 85, 84, 87, 86.5, 89],
    csatPrev: [74, 76, 77, 79, 78.5, 81, 80.5, 83],
    relevance: 88, relCount: '273', relOff: '37', relDelta: 3.1,
    fbTotal: '100', fbUp: '84', fbDown: '16', fbUpShare: 84,
  },
};

const EATS_METRICS: AgentProfile['performance']['metrics'] = {
  all: { label: 'All channels', volume: '12,480', excluded: '0', categorized: '12,480', fcr: '82.6%', frt: '3.4 hrs', fullres: '5.1 hrs', sentiment: '47.9%', reply: '1.2 hrs' },
  messaging: { label: 'Messaging', volume: '9,240', excluded: '0', categorized: '9,240', fcr: '86.1%', frt: '1.6 hrs', fullres: '2.7 hrs', sentiment: '51.2%', reply: '0.5 hrs' },
  email: { label: 'Email', volume: '2,310', excluded: '0', categorized: '2,310', fcr: '71.4%', frt: '12.8 hrs', fullres: '16.4 hrs', sentiment: '37.6%', reply: '5.3 hrs' },
  voice: { label: 'Voice', volume: '930', excluded: '0', categorized: '930', fcr: '74.8%', frt: '2.2 hrs', fullres: '3.6 hrs', sentiment: '43.1%', reply: '0.4 hrs' },
};

const EATS_CHARTS: AgentProfile['performance']['charts'] = {
  all: {
    deflRate: 74, deflPrev: 66, deflCount: '9,235', nonDeflCount: '3,245', nonDeflShare: '26%',
    saved: '$115,438', savedPrev: '$96,270 previous',
    csat: 91, csatDelta: 2.1,
    csatNow: [88, 89, 90, 91.5, 91, 92.5, 92, 93.5],
    csatPrev: [85, 86, 87, 88, 88.5, 89.5, 89, 90.5],
    relevance: 95, relCount: '8,755', relOff: '480', relDelta: 1.4,
    fbTotal: '2,484', fbUp: '2,222', fbDown: '262', fbUpShare: 89,
  },
  messaging: {
    deflRate: 79, deflPrev: 71, deflCount: '7,300', nonDeflCount: '1,940', nonDeflShare: '21%',
    saved: '$91,250', savedPrev: '$77,240 previous',
    csat: 93, csatDelta: 1.8,
    csatNow: [90, 91, 92, 93.5, 93, 94.5, 94, 95],
    csatPrev: [88, 89, 89.5, 90.5, 90, 92, 91.5, 92.5],
    relevance: 96, relCount: '7,008', relOff: '292', relDelta: 0.9,
    fbTotal: '1,820', fbUp: '1,674', fbDown: '146', fbUpShare: 92,
  },
  email: {
    deflRate: 58, deflPrev: 49, deflCount: '1,340', nonDeflCount: '970', nonDeflShare: '42%',
    saved: '$16,750', savedPrev: '$13,180 previous',
    csat: 86, csatDelta: 3.6,
    csatNow: [82, 83, 84, 86, 85.5, 88, 87, 89],
    csatPrev: [78, 79, 80, 81, 82, 83, 82.5, 84],
    relevance: 90, relCount: '1,206', relOff: '134', relDelta: 2.7,
    fbTotal: '496', fbUp: '407', fbDown: '89', fbUpShare: 82,
  },
  voice: {
    deflRate: 64, deflPrev: 55, deflCount: '595', nonDeflCount: '335', nonDeflShare: '36%',
    saved: '$7,438', savedPrev: '$5,850 previous',
    csat: 89, csatDelta: 2.9,
    csatNow: [85, 86, 87, 89, 88, 90.5, 90, 92],
    csatPrev: [81, 83, 84, 85, 85.5, 87, 86.5, 88],
    relevance: 91, relCount: '541', relOff: '54', relDelta: 3.3,
    fbTotal: '168', fbUp: '141', fbDown: '27', fbUpShare: 84,
  },
};

export const AGENT_PROFILES: Record<string, AgentProfile> = {
  default: {
    platform: 'zendesk',
    label: 'Uber agent',
    // One page per channel rather than three pages that get renamed: a channel is a
    // named surface on a named platform, and an agent can answer on more than one
    // platform at once. A channel with no surfaces hasn't been connected yet.
    channels: [
      {
        id: 'zendesk-messaging', platform: 'zendesk', type: 'messaging', label: 'Messaging', status: 'live',
        surfaces: [
          { name: 'Uber Help Centre', kind: 'web' },
          { name: 'Uber Rider', kind: 'ios' },
          { name: 'Uber Rider', kind: 'android' },
        ],
      },
      { id: 'zendesk-email', platform: 'zendesk', type: 'email', label: 'Email' },
      { id: 'zendesk-voice', platform: 'zendesk', type: 'voice', label: 'Voice' },
    ],
    performance: { metrics: OVERVIEW_CHANNEL_METRICS, charts: OVERVIEW_CHART_DATA },
    knowledge: {
      insights: [42, 67, 81],
      sections: [
        { title: 'Zendesk knowledge base', cards: [
          { name: 'Uber knowledge base', meta: '52 articles connected', tag: 'Internal', logo: '/assets/systems/zendesk.svg', action: 'Edit' },
        ] },
        { title: 'External', cards: [
          { name: 'Confluence', meta: 'External · Last updated 12 mins ago', logo: '/assets/confluence-icon.png', action: 'Refresh' },
          { name: 'Guru', meta: 'External help center · Last updated 12 mins ago', letter: 'G', action: 'Refresh' },
        ] },
      ],
      articles: [
        ['How to request a ride', 'Zendesk', true],
        ['Cancelling a trip and cancellation fees', 'Zendesk', true],
        ['Updating your payment method', 'Zendesk', true],
        ['Report a lost item', 'Zendesk', true],
        ['Uber One membership benefits', 'Confluence', true],
        ['Airport pickup rules by city', 'Confluence', false],
        ['Driver document requirements', 'Guru', true],
        ['Fare estimates and surge pricing', 'Guru', false],
      ],
    },
  },

  // Eats runs at roughly twice Uber's volume and answers far faster — an order is
  // in transit while the conversation happens, so the time metrics are in hours
  // rather than days and messaging carries most of it.
  'uber-eats': {
    platform: 'fin',
    label: 'Uber Eats agent',
    channels: [
      {
        id: 'fin-messenger', platform: 'fin', type: 'messaging', label: 'Messaging', status: 'live',
        surfaces: [
          { name: 'Uber Eats', kind: 'web' },
          { name: 'Uber Eats', kind: 'ios' },
          { name: 'Uber Eats', kind: 'android' },
        ],
      },
      { id: 'fin-email', platform: 'fin', type: 'email', label: 'Email', status: 'live', surfaces: [{ name: 'eats-support@uber.com', kind: 'email' }] },
      { id: 'fin-voice', platform: 'fin', type: 'voice', label: 'Voice' },
    ],
    performance: { metrics: EATS_METRICS, charts: EATS_CHARTS },
    knowledge: {
      insights: [58, 74, 69],
      sections: [
        // Eats answers on Fin, but the merchant side is still on Zendesk — so the
        // Intercom help centre sits under External here, the way any knowledge
        // living off the Zendesk knowledge base does.
        { title: 'Zendesk knowledge base', cards: [
          { name: 'Uber Eats merchant help centre', meta: '34 articles connected', tag: 'Internal', logo: '/assets/systems/zendesk.svg', action: 'Edit' },
        ] },
        { title: 'External', cards: [
          { name: 'Intercom Uber Eats help centre', meta: 'External · 86 articles synced · 8 mins ago', logo: '/assets/systems/fin.png', multiply: true, action: 'Refresh' },
          { name: 'Restaurant partner handbook', meta: 'Confluence · Last updated 4 mins ago', logo: '/assets/confluence-icon.png', action: 'Refresh' },
          { name: 'Courier operations wiki', meta: 'External help center · Last updated 21 mins ago', letter: 'C', action: 'Refresh' },
        ] },
      ],
      articles: [
        ['Where is my order?', 'Fin (Intercom)', true],
        ['Missing or incorrect items', 'Fin (Intercom)', true],
        ['Cancelling an order after checkout', 'Fin (Intercom)', true],
        ['Refunds for a cold or spilled order', 'Fin (Intercom)', true],
        ['Contacting your courier', 'Fin (Intercom)', true],
        ['Delivery fees and service charges', 'Fin (Intercom)', false],
        ['Uber One benefits for Eats orders', 'Confluence', true],
        ['Restaurant opening hours and availability', 'Confluence', false],
      ],
    },
  },
};

/** Equivalent to v1's agentProfile(agentId): falls back to `default` for unknown ids. */
export function agentProfile(agentId: string | undefined): AgentProfile {
  return (agentId && AGENT_PROFILES[agentId]) || AGENT_PROFILES.default;
}

export function agentPlatform(agentId: string | undefined): AgentPlatform {
  return AGENT_PLATFORMS[agentProfile(agentId).platform] || AGENT_PLATFORMS.zendesk;
}

export const OVERVIEW_CHANNEL_KEYS: OverviewChannelKey[] = ['all', 'messaging', 'email', 'voice'];
