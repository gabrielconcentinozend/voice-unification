/**
 * Procedure inventory, ported from v1/index.html's PROCEDURES_DEMO_BY_ID
 * (~17414–17544) plus the Eats records it merges in for the Uber Eats agent
 * (~19919–20000). Keyed by id and looked up through the active agent's
 * `procedures` list in state/agentContent.ts, so the Eats procedures live
 * alongside Uber's rather than replacing them — switching agents is just a
 * change of which ids the inventory lists.
 */

export type ProcedureChannel = 'messaging' | 'email' | 'voice';

export interface Procedure {
  id: string;
  name: string;
  subtitle: string;
  topicLabel: string;
  topicPath: string;
  arPercent: string;
  channels: ProcedureChannel[];
  segmentIds: string[];
  draft?: boolean;
}

export const PROCEDURES_BY_ID: Record<string, Procedure> = {
  'about-uber': {
    id: 'about-uber',
    name: 'About Uber',
    subtitle: 'General information on the business',
    topicLabel: 'Company overview',
    topicPath: 'Brand & company / Business guidelines / Company overview',
    arPercent: '15%',
    channels: ['messaging', 'email'],
    segmentIds: ['everyone'],
  },
  'ubers-philosophy': {
    id: 'ubers-philosophy',
    name: "Uber's philosophy",
    subtitle: 'General information on the business',
    topicLabel: 'Mission',
    topicPath: 'Brand & company / Business guidelines / Mission',
    arPercent: '43%',
    channels: ['messaging', 'voice', 'email'],
    segmentIds: ['everyone'],
  },
  refunds: {
    id: 'refunds',
    name: 'Refunds',
    subtitle: 'Refund requests for orders made less than 28 days since purchase.',
    topicLabel: 'Trip refunds',
    topicPath: 'Payments / Refunds & credits / Trip refunds',
    arPercent: '33%',
    channels: ['messaging', 'email'],
    segmentIds: ['signed-in-us-riders', 'california-residents'],
  },
  'knowledge-reply': {
    id: 'knowledge-reply',
    name: 'Knowledge reply',
    subtitle: 'How the AI agent responds when it finds a knowledge based answer',
    topicLabel: 'Knowledge answers',
    topicPath: 'General enquiries / Automated replies / Knowledge answers',
    arPercent: '12%',
    channels: ['messaging', 'voice', 'email'],
    segmentIds: ['everyone'],
  },
  'subscription-cancellation': {
    id: 'subscription-cancellation',
    name: 'Subscription cancellation',
    subtitle: 'How the AI agent responds when customer messages fall below the language detection threshold.',
    topicLabel: 'Cancel membership',
    topicPath: 'Memberships / Uber One / Cancel membership',
    arPercent: '65%',
    channels: ['messaging', 'voice'],
    segmentIds: ['guest-riders'],
    draft: true,
  },
  'more-information-needed': {
    id: 'more-information-needed',
    name: 'More information needed',
    subtitle: "How the AI agent responds when a generative reply can't be provided and no other topic is recognized.",
    topicLabel: 'Clarifying questions',
    topicPath: 'General enquiries / Automated replies / Clarifying questions',
    arPercent: '23%',
    channels: ['messaging'],
    segmentIds: ['everyone'],
  },
  'dog-food-selector': {
    id: 'dog-food-selector',
    name: 'Dog food selector',
    subtitle: 'Helping customers pick the right dog food for their pooch.',
    topicLabel: 'Food selector',
    topicPath: 'Products / Pet food / Food selector',
    arPercent: '12%',
    channels: ['messaging'],
    segmentIds: ['everyone'],
  },
  allergies: {
    id: 'allergies',
    name: 'Allergies',
    subtitle: 'Helping customers pick the right dog food for their pooch.',
    topicLabel: 'Allergies & dietary needs',
    topicPath: 'Products / Pet food / Allergies & dietary needs',
    arPercent: '12%',
    channels: ['messaging', 'voice'],
    segmentIds: ['latam-spanish-speakers'],
  },
  'collect-feedback': {
    id: 'collect-feedback',
    name: 'Collect feedback',
    subtitle: 'The AI agent will collect feedback from the customer.',
    topicLabel: 'CSAT survey',
    topicPath: 'Feedback / Surveys / CSAT survey',
    arPercent: '32%',
    channels: ['messaging', 'email'],
    segmentIds: ['everyone'],
  },

  'eats-about': {
    id: 'eats-about',
    name: 'About Uber Eats',
    subtitle: 'General information on the marketplace and how delivery works.',
    topicLabel: 'Company overview',
    topicPath: 'Brand & company / Business guidelines / Company overview',
    arPercent: '18%',
    channels: ['messaging', 'email'],
    segmentIds: ['everyone'],
  },
  'eats-order-status': {
    id: 'eats-order-status',
    name: 'Where is my order',
    subtitle: 'Live tracking and courier ETA questions while an order is in transit.',
    topicLabel: 'Order tracking',
    topicPath: 'Orders / Delivery / Order tracking',
    arPercent: '71%',
    channels: ['messaging', 'voice', 'email'],
    segmentIds: ['everyone'],
  },
  'eats-missing-items': {
    id: 'eats-missing-items',
    name: 'Missing or incorrect items',
    subtitle: 'An order arrived incomplete or with items the customer did not order.',
    topicLabel: 'Missing items',
    topicPath: 'Orders / Order accuracy / Missing items',
    arPercent: '54%',
    channels: ['messaging', 'email'],
    segmentIds: ['signed-in-us-riders'],
  },
  'eats-refunds': {
    id: 'eats-refunds',
    name: 'Order refunds',
    subtitle: 'Refund requests for orders placed in the last 14 days.',
    topicLabel: 'Order refunds',
    topicPath: 'Payments / Refunds & credits / Order refunds',
    arPercent: '47%',
    channels: ['messaging', 'email'],
    segmentIds: ['signed-in-us-riders', 'california-residents'],
  },
  'eats-cancel': {
    id: 'eats-cancel',
    name: 'Cancel an order',
    subtitle: 'Cancellations before and after the restaurant has accepted.',
    topicLabel: 'Cancel after checkout',
    topicPath: 'Orders / Cancellations / Cancel after checkout',
    arPercent: '38%',
    channels: ['messaging', 'voice'],
    segmentIds: ['everyone'],
  },
  'eats-courier': {
    id: 'eats-courier',
    name: 'Contact your courier',
    subtitle: 'Connects the customer to the courier without exchanging phone numbers.',
    topicLabel: 'Courier contact',
    topicPath: 'Orders / Delivery / Courier contact',
    arPercent: '29%',
    channels: ['messaging'],
    segmentIds: ['everyone'],
  },
  'eats-restaurant-closed': {
    id: 'eats-restaurant-closed',
    name: 'Restaurant closed or unavailable',
    subtitle: 'The store closed after the order was placed, or stopped accepting orders.',
    topicLabel: 'Store closed',
    topicPath: 'Merchants / Availability / Store closed',
    arPercent: '22%',
    channels: ['messaging', 'voice'],
    segmentIds: ['latam-spanish-speakers'],
  },
  'eats-uber-one': {
    id: 'eats-uber-one',
    name: 'Uber One for Eats',
    subtitle: 'Membership benefits, delivery fees and cancellation for Eats orders.',
    topicLabel: 'Eats benefits',
    topicPath: 'Memberships / Uber One / Eats benefits',
    arPercent: '61%',
    channels: ['messaging', 'voice', 'email'],
    segmentIds: ['guest-riders'],
  },
};

/** The agent's ordered id list resolved into records, skipping unknown ids. */
export function proceduresForIds(ids: string[]): Procedure[] {
  return ids.map((id) => PROCEDURES_BY_ID[id]).filter(Boolean);
}
