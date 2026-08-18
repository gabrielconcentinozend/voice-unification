/**
 * Agent performance overview, ported from v1/index.html #page-monitor-overview
 * (lines 9791–9994) plus its data-binding helpers `overviewMetricsFor`,
 * `overviewChartsFor`, `renderOverviewCharts`, and `mchartPath` (lines
 * ~15147–15294). v1 rewrote `#overviewCharts`' DOM imperatively on every
 * channel switch; here `channel` is React state and every figure below is a
 * plain expression over `profile.performance.{metrics,charts}[channel]`, so
 * it reacts the same way to both the channel tabs and the active agent
 * (`useAgent()`) changing.
 *
 * The four report cards (deflections / CSAT / relevance / quick feedback)
 * keep v1's `.mchart*` markup and math verbatim — see MonitorOverviewPage.css
 * for the ported styles and `mchartPath` below for the CSAT trend line's
 * fixed 70–95 scale.
 */
import { useState, type ReactNode } from 'react';
import { StickyHeader } from '../../nav/StickyHeader';
import { useAgent } from '../../state/AgentContext';
import type { ChannelMetrics, OverviewChannelKey } from '../../state/agentTypes';
import './MonitorOverviewPage.css';

/* Weekly readings become an SVG path across the card's 320x104 plot. The scale is
   fixed rather than fitted so the line sits at a different height per channel. */
const MCHART_SCALE_MIN = 70;
const MCHART_SCALE_MAX = 95;

function mchartPath(values: number[], close: boolean): string {
  const stepX = 320 / (values.length - 1);
  const points = values.map((value, i) => {
    const clamped = Math.max(MCHART_SCALE_MIN, Math.min(MCHART_SCALE_MAX, value));
    const ratio = (clamped - MCHART_SCALE_MIN) / (MCHART_SCALE_MAX - MCHART_SCALE_MIN);
    return `${Math.round(i * stepX)} ${(88 - ratio * 72).toFixed(1)}`;
  });
  return 'M' + points.join(' L') + (close ? ' L320 104 L0 104 Z' : '');
}

const DONUT_R = 40;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_R;

/** Shared "info circle" glyph used on every metric-card label and section heading. */
function InfoDotIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.5 5C8.05228 5 8.5 4.55228 8.5 4C8.5 3.44772 8.05228 3 7.5 3C6.94772 3 6.5 3.44772 6.5 4C6.5 4.55228 6.94772 5 7.5 5ZM7.5 12C7.77614 12 8 11.7761 8 11.5V7C8 6.72386 7.77614 6.5 7.5 6.5C7.22386 6.5 7 6.72386 7 7V11.5C7 11.7761 7.22386 12 7.5 12ZM7.5 15C3.35786 15 0 11.6421 0 7.5C0 3.35786 3.35786 0 7.5 0C11.6421 0 15 3.35786 15 7.5C15 11.6421 11.6421 15 7.5 15ZM7.5 14C11.0899 14 14 11.0899 14 7.5C14 3.91015 11.0899 1 7.5 1C3.91015 1 1 3.91015 1 7.5C1 11.0899 3.91015 14 7.5 14Z"
        fill="#68737D"
      />
    </svg>
  );
}

/** Metric-card label icon — the circle/line/dot glyph v1 repeats on every stat card. */
function CardLabelIcon() {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx={12} cy={12} r={10} />
      <line x1={12} y1={16} x2={12} y2={12} />
      <line x1={12} y1={8} x2={12.01} y2={8} />
    </svg>
  );
}

function TrendIcon({ up }: { up: boolean }) {
  return up ? (
    <svg className="stat-trend-icon" viewBox="0 0 24 24" fill="none" stroke="var(--green-700)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  ) : (
    <svg className="stat-trend-icon" viewBox="0 0 24 24" fill="none" stroke="var(--red-700)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
      <polyline points="17 18 23 18 23 12" />
    </svg>
  );
}

function DeltaArrow({ up }: { up: boolean }) {
  return up ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
      <polyline points="17 18 23 18 23 12" />
    </svg>
  );
}

