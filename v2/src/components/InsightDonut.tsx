/**
 * Insight donut rings, ported from v1/index.html:
 *  - `InsightRing`  → `.insight-ring` (home dashboard stat rows, lines 2169–2194,
 *    9719/9724) — CSS-animated via the `--insight-dashoff` custom property.
 *  - `PiDonut`      → `.pi-donut` (procedures/knowledge insight cards, lines
 *    4183–4198) driven by `animateInsightDonuts()` (line 17732) — animates
 *    stroke-dashoffset on mount instead of via @keyframes.
 * Both respect prefers-reduced-motion by landing on the final value instantly.
 */
import { useEffect, useRef } from 'react';

function usesReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export interface InsightRingProps {
  /** 0–100 */
  percent: number;
  tone?: 'green' | 'yellow';
}

const RING_R = 12.5;

export function InsightRing({ percent, tone = 'green' }: InsightRingProps) {
  const clamped = Math.min(100, Math.max(0, percent));
  return (
    <div className={`insight-ring${tone === 'yellow' ? ' yellow' : ''}`} aria-hidden="true">
      <svg className="insight-ring__svg" viewBox="0 0 32 32">
        <circle className="insight-ring__track" cx={16} cy={16} r={RING_R} />
        <circle
          className="insight-ring__arc"
          cx={16}
          cy={16}
          r={RING_R}
          pathLength={100}
          transform="rotate(-90 16 16)"
          style={{ '--insight-dashoff': clamped >= 100 ? 0 : 100 - clamped } as React.CSSProperties}
        />
      </svg>
    </div>
  );
}

export interface PiDonutProps {
  /** 0–100 */
  percent: number;
  warning?: boolean;
  /** Stagger delay in ms, matching animateInsightDonuts()'s index * 110ms sweep. */
  delayMs?: number;
}

const PI_R = 14.13;
const PI_CIRCUMFERENCE = 2 * Math.PI * PI_R;

export function PiDonut({ percent, warning, delayMs = 0 }: PiDonutProps) {
  const arcRef = useRef<SVGCircleElement>(null);
  const clamped = Math.min(100, Math.max(0, percent));
  const target = PI_CIRCUMFERENCE * (1 - clamped / 100);

  useEffect(() => {
    const arc = arcRef.current;
    if (!arc) return;
    if (usesReducedMotion()) {
      arc.style.strokeDashoffset = String(target);
      return;
    }
    arc.style.transitionDelay = `${delayMs}ms`;
    // Force layout so the browser registers the starting (full) offset before
    // animating to target — mirrors v1's `void arc.getBoundingClientRect()`.
    arc.style.strokeDashoffset = String(PI_CIRCUMFERENCE);
    void arc.getBoundingClientRect();
    arc.style.strokeDashoffset = String(target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, delayMs]);

  return (
    <div className={`pi-donut${warning ? ' pi-donut--warning' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 32 32" width={32} height={32}>
        <circle className="pi-donut__track" cx={16} cy={16} r={PI_R} />
        <circle ref={arcRef} className="pi-donut__arc" cx={16} cy={16} r={PI_R} />
      </svg>
    </div>
  );
}
