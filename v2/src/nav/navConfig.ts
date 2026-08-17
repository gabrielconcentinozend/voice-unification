/**
 * Navigation config — ported from v1/index.html's `NAV` object (line ~14922)
 * and `buildPageNavMap()`. This is the single source of truth for:
 *   - the left icon rail (`NAV_SECTIONS`)
 *   - the Subnav content per section (`section.groups`)
 *   - the react-router route table (`ALL_ROUTES`, consumed by App.tsx)
 *
 * Each page keeps its original v1 page id (`pageId`) purely for traceability
 * back to the source file while porting — it has no runtime meaning in v2.
 */

import type { AgentChannel } from '../state/agentTypes';

export interface NavPage {
  /** Original v1 `page-{id}` — kept for cross-reference while porting. */
  pageId: string;
  label: string;
  path: string;
}

export interface NavGroup {
  /** null → ungrouped (rendered without a Subnav.ItemGroup legend). */
  label: string | null;
  pages: NavPage[];
}

export type NavSectionKey = 'home' | 'analyse' | 'agentbuilder' | 'validate' | 'launch';

export interface NavSection {
  key: NavSectionKey;
  /** Display label (differs from the key, matching v1). */
  label: string;
  /** Path this rail item routes to directly (sections with no groups, i.e. home). */
  rootPath?: string;
  groups: NavGroup[];
}

// analyse → "Optimize", agentbuilder → "Build", validate → "Validate",
// launch → "Launch" — labels differ from keys exactly as in v1's NAV.
export const NAV_SECTIONS: NavSection[] = [
  {
    key: 'home',
    label: 'Dashboard',
    rootPath: '/',
    groups: [],
  },
  {
    key: 'analyse',
    label: 'Optimize',
    groups: [
      {
        label: null,
        pages: [{ pageId: 'agentbuilder-overview', label: 'Agent overview', path: '/optimize/agent-overview' }],
      },
      {
        label: 'Discover',
        pages: [{ pageId: 'monitor-automation', label: 'Automation opportunities', path: '/optimize/automation' }],
      },
      {
        label: 'Analyze',
        pages: [
          { pageId: 'monitor-overview', label: 'Agent performance', path: '/optimize/performance' },
          { pageId: 'monitor-topics', label: 'Topics', path: '/optimize/topics' },
        ],
      },
      {
        label: 'Monitor',
        pages: [{ pageId: 'monitor-logs', label: 'Conversation logs', path: '/optimize/logs' }],
      },
    ],
  },
  {
    key: 'agentbuilder',
    label: 'Build',
    groups: [
      {
        label: 'Train',
        pages: [
          { pageId: 'agentbuilder-procedures', label: 'Procedures', path: '/build/procedures' },
          { pageId: 'agentbuilder-knowledge', label: 'Knowledge sources', path: '/build/knowledge' },
          { pageId: 'agentbuilder-instructions', label: 'Guidance', path: '/build/guidance' },
        ],
      },
      {
        label: 'Tools',
        pages: [{ pageId: 'skills-actions', label: 'Actions', path: '/build/actions' }],
      },
      {
        label: 'Personalise',
        pages: [
          { pageId: 'agentbuilder-identity', label: 'Agent persona', path: '/build/persona' },
          { pageId: 'agentbuilder-languages', label: 'Languages', path: '/build/languages' },
        ],
      },
      {
        label: 'Filtering',
        pages: [
          { pageId: 'skills-segments', label: 'Segments', path: '/build/segments' },
          { pageId: 'skills-entities', label: 'Entities', path: '/build/entities' },
          { pageId: 'skills-search', label: 'Search rules', path: '/build/search' },
        ],
      },
    ],
  },
  {
    key: 'validate',
    label: 'Validate',
    groups: [
      {
        label: 'Test',
        pages: [
          { pageId: 'testdeploy-test', label: 'Manual testing', path: '/validate/test' },
          { pageId: 'testdeploy-ab', label: 'A/B testing', path: '/validate/ab' },
          { pageId: 'testdeploy-simulation', label: 'Simulation tests', path: '/validate/simulation' },
        ],
      },
    ],
  },
  {
    key: 'launch',
    label: 'Launch',
    // v1 rebuilds this section's groups per-agent from the agent's channel list
    // (refreshDeployNav()). The static "Integrations" group below is what's true
    // before an agent's channels are known; AppShell swaps in
    // launchGroupsForProfile(profile) at render time once a profile is selected.
    groups: [
      {
        label: 'Integrations',
        pages: [{ pageId: 'deploy-integrations', label: 'Platform connections', path: '/launch/integrations' }],
      },
    ],
  },
];