function DeltaBadge({ points, suffix }: { points: number; suffix?: string }) {
  const up = points >= 0;
  return (
    <span className={`mchart-delta ${up ? 'mchart-delta--up' : 'mchart-delta--down'}`}>
      <DeltaArrow up={up} />
      {Math.abs(points).toFixed(1)} pts{suffix}
    </span>
  );
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <div className="overview-section-heading">
      {children} <InfoDotIcon size={14} />
    </div>
  );
}

/** One row of the metric grid — matches v1's `.card[data-metric]` markup. */
type MetricKey = Exclude<keyof ChannelMetrics, 'label'>;

interface MetricCardConfig {
  key: MetricKey;
  label: string;
  trend: 'up' | 'down';
  sentiment?: boolean;
}

const METRIC_CARDS: MetricCardConfig[] = [
  { key: 'volume', label: 'Ticket volume', trend: 'up' },
  { key: 'excluded', label: 'Excluded tickets', trend: 'down' },
  { key: 'categorized', label: 'Categorized tickets', trend: 'up' },
  { key: 'fcr', label: 'First contact resolution', trend: 'up' },
  { key: 'frt', label: 'Avg. first resolution time', trend: 'down' },
  { key: 'fullres', label: 'Avg. full resolution time', trend: 'up' },
  { key: 'sentiment', label: 'Sentiment', trend: 'down', sentiment: true },
  { key: 'reply', label: 'Agent reply time', trend: 'down' },
];

