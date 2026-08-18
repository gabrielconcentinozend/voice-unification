/**
 * Agent-scoped content, ported from v1/index.html's `AGENT_CONTENT`
 * (~19780–19915) and its `agentContent(agentId)` helper (~20002).
 *
 * Topics, automation opportunities and the procedure inventory all describe
 * what an agent actually handles, so they're the parts that change wholesale
 * when you swap agents — declared together here rather than beside each table,
 * so the two agents can be compared side by side. `default` is the Uber content
 * the pages ship with; agents without their own key (driver, uber-freight,
 * uber-fleet) fall back to it, exactly like agentProfile().
 */

export interface TopicRow {
  name: string;
  path: string;
  tickets: string;
  share: string;
  ticketsChange: string;
  ticketsBaseline: string;
  ticketsFavourable: boolean;
  frt: string;
  frtChange: string;
  frtBaseline: string;
  frtFavourable: boolean;
}

export interface TopicsOverview {
  categorized: string;
  uncategorized: string;
  fcr: string;
  frt: string;
  fullres: string;
  sentiment: string;
  reply: string;
  replies: string;
}

export type ImpactLevel = 'high' | 'med' | 'low';

export interface OpportunityItem {
  name: string;
  conversations: string;
  impact: ImpactLevel;
  potential: string;
}

export interface OpportunityGroup {
  topic: string;
  items: OpportunityItem[];
}

/** One Procedures-page insight card: value, donut share (null → no ring), trend. */
export interface ProcedureInsight {
  value: string;
  /** Rendered after the value in a smaller weight, e.g. the "k" in "72k". */
  valueUnit?: string;
  donut: number | null;
  trend: string;
}

export interface AgentContent {
  topics: { total: string; overview: TopicsOverview; rows: TopicRow[] };
  opportunities: { knowledge: OpportunityGroup[]; procedures: OpportunityGroup[] };
  /** Agent Insights strip on the agent overview page. */
  overview: { ar: string; escalations: string; conversations: string };
  procedureInsights: ProcedureInsight[];
  automation: { potential: number; ready: string; unlockable: string };
  /** Ordered procedure ids — the inventory the Procedures page lists. */
  procedures: string[];
}