/**
 * Equivalent of v1's `refreshDeployNav()` (index.html ~15805-15823): rebuilds
 * the Launch subnav's groups from the selected agent's channels, with "Deploy"
 * (one item per channel) ordered before the static "Integrations" group.
 */
export function launchGroupsForProfile(channels: AgentChannel[]): NavGroup[] {
  return [
    {
      label: 'Deploy',
      pages: channels.map((channel) => ({
        pageId: `channel-${channel.id}`,
        label: channel.label,
        path: `/launch/channels/${channel.id}/settings`,
      })),
    },
    {
      label: 'Integrations',
      pages: [{ pageId: 'deploy-integrations', label: 'Platform connections', path: '/launch/integrations' }],
    },
  ];
}

/** Non-nav routes: reached via direct links/detail views, not the Subnav. */
export interface ExtraRoute {
  pageId: string;
  path: string;
}

export const EXTRA_ROUTES: ExtraRoute[] = [
  { pageId: 'procedure-detail', path: '/build/procedures/:procedureId' },
  { pageId: 'monitor-journey', path: '/optimize/journey' },
  { pageId: 'monitor-reasons', path: '/optimize/reasons' },
  { pageId: 'monitor-resolutions', path: '/optimize/resolutions' },
  { pageId: 'skills-api', path: '/build/api' },
  { pageId: 'agentbuilder-tone', path: '/build/tone' },
  { pageId: 'agentbuilder-hours', path: '/build/hours' },
  { pageId: 'deploy-channels', path: '/launch/channels' },
  { pageId: 'deploy-settings', path: '/launch/channels/:channelId/settings' },
  { pageId: 'deploy-changelog', path: '/launch/changelog' },
];

/**
 * Admin Center pages. In v1 the nav's cog is a signpost only — these pages sit
 * outside every NAV section and are unreachable from the Subnav (kept
 * unreachable here too; only linked directly, e.g. from the Header cog icon).
 */
export const SETTINGS_ROUTES: ExtraRoute[] = [
  { pageId: 'settings-general', path: '/settings/general' },
  { pageId: 'settings-account', path: '/settings/account' },
  { pageId: 'settings-users', path: '/settings/users' },
  { pageId: 'settings-advanced', path: '/settings/advanced' },
  { pageId: 'settings-groups', path: '/settings/groups' },
  { pageId: 'settings-routing', path: '/settings/routing' },
  { pageId: 'settings-errorlogs', path: '/settings/error-logs' },
];

/** Flattened page → section key map, equivalent to v1's PAGE_NAV. */
export function buildPageSectionMap(): Record<string, NavSectionKey> {
  const map: Record<string, NavSectionKey> = { home: 'home' };
  NAV_SECTIONS.forEach((section) => {
    section.groups.forEach((group) => {
      group.pages.forEach((p) => {
        map[p.pageId] = section.key;
      });
    });
  });
  return map;
}

export const PAGE_SECTION_MAP = buildPageSectionMap();

/** Look up which NavSection a given pathname belongs to, for Nav.Item isCurrent. */
export function sectionKeyForPath(pathname: string): NavSectionKey | null {
  if (pathname === '/') return 'home';
  for (const section of NAV_SECTIONS) {
    for (const group of section.groups) {
      for (const page of group.pages) {
        if (pathname === page.path || pathname.startsWith(page.path + '/')) return section.key;
      }
    }
  }
  // Non-nav routes still belong to a section visually (e.g. procedure-detail → Build).
  if (pathname.startsWith('/build/')) return 'agentbuilder';
  if (pathname.startsWith('/optimize/')) return 'analyse';
  if (pathname.startsWith('/validate/')) return 'validate';
  if (pathname.startsWith('/launch/')) return 'launch';
  return null;
}