export function MonitorOverviewPage() {
  const [channel, setChannel] = useState<OverviewChannelKey>('all');
  const { profile } = useAgent();

  const metrics = profile.performance.metrics[channel] ?? profile.performance.metrics.all;
  const charts = profile.performance.charts[channel] ?? profile.performance.charts.all;

  const donutOffset = DONUT_CIRCUMFERENCE * (1 - charts.relevance / 100);

  return (
    <div className="monitor-overview-page">
      <StickyHeader pageId="monitor-overview" activeTab={channel} onTabSelect={(v) => setChannel(v as OverviewChannelKey)} />

      <SectionHeading>Key metrics</SectionHeading>
      <div className="card-grid card-grid--metrics" style={{ marginBottom: 12 }}>
        {METRIC_CARDS.map((cfg) => (
          <div className="card" key={cfg.key}>
            <div className="stat-label">
              {cfg.label} <CardLabelIcon />
            </div>
            {cfg.sentiment ? (
              <div className="stat-value-row stat-value-row--icon">
                <svg className="stat-sentiment-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx={12} cy={12} r={9.25} stroke="currentColor" strokeWidth={1.5} />
                  <circle cx={9} cy={10} r={1} fill="currentColor" />
                  <circle cx={15} cy={10} r={1} fill="currentColor" />
                  <line x1={9} y1={15} x2={15} y2={15} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
                </svg>
                <div className="stat-value-trend">
                  <span className="stat-value">{metrics[cfg.key]}</span>
                  <TrendIcon up={cfg.trend === 'up'} />
                </div>
              </div>
            ) : (
              <div className="stat-value-trend">
                <span className="stat-value">{metrics[cfg.key]}</span>
                <TrendIcon up={cfg.trend === 'up'} />
              </div>
            )}
          </div>
        ))}
      </div>

      <SectionHeading>Performance trends</SectionHeading>
      {/* Each card is one metric measured against the period before it */}
      <div className="mchart-grid">
        <article className="mchart" data-mchart="deflections">
          <header className="mchart__head">
            <h3 className="mchart__title">Deflections</h3>
            <span className="mchart__range">Jul 09, 2026 – Aug 07, 2026</span>
          </header>
          <div className="mchart__body">
            <p className="mchart__value">
              {charts.deflRate}% <small>of {metrics.volume} conversations</small>
            </p>
            <div className="mchart-bar" role="img" aria-label={`${charts.deflRate}% deflected, ${100 - charts.deflRate}% not deflected`}>
              <span className="mchart-bar__seg mchart-bar__seg--pos" style={{ width: `${charts.deflRate}%` }} />
              <span className="mchart-bar__seg mchart-bar__seg--neg" style={{ width: `${100 - charts.deflRate}%` }} />
            </div>
            <div className="mchart-bar mchart-bar--prev" aria-hidden="true">
              <span className="mchart-bar__seg mchart-bar__seg--pos" style={{ width: `${charts.deflPrev}%` }} />
              <span className="mchart-bar__seg mchart-bar__seg--neg" style={{ width: `${100 - charts.deflPrev}%` }} />
            </div>
            <div className="mchart-rows">
              <div className="mchart-row">
                <span className="mchart-row__dot mchart-row__dot--pos" aria-hidden="true" />
                <span className="mchart-row__label">Deflections</span>
                <span className="mchart-row__count">{charts.deflCount}</span>
                <span className="mchart-row__share">{charts.deflRate}%</span>
              </div>
              <div className="mchart-row">
                <span className="mchart-row__dot mchart-row__dot--neg" aria-hidden="true" />
                <span className="mchart-row__label">Non-deflections</span>
                <span className="mchart-row__count">{charts.nonDeflCount}</span>
                <span className="mchart-row__share">{charts.nonDeflShare}</span>
              </div>
            </div>
            <div className="mchart-money">
              <span>
                <strong>{charts.saved}</strong>
                <InfoDotIcon size={12} />
                <em>saved this period</em>
              </span>
              <em>{charts.savedPrev}</em>
            </div>
          </div>
          <footer className="mchart__foot">
            <span className="mchart__key">
              <span className="mchart__swatch" aria-hidden="true" />Current period
            </span>
            <span className="mchart__key">
              <span className="mchart__swatch mchart__swatch--prev" aria-hidden="true" />Previous period
            </span>
          </footer>
        </article>

        <article className="mchart" data-mchart="csat">
          <header className="mchart__head">
            <h3 className="mchart__title">
              CSAT <InfoDotIcon size={14} />
            </h3>
            <span className="mchart__range">Jul 09, 2026 – Aug 07, 2026</span>
          </header>
          <div className="mchart__body">
            <p className="mchart__value">
              {charts.csat}% <small>satisfied <DeltaBadge points={charts.csatDelta} /></small>
            </p>
            <svg
              className="mchart-trend"
              viewBox="0 0 320 104"
              preserveAspectRatio="none"
              role="img"
              aria-label="CSAT across the period compared with the previous period"
            >
              <defs>
                <linearGradient id="mchartTrendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8a76a3" stopOpacity={0.16} />
                  <stop offset="100%" stopColor="#8a76a3" stopOpacity={0} />
                </linearGradient>
              </defs>
              <line className="mchart-trend__grid" x1="0" y1="16" x2="320" y2="16" />
              <line className="mchart-trend__grid" x1="0" y1="52" x2="320" y2="52" />
              <line className="mchart-trend__grid" x1="0" y1="88" x2="320" y2="88" />
              <path className="mchart-trend__prev" d={mchartPath(charts.csatPrev, false)} />
              <path className="mchart-trend__area" d={mchartPath(charts.csatNow, true)} />
              <path className="mchart-trend__line" d={mchartPath(charts.csatNow, false)} />
            </svg>
            <div className="mchart-scale">
              <span>WK 1</span>
              <span>WK 2</span>
              <span>WK 3</span>
              <span>WK 4</span>
            </div>
          </div>
          <footer className="mchart__foot">
            <span className="mchart__key">
              <span className="mchart__swatch" aria-hidden="true" />Current period
            </span>
            <span className="mchart__key">
              <span className="mchart__swatch mchart__swatch--prev" aria-hidden="true" />Previous period
            </span>
          </footer>
        </article>

        <article className="mchart" data-mchart="relevance">
          <header className="mchart__head">
            <h3 className="mchart__title">
              Relevance <InfoDotIcon size={14} />
            </h3>
            <span className="mchart__range">Jul 09, 2026 – Aug 07, 2026</span>
          </header>
          <div className="mchart__body">
            <div className="mchart-donut-row">
              <svg className="mchart-donut" viewBox="0 0 100 100" role="img" aria-label={`${charts.relevance}% of answers rated relevant`}>
                <circle className="mchart-donut__track" cx={50} cy={50} r={DONUT_R} />
                <circle
                  className="mchart-donut__arc"
                  cx={50}
                  cy={50}
                  r={DONUT_R}
                  strokeDasharray={DONUT_CIRCUMFERENCE}
                  strokeDashoffset={donutOffset}
                />
              </svg>
              <div className="mchart-donut-legend">
                <p className="mchart__value" style={{ margin: 0 }}>
                  {charts.relevance}% <small>rated relevant</small>
                </p>
                <div className="mchart-row">
                  <span className="mchart-row__dot mchart-row__dot--pos" aria-hidden="true" />
                  <span className="mchart-row__label">Relevant answers</span>
                  <span className="mchart-row__count">{charts.relCount}</span>
                </div>
                <div className="mchart-row">
                  <span className="mchart-row__dot mchart-row__dot--neg" aria-hidden="true" />
                  <span className="mchart-row__label">Off-target answers</span>
                  <span className="mchart-row__count">{charts.relOff}</span>
                </div>
                <DeltaBadge points={charts.relDelta} suffix=" on previous period" />
              </div>
            </div>
          </div>
          <footer className="mchart__foot">
            <span className="mchart__key">
              <span className="mchart__swatch" aria-hidden="true" />Current period
            </span>
            <span className="mchart__key">
              <span className="mchart__swatch mchart__swatch--prev" aria-hidden="true" />Previous period
            </span>
          </footer>
        </article>

        <article className="mchart" data-mchart="feedback">
          <header className="mchart__head">
            <h3 className="mchart__title">
              Quick feedback <InfoDotIcon size={14} />
            </h3>
            <span className="mchart__range">Jul 09, 2026 – Aug 07, 2026</span>
          </header>
          <div className="mchart__body">
            <p className="mchart__value">
              {charts.fbTotal} <small>ratings left</small>
            </p>
            <div className="mchart-faces">
              <div className="mchart-face">
                <div className="mchart-face__top">
                  <svg className="mchart-face__icon mchart-face__icon--pos" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 10.5v9H4.5a1 1 0 01-1-1v-7a1 1 0 011-1H7z" />
                    <path d="M7 10.5l4-7a2.2 2.2 0 013 2.6l-.8 3.1h4.6a2 2 0 011.95 2.45l-1.2 5.4A2.6 2.6 0 0115.9 19.5H7" />
                  </svg>
                  <span className="mchart-face__count">{charts.fbUp}</span>
                </div>
                <div className="mchart-face__track">
                  <span className="mchart-face__fill mchart-face__fill--pos" style={{ width: `${charts.fbUpShare}%` }} />
                </div>
                <div className="mchart-face__meta">
                  <span>Helpful</span>
                  <span>{charts.fbUpShare}%</span>
                </div>
              </div>
              <div className="mchart-face">
                <div className="mchart-face__top">
                  <svg
                    className="mchart-face__icon mchart-face__icon--neg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.6}
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ transform: 'rotate(180deg)' }}
                  >
                    <path d="M7 10.5v9H4.5a1 1 0 01-1-1v-7a1 1 0 011-1H7z" />
                    <path d="M7 10.5l4-7a2.2 2.2 0 013 2.6l-.8 3.1h4.6a2 2 0 011.95 2.45l-1.2 5.4A2.6 2.6 0 0115.9 19.5H7" />
                  </svg>
                  <span className="mchart-face__count">{charts.fbDown}</span>
                </div>
                <div className="mchart-face__track">
                  <span className="mchart-face__fill mchart-face__fill--neg" style={{ width: `${100 - charts.fbUpShare}%` }} />
                </div>
                <div className="mchart-face__meta">
                  <span>Not helpful</span>
                  <span>{100 - charts.fbUpShare}%</span>
                </div>
              </div>
            </div>
          </div>
          <footer className="mchart__foot">
            <span className="mchart__key">
              <span className="mchart__swatch" aria-hidden="true" />Current period
            </span>
            <span className="mchart__key">
              <span className="mchart__swatch mchart__swatch--prev" aria-hidden="true" />Previous period
            </span>
          </footer>
        </article>
      </div>
    </div>
  );
}
