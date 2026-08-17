/**
 * Static per-page sticky-header data, ported from v1's `PAGE_HEADER_CONFIG`
 * (index.html ~16404–16463). v1's `cta.onclick`/`tabs.onselect` were global
 * function-name strings invoked imperatively by `updateStickyHeader()`; that
 * doesn't translate to React, so only the *display* data lives here — each
 * page passes real handlers as props to <StickyHeader> when it renders one.
 *
 * `showBrand` is ported for traceability but intentionally unused: v1's
 * `updateStickyHeader()` unconditionally hides `#stickyHeaderBrand` regardless
 * of this flag (line ~16480), so the brand chip never actually renders in v1
 * either.
 */

export interface PageHeaderTab {
  label: string;
  value: string;
}

export interface PageHeaderCta {
  label: string;
  primary?: boolean;
  /** v1's Actions page CTA carries a trailing "opens a different tool" icon (index.html ~16439). */
  externalIcon?: boolean;
}

export interface PageHeaderConfig {
  title: string;
  showBrand?: boolean;
  subtitle?: string;
  quickPrompts?: boolean;
  tabs?: { label: string; items: PageHeaderTab[] };
  cta?: PageHeaderCta;
  secondaryCta?: PageHeaderCta;
  testContext?: boolean;
}

export const PAGE_HEADER_CONFIG: Record<string, PageHeaderConfig> = {
  home: {
    title: 'Good morning, Caroline',
    showBrand: true,
    subtitle: 'View and manage all of your Agentic teams or ask copilot for insights',
    quickPrompts: true,
  },
  // Performance scopes its whole view to one channel, so the switch belongs beside
  // the title rather than sitting above the filters it isn't one of.
  'monitor-overview': {
    title: 'Agent performance',
    showBrand: true,
    tabs: {
      label: 'Channel',
      items: [
        { label: 'All', value: 'all' },
        { label: 'Messaging', value: 'messaging' },
        { label: 'Email', value: 'email' },
        { label: 'Voice', value: 'voice' },
      ],
    },
  },
  'monitor-topics': { title: 'Topics', showBrand: true },
  'monitor-automation': { title: 'Automation opportunities', showBrand: true },
  'monitor-logs': {
    title: 'Conversation logs',
    showBrand: true,
    tabs: {
      label: 'Channel',
      items: [
        { label: 'All', value: 'all' },
        { label: 'Messaging', value: 'messaging' },
        { label: 'Email', value: 'email' },
        { label: 'Voice', value: 'voice' },
      ],
    },
  },
  'monitor-journey': { title: 'Conversation journey', showBrand: true },
  'monitor-reasons': { title: 'Topics', showBrand: true },
  'monitor-resolutions': { title: 'Custom Resolutions', showBrand: true },
  'agentbuilder-overview': { title: 'Uber agent overview', showBrand: false },
  'agentbuilder-knowledge': { title: 'Knowledge sources', showBrand: true, cta: { label: '+ Add source', primary: true } },
  'agentbuilder-procedures': {
    title: 'Procedures',
    showBrand: true,
    secondaryCta: { label: 'View templates' },
    cta: { label: '+ Add procedure', primary: true },
  },
  'agentbuilder-identity': { title: 'Agent persona', showBrand: true, cta: { label: 'Edit' } },
  'agentbuilder-tone': { title: 'Tone of Voice', showBrand: true },
  'agentbuilder-languages': { title: 'Languages', showBrand: true },
  'agentbuilder-hours': { title: 'Operating Hours', showBrand: true },
  // Guidance reads as one list scoped to a channel, the way Performance and the logs do,
  // so the switch sits beside the title rather than over the table.
  'agentbuilder-instructions': {
    title: 'Guidance',
    showBrand: true,
    tabs: {
      label: 'Channel',
      items: [
        { label: 'All', value: 'all' },
        { label: 'Messaging', value: 'messaging' },
        { label: 'Email', value: 'email' },
        { label: 'Voice', value: 'voice' },
      ],
    },
  },
  'skills-actions': { title: 'Actions', showBrand: true, cta: { label: 'Go to action builder', primary: true, externalIcon: true } },
  'skills-api': { title: 'API Integrations', showBrand: true, cta: { label: '+ Add integration', primary: true } },
  'skills-search': { title: 'Search rules', showBrand: true },
  'skills-segments': { title: 'Segments', showBrand: true, cta: { label: '+ New segment', primary: true } },
  'skills-entities': { title: 'Entities', showBrand: true },
  'deploy-channels': { title: 'Channels', showBrand: true },
  'deploy-settings': { title: 'Channel behavior', showBrand: true, cta: { label: 'Preview', primary: true } },
  'deploy-changelog': { title: 'Change Log', showBrand: true },
  // Channel headers are written by refreshDeployNav() from the agent's channels in v1;
  // in v2 the equivalent live in pages/launch/ChannelSettingsPage.tsx driven by AgentContext.
  'deploy-integrations': { title: 'Platform connections', showBrand: true },
  // Channel, language and segment ride in the header rather than above the conversation —
  // they describe the run, not the transcript.
  'testdeploy-test': { title: 'Manual testing', showBrand: true, testContext: true },
  'testdeploy-ab': { title: 'A/B testing', showBrand: true },
  'testdeploy-simulation': { title: 'Simulation tests', showBrand: true },
  'settings-general': { title: 'General settings', showBrand: false },
  'settings-account': { title: 'Account', showBrand: false },
  'settings-users': { title: 'Manage Users', showBrand: false, cta: { label: '+ Invite user', primary: true } },
  'settings-advanced': { title: 'Advanced', showBrand: false },
  'settings-groups': { title: 'Group Management', showBrand: false, cta: { label: '+ Create group', primary: true } },
  'settings-routing': { title: 'Custom Routing Rules', showBrand: false, cta: { label: '+ Add rule', primary: true } },
  'settings-errorlogs': { title: 'Error Logs', showBrand: false },
  'procedure-detail': { title: 'Procedure details', showBrand: true },
};

/** Fallback title generator, matching v1's inline fallback in updateStickyHeader(). */
export function titleForPageId(pageId: string): string {
  return pageId.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function headerConfigForPageId(pageId: string): PageHeaderConfig {
  return PAGE_HEADER_CONFIG[pageId] || { title: titleForPageId(pageId), showBrand: false };
}