const DEFAULT_CONTENT: AgentContent = {
  topics: {
    total: '462',
    overview: {
      categorized: '7,067',
      uncategorized: '1,204',
      fcr: '74.9%',
      frt: '25.7 hrs',
      fullres: '32 hrs',
      sentiment: '41.4%',
      reply: '11.4 hrs',
      replies: '1.17',
    },
    rows: [
      { name: 'New Fraudulent Charge Claims', path: 'Disputes - Unauthorized Activity', tickets: '366', share: '5.18%', ticketsChange: '-42.7%', ticketsBaseline: '639', ticketsFavourable: true, frt: '68', frtChange: '-67.4%', frtBaseline: '208.6', frtFavourable: true },
      { name: 'Incoming Call Details Inquiry Or Confirmation', path: 'Communications - Inbound Calls', tickets: '357', share: '5.05%', ticketsChange: '-47.8%', ticketsBaseline: '684', ticketsFavourable: true, frt: '9', frtChange: '-33.1%', frtBaseline: '13.5', frtFavourable: true },
      { name: 'Suspended User Uploaded Verification Documents', path: 'Identity Verification - Document Review', tickets: '350', share: '4.95%', ticketsChange: '-59.1%', ticketsBaseline: '856', ticketsFavourable: true, frt: '17', frtChange: '-32.5%', frtBaseline: '25.2', frtFavourable: true },
      { name: 'Provide Documentation To Unlock Checking Account', path: 'Identity Verification - Account Unlock', tickets: '281', share: '3.98%', ticketsChange: '-44.8%', ticketsBaseline: '509', ticketsFavourable: true, frt: '3', frtChange: '+41.2%', frtBaseline: '2.1', frtFavourable: false },
      { name: 'Assistance Needed For Account Verification', path: 'Identity Verification - General', tickets: '239', share: '3.38%', ticketsChange: '-51.6%', ticketsBaseline: '494', ticketsFavourable: true, frt: '27', frtChange: '-27.7%', frtBaseline: '37.4', frtFavourable: true },
      { name: 'Amazon Connect Call Details Or Attributes', path: 'Communications - Call Metadata', tickets: '201', share: '2.84%', ticketsChange: '-42.7%', ticketsBaseline: '351', ticketsFavourable: true, frt: '13', frtChange: '-37.9%', frtBaseline: '20.9', frtFavourable: true },
      { name: 'General Unlock Request', path: 'Account Access - Lockout Recovery', tickets: '183', share: '2.59%', ticketsChange: '-50.7%', ticketsBaseline: '371', ticketsFavourable: true, frt: '17', frtChange: '-55.5%', frtBaseline: '38.2', frtFavourable: true },
      { name: 'Freeze Lost Or Stolen Card', path: 'Account Management - Card Management', tickets: '147', share: '2.08%', ticketsChange: '+1030.8%', ticketsBaseline: '13', ticketsFavourable: false, frt: '15', frtChange: '+1049.9%', frtBaseline: '1.3', frtFavourable: false },
      { name: 'Cannot Log In', path: 'Account Access - Login Issues', tickets: '146', share: '2.07%', ticketsChange: '-46.9%', ticketsBaseline: '275', ticketsFavourable: true, frt: '21', frtChange: '-39%', frtBaseline: '34.4', frtFavourable: true },
      { name: 'Callback Or Return Call Request', path: 'Communications - Callbacks', tickets: '137', share: '1.94%', ticketsChange: '-44.7%', ticketsBaseline: '248', ticketsFavourable: true, frt: '1', frtChange: '-22.7%', frtBaseline: '1.3', frtFavourable: true },
    ],
  },
  opportunities: {
    knowledge: [
      {
        topic: 'Password reset',
        items: [
          { name: 'Temporary password requests', conversations: '6,264', impact: 'high', potential: '12%' },
          { name: 'Forgot password follow-up', conversations: '4,526', impact: 'med', potential: '8%' },
          { name: 'SSO password sync', conversations: '1,773', impact: 'low', potential: '4%' },
        ],
      },
      {
        topic: 'Uber One',
        items: [
          { name: 'Cancel auto-renewal', conversations: '1,820', impact: 'med', potential: '12%' },
          { name: 'Pause subscription', conversations: '861', impact: 'low', potential: '6%' },
        ],
      },
      {
        topic: 'Airport pickups',
        items: [
          { name: 'Terminal pickup zones', conversations: '5,210', impact: 'med', potential: '5%' },
          { name: 'Meeting your driver at arrivals', conversations: '3,140', impact: 'low', potential: '3%' },
          { name: 'Airport surcharges explained', conversations: '2,840', impact: 'low', potential: '3%' },
          { name: 'Scheduled airport rides', conversations: '1,373', impact: 'low', potential: '1%' },
        ],
      },
    ],
    procedures: [
      {
        topic: 'Fare disputes',
        items: [
          { name: 'Trip charged twice', conversations: '3,980', impact: 'high', potential: '15%' },
          { name: 'Route longer than quoted', conversations: '2,614', impact: 'med', potential: '10%' },
          { name: 'Toll added after the trip', conversations: '1,818', impact: 'low', potential: '6%' },
        ],
      },
      {
        topic: 'Cancellation fees',
        items: [
          { name: 'Driver never arrived', conversations: '2,760', impact: 'med', potential: '12%' },
          { name: 'Cancelled within 2 minutes', conversations: '2,145', impact: 'low', potential: '10%' },
        ],
      },
      {
        topic: 'Lost items',
        items: [
          { name: 'Item left in the vehicle', conversations: '1,940', impact: 'med', potential: '9%' },
          { name: 'Contact the driver about a return', conversations: '1,180', impact: 'low', potential: '5%' },
        ],
      },
    ],
  },
  overview: { ar: '63.5%', escalations: '18.2', conversations: '1,278' },
  procedureInsights: [
    { value: '72', valueUnit: 'k', donut: null, trend: '25%' },
    { value: '66%', donut: 66, trend: '52,836' },
    { value: '5.6', donut: 70, trend: '10% from last month' },
    { value: '5%', donut: 5, trend: '3,761' },
  ],
  automation: { potential: 52, ready: '2,365', unlockable: '2,453' },
  procedures: [
    'about-uber',
    'ubers-philosophy',
    'refunds',
    'knowledge-reply',
    'subscription-cancellation',
    'more-information-needed',
    'dog-food-selector',
    'allergies',
    'collect-feedback',
  ],
};

