/**
 * Pill tab switch (channel/mode toggle), ported from v1's `.tab-switch` +
 * `syncTabSwitchThumbs()` (the sliding `.tab-switch__thumb` behind the active
 * button). Used beside sticky-header titles (StickyHeader's `tabs` prop) and
 * standalone above content (e.g. monitor-overview's channel filter).
 */
import { useEffect, useRef } from 'react';
import type { PageHeaderTab } from '../nav/pageHeaderConfig';

export interface TabSwitchProps {
  label: string;
  items: PageHeaderTab[];
  value: string;
  onChange: (value: string) => void;
}

export function TabSwitch({ label, items, value, onChange }: TabSwitchProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const thumb = thumbRef.current;
    if (!root || !thumb) return;
    const active = root.querySelector<HTMLButtonElement>('.tab-switch__btn.active');
    if (!active) return;
    thumb.style.left = `${active.offsetLeft}px`;
    thumb.style.width = `${active.offsetWidth}px`;
  }, [value, items]);

  return (
    <div className="tab-switch" role="tablist" aria-label={label} ref={rootRef}>
      <span className="tab-switch__thumb" aria-hidden="true" ref={thumbRef} />
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          role="tab"
          aria-selected={value === item.value}
          className={`tab-switch__btn${value === item.value ? ' active' : ''}`}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
