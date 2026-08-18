/**
 * Sticky in-content page header, ported from v1's `#stickyPageHeader` markup
 * + `updateStickyHeader()` (index.html ~16404–16560). Renders title/subtitle/
 * quick-prompts/tabs/CTAs from `pageHeaderConfig`, and collapses to a compact
 * bar on scroll via `.is-scrolled` (v1's scroll listener toggled the same
 * class).
 *
 * Each page renders its own <StickyHeader pageId="..."> and supplies the
 * live bits v1 wired to global function names: `activeTab`/`onTabSelect` for
 * the channel switch, `onCtaClick`/`onSecondaryCtaClick` for the header
 * buttons, and `promptsSlot` for Home's quick-prompt chips.
 */
import { useEffect, useRef, type ReactNode } from 'react';
import { headerConfigForPageId } from './pageHeaderConfig';
import { TabSwitch } from '../components/TabSwitch';
import ExternalLinkIcon from '@zendesk-ui/assets/icons/20px/external-link.svg?react';

export interface StickyHeaderProps {
  pageId: string;
  activeTab?: string;
  onTabSelect?: (value: string) => void;
  onCtaClick?: () => void;
  onSecondaryCtaClick?: () => void;
  promptsSlot?: ReactNode;
  /** Overrides config.title, e.g. agentbuilder-overview's per-agent title. */
  titleOverride?: string;
  rightSlot?: ReactNode;
}

export function StickyHeader({
  pageId,
  activeTab,
  onTabSelect,
  onCtaClick,
  onSecondaryCtaClick,
  promptsSlot,
  titleOverride,
  rightSlot,
}: StickyHeaderProps) {
  const config = headerConfigForPageId(pageId);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    // .page-content is the scroll container (<Main> itself only clips, so its
    // rounded corner survives scrolling — see styles/global.css).
    const scrollParent =
      header.closest<HTMLElement>('.page-content') ??
      header.closest<HTMLElement>('[data-garden-id="navigation.main"]') ??
      window;
    const onScroll = () => {
      const scrollTop = scrollParent === window ? window.scrollY : (scrollParent as HTMLElement).scrollTop;
      header.classList.toggle('is-scrolled', scrollTop > 4);
    };
    scrollParent.addEventListener('scroll', onScroll, { passive: true });
    return () => scrollParent.removeEventListener('scroll', onScroll);
  }, []);

  const buttons = [config.secondaryCta, config.cta].filter(Boolean) as NonNullable<typeof config.cta>[];

  return (
    <div className="sticky-page-header" ref={headerRef}>
      <div className="sticky-page-header__titlewrap">
        <h1 className="sticky-page-header__title">{titleOverride ?? config.title}</h1>
        {config.subtitle && (
          <p className="sticky-page-header__subtitle">
            <span>{config.subtitle}</span>
            <svg className="sticky-page-header__sparkle" width={28} height={28} viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path
                d="M16.6169 8.26038C16.5111 7.9079 16.1867 7.6665 15.8187 7.6665C15.4507 7.6665 15.1263 7.9079 15.0205 8.26038C14.421 10.2586 13.644 11.6835 12.5732 12.7543C11.5024 13.8251 10.0774 14.6022 8.07923 15.2017C7.72674 15.3074 7.48535 15.6318 7.48535 15.9998C7.48535 16.3678 7.72674 16.6923 8.07923 16.798C10.0774 17.3975 11.5024 18.1745 12.5732 19.2453C13.644 20.3162 14.421 21.7411 15.0205 23.7393C15.1263 24.0918 15.4507 24.3332 15.8187 24.3332C16.1867 24.3332 16.5111 24.0918 16.6169 23.7393C17.2164 21.7411 17.9934 20.3162 19.0642 19.2453C20.135 18.1745 21.5599 17.3975 23.5581 16.798C23.9106 16.6923 24.152 16.3678 24.152 15.9998C24.152 15.6318 23.9106 15.3074 23.5581 15.2017C21.5599 14.6022 20.135 13.8251 19.0642 12.7543C17.9934 11.6835 17.2164 10.2586 16.6169 8.26038Z"
                fill="#8D59B1"
              />
            </svg>
          </p>
        )}
        {config.quickPrompts && promptsSlot && <div className="sticky-page-header__prompts">{promptsSlot}</div>}
      </div>
      {config.tabs && activeTab !== undefined && onTabSelect && (
        <div className="sticky-page-header__tabs">
          <TabSwitch label={config.tabs.label} items={config.tabs.items} value={activeTab} onChange={onTabSelect} />
        </div>
      )}
      {rightSlot}
      {buttons.length > 0 && (
        <div className="sticky-page-header__cta">
          {config.secondaryCta && (
            <button type="button" className="btn btn-outline" onClick={onSecondaryCtaClick}>
              {config.secondaryCta.label}
            </button>
          )}
          {config.cta && (
            <button type="button" className={`btn ${config.cta.primary ? 'btn-primary' : 'btn-outline'}`} onClick={onCtaClick}>
              {config.cta.label}
              {config.cta.externalIcon && <ExternalLinkIcon width={12} height={12} />}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