// Eats runs at roughly twice Uber's volume on Fin, and the conversation happens
// while an order is in transit — so its topics are delivery-shaped and its
// times are in minutes and hours rather than days.
const EATS_CONTENT: AgentContent = {
  topics: {
    total: '318',
    overview: {
      categorized: '12,480',
      uncategorized: '1,918',
      fcr: '82.6%',
      frt: '3.4 hrs',
      fullres: '5.1 hrs',
      sentiment: '47.9%',
      reply: '1.2 hrs',
      replies: '1.42',
    },
    rows: [
      { name: 'Order Late Or Not Yet Delivered', path: 'Delivery - Order Tracking', tickets: '1,412', share: '11.3%', ticketsChange: '+18.4%', ticketsBaseline: '1,193', ticketsFavourable: false, frt: '0.4', frtChange: '-52.1%', frtBaseline: '0.9', frtFavourable: true },
      { name: 'Missing Items From Delivered Order', path: 'Order Accuracy - Missing Items', tickets: '1,086', share: '8.7%', ticketsChange: '+9.2%', ticketsBaseline: '994', ticketsFavourable: false, frt: '0.6', frtChange: '-38.6%', frtBaseline: '1.0', frtFavourable: true },
      { name: 'Refund Request For Cold Or Spilled Food', path: 'Order Accuracy - Food Quality', tickets: '874', share: '7.0%', ticketsChange: '+22.7%', ticketsBaseline: '712', ticketsFavourable: false, frt: '1.1', frtChange: '-29.4%', frtBaseline: '1.6', frtFavourable: true },
      { name: 'Cancel Order After Restaurant Accepted', path: 'Cancellations - Post Acceptance', tickets: '769', share: '6.2%', ticketsChange: '-14.3%', ticketsBaseline: '897', ticketsFavourable: true, frt: '0.5', frtChange: '-41.2%', frtBaseline: '0.9', frtFavourable: true },
      { name: 'Courier Cannot Find The Address', path: 'Delivery - Courier Contact', tickets: '648', share: '5.2%', ticketsChange: '+31.8%', ticketsBaseline: '492', ticketsFavourable: false, frt: '0.3', frtChange: '-25.0%', frtBaseline: '0.4', frtFavourable: true },
      { name: 'Wrong Restaurant Charged To Card', path: 'Payments - Billing Errors', tickets: '511', share: '4.1%', ticketsChange: '+6.5%', ticketsBaseline: '480', ticketsFavourable: false, frt: '2.4', frtChange: '-18.9%', frtBaseline: '3.0', frtFavourable: true },
      { name: 'Promo Code Not Applied At Checkout', path: 'Payments - Promotions', tickets: '463', share: '3.7%', ticketsChange: '-21.4%', ticketsBaseline: '589', ticketsFavourable: true, frt: '1.8', frtChange: '-33.3%', frtBaseline: '2.7', frtFavourable: true },
      { name: 'Uber One Delivery Fee Still Charged', path: 'Memberships - Uber One', tickets: '398', share: '3.2%', ticketsChange: '+44.6%', ticketsBaseline: '275', ticketsFavourable: false, frt: '2.1', frtChange: '+16.7%', frtBaseline: '1.8', frtFavourable: false },
      { name: 'Restaurant Closed On Arrival', path: 'Merchants - Store Availability', tickets: '344', share: '2.8%', ticketsChange: '-9.7%', ticketsBaseline: '381', ticketsFavourable: true, frt: '0.7', frtChange: '-30.0%', frtBaseline: '1.0', frtFavourable: true },
      { name: 'Allergy Or Dietary Request Ignored', path: 'Order Accuracy - Special Requests', tickets: '287', share: '2.3%', ticketsChange: '+12.1%', ticketsBaseline: '256', ticketsFavourable: false, frt: '1.4', frtChange: '-22.2%', frtBaseline: '1.8', frtFavourable: true },
    ],
  },
  opportunities: {
    knowledge: [
      {
        topic: 'Delivery timing',
        items: [
          { name: 'Why an order is taking longer', conversations: '9,140', impact: 'high', potential: '14%' },
          { name: 'Tracking a courier in real time', conversations: '6,220', impact: 'med', potential: '9%' },
          { name: 'Scheduled orders and delivery windows', conversations: '2,480', impact: 'low', potential: '4%' },
        ],
      },
      {
        topic: 'Uber One',
        items: [
          { name: 'When the delivery fee still applies', conversations: '3,310', impact: 'med', potential: '11%' },
          { name: 'Cancelling Uber One from the Eats app', conversations: '1,470', impact: 'low', potential: '5%' },
        ],
      },
      {
        topic: 'Promotions',
        items: [
          { name: 'Promo codes that exclude some restaurants', conversations: '4,860', impact: 'med', potential: '7%' },
          { name: 'Minimum basket size for an offer', conversations: '2,930', impact: 'low', potential: '4%' },
          { name: 'Why a credit did not apply', conversations: '1,640', impact: 'low', potential: '3%' },
        ],
      },
    ],
    procedures: [
      {
        topic: 'Order accuracy',
        items: [
          { name: 'Missing item from a delivered order', conversations: '8,720', impact: 'high', potential: '18%' },
          { name: 'Wrong order handed to the courier', conversations: '3,410', impact: 'med', potential: '11%' },
          { name: 'Allergy request not followed', conversations: '1,980', impact: 'med', potential: '8%' },
        ],
      },
      {
        topic: 'Food quality',
        items: [
          { name: 'Order arrived cold', conversations: '4,260', impact: 'med', potential: '12%' },
          { name: 'Spilled or damaged in transit', conversations: '2,890', impact: 'low', potential: '9%' },
        ],
      },
      {
        topic: 'Cancellations',
        items: [
          { name: 'Cancel after the restaurant accepted', conversations: '5,140', impact: 'high', potential: '13%' },
          { name: 'Restaurant closed after the order was placed', conversations: '2,210', impact: 'low', potential: '7%' },
        ],
      },
    ],
  },
  overview: { ar: '74.1%', escalations: '11.6', conversations: '2,940' },
  procedureInsights: [
    { value: '126', valueUnit: 'k', donut: null, trend: '31%' },
    { value: '74%', donut: 74, trend: '93,240' },
    { value: '6.1', donut: 76, trend: '14% from last month' },
    { value: '3%', donut: 3, trend: '3,780' },
  ],
  automation: { potential: 68, ready: '4,910', unlockable: '3,240' },
  procedures: [
    'eats-about',
    'eats-order-status',
    'eats-missing-items',
    'eats-refunds',
    'eats-cancel',
    'eats-courier',
    'eats-restaurant-closed',
    'eats-uber-one',
  ],
};

export const AGENT_CONTENT: Record<string, AgentContent> = {
  default: DEFAULT_CONTENT,
  'uber-eats': EATS_CONTENT,
};

/** Equivalent to v1's agentContent(agentId): falls back to `default`. */
export function agentContent(agentId: string | undefined): AgentContent {
  return (agentId && AGENT_CONTENT[agentId]) || AGENT_CONTENT.default;
}
