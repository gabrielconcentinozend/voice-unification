/**
 * Types for the agent/profile data model, ported from v1/index.html
 * (AGENT_PICKER_OPTIONS, AGENT_PLATFORMS, AGENT_PROFILES — lines ~15324–15483).
 */

export interface AgentPickerOption {
  id: string;
  label: string;
  brand: string;
  iconSrc: string;
}

export interface AgentPlatform {
  id: string;
  label: string;
  short: string;
  logo: string;
  multiply?: boolean;
  channels: Record<string, string>;
}

export type ChannelSurfaceKind = 'web' | 'ios' | 'android' | 'email' | 'phone';

export interface ChannelSurface {
  name: string;
  kind: ChannelSurfaceKind;
  active?: boolean;
}

export interface AgentChannel {
  id: string;
  platform: string;
  type: 'messaging' | 'email' | 'voice';
  label: string;
  status?: 'live';
  surfaces?: ChannelSurface[];
}

export interface ChannelMetrics {
  label: string;
  volume: string;
  excluded: string;
  categorized: string;
  fcr: string;
  frt: string;
  fullres: string;
  sentiment: string;
  reply: string;
}

export interface ChannelChartData {
  deflRate: number;
  deflPrev: number;
  deflCount: string;
  nonDeflCount: string;
  nonDeflShare: string;
  saved: string;
  savedPrev: string;
  csat: number;
  csatDelta: number;
  csatNow: number[];
  csatPrev: number[];
  relevance: number;
  relCount: string;
  relOff: string;
  relDelta: number;
  fbTotal: string;
  fbUp: string;
  fbDown: string;
  fbUpShare: number;
}

export type OverviewChannelKey = 'all' | 'messaging' | 'email' | 'voice';

export interface AgentPerformance {
  metrics: Record<OverviewChannelKey, ChannelMetrics>;
  charts: Record<OverviewChannelKey, ChannelChartData>;
}

export interface KnowledgeCard {
  name: string;
  meta: string;
  tag?: string;
  logo?: string;
  letter?: string;
  multiply?: boolean;
  action: string;
}

export interface KnowledgeSection {
  title: string;
  cards: KnowledgeCard[];
}

export interface AgentKnowledge {
  /** Three insight-donut percentages shown on the Knowledge sources page. */
  insights: [number, number, number];
  sections: KnowledgeSection[];
  /** [title, source, isCited] */
  articles: Array<[string, string, boolean]>;
}

export interface AgentProfile {
  platform: string;
  label: string;
  channels: AgentChannel[];
  performance: AgentPerformance;
  knowledge: AgentKnowledge;
}
