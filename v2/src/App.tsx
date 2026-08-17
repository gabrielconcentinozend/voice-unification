import type { ComponentType } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppShell } from './nav/AppShell';
import { AgentProvider } from './state/AgentContext';
import { ToastProvider } from './state/ToastContext';
import { CopilotProvider } from './state/CopilotContext';
import { NAV_SECTIONS, EXTRA_ROUTES, SETTINGS_ROUTES } from './nav/navConfig';
import { PageStub } from './components/PageStub';

import { HomePage } from './pages/home/HomePage';
import { AgentPersonaPage } from './pages/build/AgentPersonaPage';
import { PlatformConnectionsPage } from './pages/launch/PlatformConnectionsPage';
import { ProcedureDetailPage } from './pages/build/ProcedureDetailPage';
import { MonitorOverviewPage } from './pages/optimize/MonitorOverviewPage';
import { MonitorLogsPage } from './pages/optimize/MonitorLogsPage';
import { AgentOverviewPage } from './pages/optimize/AgentOverviewPage';
import { AutomationOpportunitiesPage } from './pages/optimize/AutomationOpportunitiesPage';
import { TopicsPage } from './pages/optimize/TopicsPage';
import { ConversationJourneyPage } from './pages/optimize/ConversationJourneyPage';
import { ReasonsPage } from './pages/optimize/ReasonsPage';
import { CustomResolutionsPage } from './pages/optimize/CustomResolutionsPage';
import { ProceduresPage } from './pages/build/ProceduresPage';
import { KnowledgeSourcesPage } from './pages/build/KnowledgeSourcesPage';
import { SegmentsPage } from './pages/build/SegmentsPage';
import { GuidancePage } from './pages/build/GuidancePage';
import { LanguagesPage } from './pages/build/LanguagesPage';
import { ToneOfVoicePage } from './pages/build/ToneOfVoicePage';
import { OperatingHoursPage } from './pages/build/OperatingHoursPage';
import { ActionsPage } from './pages/build/ActionsPage';
import { ApiIntegrationsPage } from './pages/build/ApiIntegrationsPage';
import { SearchRulesPage } from './pages/build/SearchRulesPage';
import { EntitiesPage } from './pages/build/EntitiesPage';
import { ManualTestingPage } from './pages/validate/ManualTestingPage';
import { AbTestingPage } from './pages/validate/AbTestingPage';
import { SimulationTestsPage } from './pages/validate/SimulationTestsPage';
import { ChannelsPage } from './pages/launch/ChannelsPage';
import { ChannelBehaviorPage } from './pages/launch/ChannelBehaviorPage';
import { ChangeLogPage } from './pages/launch/ChangeLogPage';
import { GeneralSettingsPage } from './pages/settings/GeneralSettingsPage';
import { AccountPage } from './pages/settings/AccountPage';
import { AdvancedSettingsPage } from './pages/settings/AdvancedSettingsPage';
import { UsersPage } from './pages/settings/UsersPage';
import { GroupsPage } from './pages/settings/GroupsPage';
import { RoutingRulesPage } from './pages/settings/RoutingRulesPage';
import { ErrorLogsPage } from './pages/settings/ErrorLogsPage';

/**
 * pageId → ported component. Every v1 page (36, minus the -old-unused one)
 * gets a route below, built from navConfig's NAV_SECTIONS + EXTRA_ROUTES +
 * SETTINGS_ROUTES. Pages not yet in this map render <PageStub> so every
 * route is always reachable — porting a page means adding an entry here,
 * not adding a route.
 */
const PAGE_COMPONENTS: Record<string, ComponentType> = {
  'agentbuilder-identity': AgentPersonaPage,
  'deploy-integrations': PlatformConnectionsPage,
  'procedure-detail': ProcedureDetailPage,
  'monitor-overview': MonitorOverviewPage,
  'monitor-logs': MonitorLogsPage,
  'agentbuilder-overview': AgentOverviewPage,
  'monitor-automation': AutomationOpportunitiesPage,
  'monitor-topics': TopicsPage,
  'monitor-journey': ConversationJourneyPage,
  'monitor-reasons': ReasonsPage,
  'monitor-resolutions': CustomResolutionsPage,
  'agentbuilder-procedures': ProceduresPage,
  'agentbuilder-knowledge': KnowledgeSourcesPage,
  'skills-segments': SegmentsPage,
  'agentbuilder-instructions': GuidancePage,
  'agentbuilder-languages': LanguagesPage,
  'agentbuilder-tone': ToneOfVoicePage,
  'agentbuilder-hours': OperatingHoursPage,
  'skills-actions': ActionsPage,
  'skills-api': ApiIntegrationsPage,
  'skills-search': SearchRulesPage,
  'skills-entities': EntitiesPage,
  'testdeploy-test': ManualTestingPage,
  'testdeploy-ab': AbTestingPage,
  'testdeploy-simulation': SimulationTestsPage,
  'deploy-channels': ChannelsPage,
  'deploy-settings': ChannelBehaviorPage,
  'deploy-changelog': ChangeLogPage,
  'settings-general': GeneralSettingsPage,
  'settings-account': AccountPage,
  'settings-advanced': AdvancedSettingsPage,
  'settings-users': UsersPage,
  'settings-groups': GroupsPage,
  'settings-routing': RoutingRulesPage,
  'settings-errorlogs': ErrorLogsPage,
};

function elementForPageId(pageId: string) {
  const Component = PAGE_COMPONENTS[pageId];
  return Component ? <Component /> : <PageStub pageId={pageId} />;
}

function App() {
  const navPages = NAV_SECTIONS.flatMap((s) => s.groups.flatMap((g) => g.pages));

  return (
    <AgentProvider>
      <ToastProvider>
        <CopilotProvider>
          <AppShell>
            <Routes>
              <Route path="/" element={<HomePage />} />
              {navPages.map((page) => (
                <Route key={page.path} path={page.path} element={elementForPageId(page.pageId)} />
              ))}
              {EXTRA_ROUTES.map((route) => (
                <Route key={route.path} path={route.path} element={elementForPageId(route.pageId)} />
              ))}
              {SETTINGS_ROUTES.map((route) => (
                <Route key={route.path} path={route.path} element={elementForPageId(route.pageId)} />
              ))}
            </Routes>
          </AppShell>
        </CopilotProvider>
      </ToastProvider>
    </AgentProvider>
  );
}

export default App;
