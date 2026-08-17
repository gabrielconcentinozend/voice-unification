/**
 * Content for the live per-channel Deploy page (Settings + Handoff tabs),
 * ported verbatim from v1/index.html's `CHANNEL_TYPES` (~15625-15647) and
 * `CHANNEL_HANDOFF`/`HANDOFF_HOURS`/`HANDOFF_TIMES`/`HANDOFF_TIMEZONE(S)`
 * (~20458-20496). Not the dead `#page-deploy-settings` markup — v1 replaced
 * that with one generated page per channel (`channelPageHtml()`), which is
 * what this file backs.
 */
import type { AgentChannel, ChannelSurfaceKind } from './agentTypes';

export interface ChannelTypeConfig {
  label: string;
  desc: string;
  emptyTitle: string;
  emptyDesc: string;
  emptyCta: string;
}

export const CHANNEL_TYPES: Record<AgentChannel['type'], ChannelTypeConfig> = {
  messaging: {
    label: 'Messaging',
    desc: 'Choose the surfaces your AI agent answers on, and when a conversation should reach a teammate.',
    emptyTitle: 'Messaging not connected',
    emptyDesc: 'Connect a web widget or mobile SDK to let your agent answer live conversations',
    emptyCta: 'Connect messaging',
  },
  email: {
    label: 'Email',
    desc: 'Choose the addresses your AI agent answers from, and when a conversation should reach a teammate.',
    emptyTitle: 'Email not connected',
    emptyDesc: 'Connect an email address to let your agent handle customer email conversations',
    emptyCta: 'Connect email',
  },
  voice: {
    label: 'Voice',
    desc: 'Choose the numbers your AI agent answers, and when a call should reach a teammate.',
    emptyTitle: 'Voice not connected',
    emptyDesc: 'Connect a voice channel to enable phone-based customer support',
    emptyCta: 'Connect voice channel',
  },
};

/** Fallback surface type label when a surface doesn't set its own `type`. */
export const SURFACE_TYPE_LABEL: Record<ChannelSurfaceKind, string> = {
  web: 'Web Widget',
  ios: 'iOS SDK',
  android: 'Android SDK',
  email: 'Email address',
  phone: 'Phone number',
};

export interface ChannelHandoffConfig {
  banner: string;
  askLabel: string;
  askDesc: string;
  topics: string[];
  closedLabel: string;
  closedOptions: string[];
}

export const CHANNEL_HANDOFF: Record<AgentChannel['type'], ChannelHandoffConfig> = {
  messaging: {
    banner: 'The first match hands the conversation to a teammate and the rest are skipped.',
    askLabel: 'Customer asks for a person',
    askDesc: 'Wording like “talk to a human” hands off straight away.',
    topics: ['Safety incident', 'Payment dispute', 'Account compromised'],
    closedLabel: 'Outside business hours',
    closedOptions: [
      'Take a message and reply by email',
      'Offer a callback when we open',
      'Hold in queue until we open',
      'Let the AI agent keep trying',
    ],
  },
  email: {
    banner: 'The first match assigns the ticket to a teammate and the rest are skipped.',
    askLabel: 'Customer asks for a person',
    askDesc: 'A reply asking for a human assigns the ticket straight away.',
    topics: ['Safety incident', 'Refund over $100', 'Legal request'],
    closedLabel: 'Outside business hours',
    closedOptions: ['Queue for the next working day', 'Send an acknowledgement and queue', 'Let the AI agent keep trying'],
  },
  voice: {
    banner: 'The first match transfers the call to a teammate and the rest are skipped.',
    askLabel: 'Caller asks for a person',
    askDesc: 'Saying “agent” or pressing 0 transfers the call right away.',
    topics: ['Safety incident', 'Accessibility support', 'Account compromised'],
    closedLabel: 'Outside business hours',
    closedOptions: ['Offer a callback when we open', 'Take a voicemail', 'Let the AI agent keep trying'],
  },
};

export interface HandoffHoursRow {
  day: string;
  open: string;
  close: string;
  closed?: boolean;
}

export const HANDOFF_HOURS: HandoffHoursRow[] = [
  { day: 'Monday', open: '09:00', close: '18:00' },
  { day: 'Tuesday', open: '09:00', close: '18:00' },
  { day: 'Wednesday', open: '09:00', close: '18:00' },
  { day: 'Thursday', open: '09:00', close: '18:00' },
  { day: 'Friday', open: '09:00', close: '18:00' },
  { day: 'Saturday', open: '10:00', close: '16:00' },
  { day: 'Sunday', open: '10:00', close: '16:00', closed: true },
];

export const HANDOFF_TIMES = ['07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '16:00', '17:00', '18:00', '20:00', '22:00'];
export const HANDOFF_TIMEZONE = '(GMT-08:00) Pacific Time';
export const HANDOFF_TIMEZONES = [HANDOFF_TIMEZONE, '(GMT-05:00) Eastern Time', '(GMT+00:00) London', '(GMT+01:00) Dublin'];

export const VISIBILITY_OPTIONS = [
  'All segments',
  'Signed-in US riders',
  'Guest riders',
  'LATAM Spanish speakers',
  'California residents',
];

export const FRUSTRATION_OPTIONS = ['Any negative sentiment', 'Clearly frustrated', 'Only when angry'];
