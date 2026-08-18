/**
 * Deploy channel page (Messaging/Email/Voice), ported from v1's LIVE
 * `channelPageHtml()` template (index.html ~15759-15782) — not the dead
 * `#page-deploy-settings` markup this file previously ported. v1 replaced
 * that single relabelled page with one page per channel: a title/desc header,
 * a Settings/Handoff tab switch, and the two tab panels (ChannelSettingsPanel/
 * ChannelHandoffPanel).
 *
 * The header's "Manage widget styling" CTA only appears for a messaging
 * channel with connected surfaces (v1's `refreshDeployNav()`,
 * ~15805-15823) — and has no click handler in v1 either, since that setting
 * lives in the Zendesk admin rather than here.
 */
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import ExternalLinkIcon from '@zendesk-ui/assets/icons/20px/external-link.svg?react';
import { StickyHeader } from '../../nav/StickyHeader';
import { TabSwitch } from '../../components/TabSwitch';
import { useAgent } from '../../state/AgentContext';
import { CHANNEL_TYPES } from '../../state/channelContent';
import { ChannelSettingsPanel } from './ChannelSettingsPanel';
import { ChannelHandoffPanel } from './ChannelHandoffPanel';
import './ChannelBehaviorPage.css';

export function ChannelBehaviorPage() {
  const { channelId } = useParams<{ channelId: string }>();
  const { profile } = useAgent();
  const channel = profile.channels.find((c) => c.id === channelId);
  const [activeTab, setActiveTab] = useState<'settings' | 'handoff'>('settings');

  if (!channel) return null;

  const type = CHANNEL_TYPES[channel.type];
  const showWidgetCta = channel.type === 'messaging' && (channel.surfaces?.length ?? 0) > 0;

  return (
    <div className="channel-behavior-page">
      <StickyHeader
        pageId="deploy-settings"
        titleOverride={channel.label}
        rightSlot={
          showWidgetCta ? (
            <button type="button" className="btn btn-outline ctc-widget-cta">
              Manage widget styling
              <ExternalLinkIcon width={12} height={12} />
            </button>
          ) : undefined
        }
      />

      <p className="page-desc">{type.desc}</p>

      <div className="ctc-tabs">
        <TabSwitch
          label={`${channel.label} view`}
          items={[
            { label: 'Settings', value: 'settings' },
            { label: 'Handoff', value: 'handoff' },
          ]}
          value={activeTab}
          onChange={(value) => setActiveTab(value as 'settings' | 'handoff')}
        />
      </div>

      {activeTab === 'settings' ? (
        <ChannelSettingsPanel channel={channel} agentLabel={profile.label} />
      ) : (
        <ChannelHandoffPanel channelType={channel.type} />
      )}
    </div>
  );
}
