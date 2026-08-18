/**
 * App shell — Product/Header/Nav/Subnav/Main, replacing v1's hand-CSS'd
 * #app/.header/.nav/.subnav shell (index.html ~180–900) with real
 * @zendesk-ui/navigation components per the prototype plugin's non-negotiable
 * rule (never rebuild nav chrome as custom divs). Nav/Subnav structure comes
 * from navConfig.ts (ported from v1's `NAV`); route changes drive the active
 * rail item + which Subnav group is shown, replacing v1's `selectNav`/
 * `openSubnav`/`showPage`.
 */
import { Fragment, type ReactElement, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Header, Main, Nav, Product, ProfileMenu, Sheet, Subnav } from '@zendesk-ui/navigation';
import { getFormattedProducts } from '@zendesk-ui/product-tray';
import { CopilotHeaderButton } from '@zendesk-ui/ai-assistant-chat';
import { Button } from '@zendesk-ui/react-components';
import './AppShell.css';

import { useCopilot } from '../state/CopilotContext';
import { useAgent } from '../state/AgentContext';
import { CopilotPanel } from '../components/CopilotPanel';

import BuildIcon from '@zendesk-ui/assets/icons/20px/product-ai-agents.svg?react';
import TestTubeIcon from '@zendesk-ui/assets/icons/20px/test-tube-fill.svg?react';
import RocketIcon from '@zendesk-ui/assets/icons/20px/rocket-fill.svg?react';
import GearIcon from '@zendesk-ui/assets/icons/20px/gear-fill.svg?react';
import SidebarIcon from '@zendesk-ui/assets/icons/20px/sidebar-fill.svg?react';
import PlusIcon from '@zendesk-ui/assets/icons/20px/plus.svg?react';
// Flora's icon set has no target/bullseye icon; ported from v1's assets/Optimize.svg
// so Optimize keeps the same glyph as the legacy prototype. Dashboard is v1's
// own four-pane glyph (assets/Dashboard.svg) rather than Flora's house.
import OptimizeIcon from '../assets/target-fill.svg?react';
import DashboardIcon from '../assets/dashboard-fill.svg?react';

import { NAV_SECTIONS, launchGroupsForProfile, sectionKeyForPath, type NavSectionKey } from './navConfig';
import { AgentPicker } from '../components/AgentPicker';

// Same headshot v1 uses for the header user avatar (index.html:9573).
const USER_AVATAR_URL = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=48&h=48&fit=crop&crop=face';

const products = getFormattedProducts({
  products: [
    { key: 'lotus' },
    { key: 'guide' },
    { key: 'gather' },
    { key: 'chat' },
    { key: 'talk' },
    { key: 'explore' },
    { key: 'sell' },
    { key: 'workforce_management' },
    { key: 'quality_assurance' },
    { key: 'ai_agents' },
    { key: 'central_admin' },
  ],
  locale: 'en-US',
  selectedKey: 'ai_agents',
});

const SECTION_ICON: Record<NavSectionKey, ReactElement> = {
  home: <DashboardIcon />,
  analyse: <OptimizeIcon />,
  agentbuilder: <BuildIcon />,
  validate: <TestTubeIcon />,
  launch: <RocketIcon />,
};

