/**
 * Error Logs, ported from v1/index.html #page-settings-errorlogs
 * (line ~12669). No data exists yet in the prototype, so this is just the
 * zero-state — no CTA, unlike the other settings pages.
 */
import { StickyHeader } from '../../nav/StickyHeader';

export function ErrorLogsPage() {
  return (
    <div>
      <StickyHeader pageId="settings-errorlogs" />
      <div className="zero-state zero-state--tight" data-use-illu>
        <p className="zero-state__title">No error logs yet</p>
        <p className="zero-state__desc">Error log entries will appear here.</p>
      </div>
    </div>
  );
}
