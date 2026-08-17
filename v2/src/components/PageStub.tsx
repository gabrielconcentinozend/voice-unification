/**
 * Placeholder for a page not yet ported from v1. Renders the real
 * StickyHeader (so nav/title fidelity is visible immediately) with a note
 * instead of content. Every route in App.tsx starts wired to a stub; porting
 * a page means replacing its stub with a real component, not adding a route.
 */
import { StickyHeader } from '../nav/StickyHeader';

export function PageStub({ pageId }: { pageId: string }) {
  return (
    <div>
      <StickyHeader pageId={pageId} />
      <p style={{ color: 'var(--fg-subtle)', padding: '0 2.2%' }}>
        “{pageId}” hasn’t been ported from v1 yet.
      </p>
    </div>
  );
}
