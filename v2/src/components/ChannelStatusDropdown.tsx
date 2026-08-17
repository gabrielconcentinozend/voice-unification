/**
 * Live/Paused status pill for a Deploy channel page, ported from v1's
 * `channelStatusFieldHtml()` (index.html ~15705-15727): a tag-shaped trigger
 * with a pulsing dot, opening a small option menu. Follows the same
 * button+menu pattern as BrandFilter.tsx rather than porting v1's own
 * `.ctc-status__menu` open/close state machine.
 */
import { useState } from 'react';

export type ChannelStatus = 'live' | 'paused';

const OPTIONS: { value: ChannelStatus; label: string }[] = [
  { value: 'live', label: 'Live' },
  { value: 'paused', label: 'Paused' },
];

export function ChannelStatusDropdown({
  value,
  onChange,
  labelledBy,
}: {
  value: ChannelStatus;
  onChange: (value: ChannelStatus) => void;
  labelledBy: string;
}) {
  const [open, setOpen] = useState(false);
  const paused = value === 'paused';

  return (
    <div className="ctc-status">
      <button
        type="button"
        className="ctc-select ctc-status__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={labelledBy}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={`ctc-status__tag${paused ? ' is-paused' : ''}`}>
          <span className="ctc-status__dot" aria-hidden="true" />
          {paused ? 'Paused' : 'Live'}
        </span>
        <svg className="ctc-status__chev" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="filter-menu ctc-status__menu" role="menu" aria-labelledby={labelledBy} hidden={!open}>
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className="filter-menu__option"
            role="menuitemradio"
            aria-checked={value === option.value}
            onClick={() => {
              onChange(option.value);
              setOpen(false);
            }}
          >
            <span className={`ctc-status__dot${option.value === 'paused' ? ' is-paused' : ''}`} aria-hidden="true" />
            {option.label}
            <svg
              className="filter-menu__check"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="3 8.5 6.5 12 13 4" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
