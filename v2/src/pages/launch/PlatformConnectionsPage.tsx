/**
 * Platform connections, ported from v1/index.html #page-deploy-integrations
 * (lines 11483–11572) plus its integration drawer (`openIntegrationDrawer`/
 * `renderIntegrationDrawer`, ~18453-18565) and `applyPlatformConnection()`
 * (~18600-18636), which moves the selected agent's home platform (Zendesk or
 * Fin) into "Current connection" and relabels/rewires its card. `.tpi-card`
 * has no direct Flora equivalent (bespoke integration card), so it's built
 * from the ported `.tpi-*` classes in styles/global.css rather than a Flora
 * Card.
 */
import { useEffect, useState } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';
import { useAgent } from '../../state/AgentContext';
import { useToasts } from '../../state/ToastContext';
import { INTEGRATIONS, PLATFORM_CONNECTIONS, type IntegrationRecord } from '../../state/integrationContent';
import { IntegrationDrawer } from '../../components/IntegrationDrawer';
import './PlatformConnectionsPage.css';

const THIRD_PARTY_KEYS = ['fin', 'freshdesk', 'kustomer', 'salesforce'];

function IntegrationCardView({
  record,
  isHome,
  onCtaClick,
  onSecondaryClick,
}: {
  record: IntegrationRecord;
  isHome: boolean;
  onCtaClick: () => void;
  onSecondaryClick?: () => void;
}) {
  const ctaLabel = record.connected ? record.ctaConnected || 'Disconnect' : record.cta;
  const secondaryLabel = isHome ? 'Update instance' : 'Learn more';

  return (
    <article className="tpi-card" data-integration={record.key}>
      <div className="tpi-card__ident">
        <span
          className={`tpi-card__logo${record.invert ? ' tpi-card__logo--dark' : ''}`}
          style={{ '--tint': record.tint, '--glyph': `${record.glyph}px` } as React.CSSProperties}
        >
          <img
            className={record.invert ? 'tpi-card__glyph--invert' : record.multiply ? 'tpi-card__glyph--multiply' : undefined}
            src={record.logoSrc}
            width={20}
            height={20}
            alt=""
          />
        </span>
        <h2 className="tpi-card__name">{record.name}</h2>
        {record.key === 'zendesk' && <span className="tag tag-blue">Recommended</span>}
        {record.connected && (
          <span className="tag tag-green tpi-card__tag-check tpi-card__status">
            Connected
            <svg viewBox="0 0 16 16" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx={8} cy={8} r={6} />
              <path d="M5.4 8.2l1.9 1.9 3.4-3.7" />
            </svg>
          </span>
        )}
      </div>
      <p className="tpi-card__desc">{record.pitch}</p>
      <div className="tpi-card__foot">
        <button type="button" className="btn btn-sm btn-outline" onClick={onSecondaryClick}>
          {secondaryLabel}
        </button>
        <button type="button" className="btn btn-sm btn-primary tpi-card__cta" onClick={onCtaClick}>
          {ctaLabel}
        </button>
      </div>
    </article>
  );
}

export function PlatformConnectionsPage() {
  const { platform } = useAgent();
  const { showToast } = useToasts();
  const [records, setRecords] = useState<Record<string, IntegrationRecord>>(() => ({ ...INTEGRATIONS }));
  const [openKey, setOpenKey] = useState<string | null>(null);

  const homeKey = platform.id in PLATFORM_CONNECTIONS ? platform.id : 'zendesk';

  // Mirrors v1's applyPlatformConnection(agentId): re-run whenever the agent's
  // home platform changes, moving it into "Current connection" and rewiring
  // the other platform-pair card's cta back to a plain connect prompt.
  useEffect(() => {
    setRecords((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(PLATFORM_CONNECTIONS)) {
        const isHome = key === homeKey;
        next[key] = {
          ...next[key],
          connected: isHome,
          ...(isHome
            ? { displayName: PLATFORM_CONNECTIONS[key].displayName, user: PLATFORM_CONNECTIONS[key].user, ctaConnected: 'Disconnect' }
            : { cta: 'Connect' }),
        };
      }
      return next;
    });
  }, [homeKey]);

  const currentRecord = records[homeKey];
  const thirdPartyRecords = THIRD_PARTY_KEYS.filter((key) => key !== homeKey).map((key) => records[key]);
  if (homeKey !== 'zendesk') thirdPartyRecords.unshift(records.zendesk);

  const openDrawerFor = (key: string) => setOpenKey(key);
  const closeDrawer = () => setOpenKey(null);

  const connect = () => {
    if (!openKey) return;
    const key = openKey;
    setRecords((prev) => ({ ...prev, [key]: { ...prev[key], connected: true, editedOn: 'Today', syncedAt: 'Just now' } }));
    showToast(`${records[key].name} connected`);
  };

  const disconnect = (key: string) => {
    setRecords((prev) => ({ ...prev, [key]: { ...prev[key], connected: false } }));
    showToast(`${records[key].name} disconnected`);
  };

  // The card's primary button is "Connect" until the system is connected, then
  // "Disconnect" (Figma 2200:5483) — details live behind the secondary button.
  const primaryAction = (key: string) => (records[key].connected ? disconnect(key) : openDrawerFor(key));

  return (
    <div className="tpi-page">
      <StickyHeader pageId="deploy-integrations" />
      <p className="page-desc">
        Connect the third-party systems your team already uses so your AI agent can look up data and take action outside{' '}
        {platform.short}.
      </p>
      <div className="tpi-list">
        <section className="tpi-group">
          <h2 className="tpi-group__label">Current connection</h2>
          <div className="tpi-group__cards">
            <IntegrationCardView
              record={currentRecord}
              isHome
              onCtaClick={() => primaryAction(homeKey)}
              onSecondaryClick={() => openDrawerFor(homeKey)}
            />
          </div>
        </section>
        <section className="tpi-group">
          <h2 className="tpi-group__label">Third party</h2>
          <div className="tpi-group__cards">
            {thirdPartyRecords.map((record) => (
              <IntegrationCardView key={record.key} record={record} isHome={false} onCtaClick={() => primaryAction(record.key)} />
            ))}
          </div>
        </section>
      </div>

      <IntegrationDrawer
        record={openKey ? records[openKey] : null}
        onClose={closeDrawer}
        onConnect={connect}
        onDisconnect={() => openKey && disconnect(openKey)}
      />
    </div>
  );
}