export function AppShell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const activeSectionKey = sectionKeyForPath(location.pathname);
  const activeSection = NAV_SECTIONS.find((s) => s.key === activeSectionKey);
  const copilot = useCopilot();
  const { profile, selectedAgentId } = useAgent();
  // Launch's subnav is rebuilt from the selected agent's channels, matching
  // v1's refreshDeployNav() — see launchGroupsForProfile. Deploy is ordered
  // first, so it's also where the rail icon's default click target resolves to.
  const groupsForSection = (section: (typeof NAV_SECTIONS)[number]) =>
    section.key === 'launch' ? launchGroupsForProfile(profile.channels) : section.groups;
  const subnavGroups = activeSection ? groupsForSection(activeSection) : [];
  // Full-bleed detail views close the Subnav, matching v1 (procedure-detail
  // calls closeSubnav() rather than reusing the section's subnav).
  const isFullBleed = /^\/build\/procedures\/[^/]+$/.test(location.pathname);
  const showSubnav = Boolean(activeSection) && subnavGroups.length > 0 && !isFullBleed;

  return (
    <Product isFlora locale="en-US" products={products}>
      <Header
        // Header exposes no prop for the brandmark, but it spreads the rest of
        // its props onto the header element — so the Zendesk logo is wired up
        // by delegation. Deployed, this app is a one-level-deep artifact under
        // the real landing page (see prepare-pages.sh: / holds landing/, /prototype/
        // holds this build) — clicking the logo should exit the SPA back to
        // that page, a full navigation up one path segment, not an in-app route.
        // Locally there's no such landing page (this app is all that's served),
        // so dev/preview instead treat it as "go to my own Home".
        onClick={(event) => {
          if (!(event.target as HTMLElement).closest('[data-garden-id="navigation.brandmark"]')) return;
          if (import.meta.env.PROD) {
            window.location.href = new URL('../', window.location.href).href;
          } else {
            navigate('/');
          }
        }}
        startChildren={
          // Agent picker: ported from v1's header agent switcher, which lives in
          // the top bar (beside the product selector, divided by a `|`) on every
          // page except the Dashboard (which has its own brand filter over the
          // full agent table instead). See AgentPicker.tsx.
          //
          // Header renders a flex spacer BEFORE its regular `children` (pushing
          // them into one right-aligned cluster with Build AI agent/Copilot/
          // Profile) — `startChildren` is the library's dedicated slot for
          // content that belongs on the left, next to the product breadcrumb.
          location.pathname !== '/' ? (
            <>
              <Header.Separator />
              <AgentPicker />
            </>
          ) : undefined
        }
      >
        {/* Matches the Figma header reference (node 101:28551): primary CTA,
            then the Copilot trigger, then the profile avatar. */}
        <Button size="small" isPrimary isPill={false}>
          <Button.StartIcon>
            <PlusIcon />
          </Button.StartIcon>
          Build AI agent
        </Button>
        {/* Copilot trigger — the real Zendesk-UI component (alpha), matching the
            Figma nav reference (🌸 🧭 Copilot trigger). Owns its own open/closed
            state via copilotAPI rather than v1's own Copilot toggle button. */}
        <CopilotHeaderButton tooltip="Copilot" />
        <ProfileMenu name="Caroline Murphy" meta="caroline@acme.com" avatarUrl={USER_AVATAR_URL}>
          <ProfileMenu.ItemGroup aria-label="Profile actions">
            <ProfileMenu.Item value="profile">Manage profile</ProfileMenu.Item>
            <ProfileMenu.Item value="feedback">Give feedback</ProfileMenu.Item>
          </ProfileMenu.ItemGroup>
          <ProfileMenu.ItemGroup aria-label="Session actions">
            <ProfileMenu.Item value="logout">Sign out</ProfileMenu.Item>
          </ProfileMenu.ItemGroup>
        </ProfileMenu>
      </Header>

      <Nav>
        {NAV_SECTIONS.map((section) => (
          <Fragment key={section.key}>
            <Nav.Item
              icon={SECTION_ICON[section.key]}
              isCurrent={activeSectionKey === section.key}
              onAction={() => navigate(section.rootPath ?? groupsForSection(section)[0]?.pages[0]?.path ?? '/')}
            >
              {section.label}
            </Nav.Item>
            {/* The dashboard is a cross-agent view, so it's ruled off from the
                per-agent sections below it. */}
            {section.key === 'home' && <Nav.Separator />}
          </Fragment>
        ))}
        {/* Settings lives in the side nav (v1's cog signpost; same placement in the
            Figma nav reference), not the header. */}
        <Nav.Item
          key="settings"
          icon={<GearIcon />}
          isCurrent={location.pathname.startsWith('/settings/')}
          onAction={() => navigate('/settings/general')}
        >
          Settings
        </Nav.Item>
        {/* Nav only renders its subnav toggle while a collapsible Subnav is
            mounted, so it would pop out of the rail on pages that have no
            subnav (Settings, procedure detail). This inert stand-in holds its
            place so the rail's bottom doesn't shift between pages. */}
        {!showSubnav && (
          <Nav.Item
            key="subnav-toggle-placeholder"
            className="nav-subnav-toggle-placeholder"
            aria-hidden="true"
            icon={<SidebarIcon />}
          >
            Toggle subnav
          </Nav.Item>
        )}
      </Nav>

      {showSubnav && activeSection && (
        <Subnav header={activeSection.label} isCollapsible>
          {subnavGroups.map((group) =>
            group.label ? (
              <Subnav.ItemGroup key={group.label} legend={group.label}>
                {group.pages.map((page) => (
                  <Subnav.Item
                    key={page.pageId}
                    isCurrent={location.pathname === page.path}
                    onAction={() => navigate(page.path)}
                  >
                    {page.label}
                  </Subnav.Item>
                ))}
              </Subnav.ItemGroup>
            ) : (
              group.pages.map((page) => (
                <Subnav.Item
                  key={page.pageId}
                  isCurrent={location.pathname === page.path}
                  onAction={() => navigate(page.path)}
                >
                  {page.label}
                </Subnav.Item>
              ))
            ),
          )}
        </Subnav>
      )}

      <Main>
        {/* Keyed on the agent so a switch remounts the page and its skeletons
            replay behind the switch overlay, the way v1 cleared skeletonedPages
            and re-ran runPageSkeleton() for the current page. */}
        <div className="page-content" key={selectedAgentId}>
          {children}
        </div>
      </Main>

      {/* Copilot panel — a Navigation `Sheet` toggled by the header's
          CopilotHeaderButton, both synchronized through copilotAPI (see
          CopilotContext). https://github.com/zendesk/ui/blob/main/packages/stable/Navigation/src/elements/Sheet.tsx
          `expansion` is controlled, so Sheet.ExpandButton (rendered inside
          CopilotPanel) needs onExpansionChange wired here to take effect —
          see https://github.com/zendesk/ui/blob/main/packages/stable/Navigation/src/elements/SheetExpandButton.tsx */}
      <Sheet
        expansion={!copilot.isOpen ? 'closed' : copilot.isFull ? 'page' : 'default'}
        onExpansionChange={(expansion) => {
          if (expansion === 'closed') copilot.close();
          else copilot.setFull(expansion === 'page');
        }}
      >
        <CopilotPanel />
      </Sheet>
    </Product>
  );
}
