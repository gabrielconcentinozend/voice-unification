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
    const scrollParent = header.closest<HTMLElement>('.main-scroll') ?? window;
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
        {config.subtitle && <p className="sticky-page-header__subtitle">{config.subtitle}</p>}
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
            </button>
          )}
        </div>
      )}
    </div>
  );
}
