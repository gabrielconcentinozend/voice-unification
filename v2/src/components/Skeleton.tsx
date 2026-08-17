/**
 * Skeleton loader primitives, ported from v1/index.html's `.sk-*` classes
 * (styles/global.css) and `runPageSkeleton()` (index.html ~17962). v1 built a
 * bespoke skeleton shape per page from `PAGE_SKELETONS` and swapped it for the
 * real content via direct DOM manipulation; here pages compose these
 * primitives directly and use `usePageReveal()` for the same "beat, then
 * cross-fade in" loading rhythm, without needing a global per-page registry.
 */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';

export function SkeletonText({ width, small }: { width?: string | number; small?: boolean }) {
  return <span className={`sk sk-text${small ? ' sk-text--sm' : ''}`} style={{ width }} aria-hidden="true" />;
}

export function SkeletonPill({ width }: { width?: string | number }) {
  return <span className="sk sk-pill" style={{ width }} aria-hidden="true" />;
}

export function SkeletonDisc() {
  return <span className="sk sk-disc" aria-hidden="true" />;
}

export function SkeletonDonut() {
  return <span className="sk sk-donut" aria-hidden="true" />;
}

export function SkeletonButton() {
  return <span className="sk sk-btn" aria-hidden="true" />;
}

export function SkeletonRow({ children, head }: { children: ReactNode; head?: boolean }) {
  return <div className={`sk-row${head ? ' sk-row--head' : ''}`}>{children}</div>;
}

export function SkeletonTable({ children }: { children: ReactNode }) {
  return <div className="sk-table">{children}</div>;
}

export function SkeletonCard({
  children,
  variant,
}: {
  children: ReactNode;
  variant?: 'action' | 'metric' | 'insight';
}) {
  return <div className={`sk-card${variant ? ` sk-card--${variant}` : ''}`}>{children}</div>;
}

export function SkeletonGrid({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div className="sk-grid" style={style}>
      {children}
    </div>
  );
}

export function SkeletonStack({ children }: { children: ReactNode }) {
  return <div className="sk-stack">{children}</div>;
}

/**
 * Beat-then-reveal: shows the skeleton for `delayMs`, then swaps to `children`
 * with the `.is-loaded-in` cross-fade v1 applies after a skeleton resolves.
 * Skips the delay entirely under prefers-reduced-motion, matching
 * runPageSkeleton()'s early return.
 */
export function usePageReveal(delayMs = 420): { revealed: boolean; revealClassName: string } {
  const [revealed, setRevealed] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    if (revealed) return;
    const t = setTimeout(() => setRevealed(true), delayMs);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { revealed, revealClassName: revealed ? 'is-loaded-in' : '' };
}
