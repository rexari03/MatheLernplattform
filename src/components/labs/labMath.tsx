import { useId, useMemo, type CSSProperties, type ReactNode } from 'react';
import katex from 'katex';

interface TexProps {
  math: string;
  display?: boolean;
  className?: string;
}

/**
 * Local KaTeX renderer so lab components stay independent from ui-builder's MathText.
 */
export function Tex({ math, display = false, className }: TexProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        trust: false,
      });
    } catch {
      return '';
    }
  }, [math, display]);

  if (!html) {
    return <span className={className}>{math}</span>;
  }

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Format numbers cleanly in German locale (comma as decimal separator). */
export function fmt(value: number, digits = 3): string {
  if (!Number.isFinite(value)) return Number.isNaN(value) ? 'undef.' : value > 0 ? '+∞' : '−∞';
  const abs = Math.abs(value);
  if (abs > 0 && abs < Math.pow(10, -digits - 1) && abs < 1e-4) {
    return value.toExponential(2).replace('.', ',');
  }
  if (abs >= 1e5) {
    return value.toExponential(2).replace('.', ',');
  }
  const rounded = Object.is(Number(value.toFixed(digits)), -0) ? 0 : Number(value.toFixed(digits));
  return rounded.toFixed(digits).replace('.', ',').replace(/,?0+$/, (m) => (m.startsWith(',') ? '' : m));
}

/** Fixed-decimal German format for aligned readout tables. */
export function fmtFixed(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return Number.isNaN(value) ? 'undef.' : value > 0 ? '+∞' : '−∞';
  if (Math.abs(value) >= 1e6 || (Math.abs(value) > 0 && Math.abs(value) < 1e-5)) {
    return value.toExponential(2).replace('.', ',');
  }
  const v = Math.abs(value) < 0.5 * Math.pow(10, -digits) ? 0 : value;
  return v.toFixed(digits).replace('.', ',');
}

export interface LabSliderProps {
  label: ReactNode;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  valueText?: string;
  hint?: ReactNode;
  tone?: 'def' | 'accent' | 'success';
  disabled?: boolean;
}

/**
 * Native accessible range slider with dynamic track fill variable (--slider-progress).
 */
export function LabSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  valueText,
  hint,
  tone = 'def',
  disabled = false,
}: LabSliderProps) {
  const id = useId();
  const clamped = Math.min(max, Math.max(min, value));
  const pct = max > min ? ((clamped - min) / (max - min)) * 100 : 0;
  const style = {
    '--slider-progress': `${pct}%`,
  } as CSSProperties;

  const displayVal = valueText ?? fmt(clamped, 3);

  return (
    <div className="math-lab-slider-field">
      <div className="math-lab-slider-label-row">
        <label htmlFor={id}>{label}</label>
        <span className="math-lab-slider-value">{displayVal}</span>
      </div>
      <input
        id={id}
        type="range"
        className="math-lab-range"
        data-tone={tone}
        min={min}
        max={max}
        step={step}
        value={clamped}
        disabled={disabled}
        aria-valuetext={displayVal}
        style={style}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      {hint ? <div className="math-lab-slider-hint">{hint}</div> : null}
    </div>
  );
}

export interface PlotScale {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  width: number;
  height: number;
  pad: { top: number; right: number; bottom: number; left: number };
  sx: (x: number) => number;
  sy: (y: number) => number;
  invX: (px: number) => number;
  invY: (py: number) => number;
  plotW: number;
  plotH: number;
}

export function createPlotScale(
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  width = 640,
  height = 340,
  pad = { top: 20, right: 20, bottom: 38, left: 52 },
): PlotScale {
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const safeXSpan = xMax - xMin || 1;
  const safeYSpan = yMax - yMin || 1;
  return {
    xMin,
    xMax,
    yMin,
    yMax,
    width,
    height,
    pad,
    plotW,
    plotH,
    sx: (x: number) => pad.left + ((x - xMin) / safeXSpan) * plotW,
    sy: (y: number) => pad.top + ((yMax - y) / safeYSpan) * plotH,
    invX: (px: number) => xMin + ((px - pad.left) / plotW) * safeXSpan,
    invY: (py: number) => yMax - ((py - pad.top) / plotH) * safeYSpan,
  };
}

/** Generate clean human-readable axis tick positions. */
export function niceTicks(min: number, max: number, approxCount = 6): number[] {
  const span = max - min;
  if (!Number.isFinite(span) || span <= 0) return [min];
  const roughStep = span / approxCount;
  const pow10 = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const rel = roughStep / pow10;
  let step = pow10;
  if (rel > 5) step = 10 * pow10;
  else if (rel > 2) step = 5 * pow10;
  else if (rel > 1) step = 2 * pow10;

  const start = Math.ceil(min / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= max + step * 1e-6; v += step) {
    ticks.push(Math.abs(v) < step * 1e-9 ? 0 : Number(v.toPrecision(10)));
  }
  return ticks;
}

/** Build an SVG path string for a real-valued function, splitting on discontinuities/NaN. */
export function buildFunctionPath(
  fn: (x: number) => number,
  scale: PlotScale,
  samples = 360,
  options?: {
    xStart?: number;
    xEnd?: number;
    jumpThreshold?: number;
    yClamp?: number;
  },
): string {
  const xStart = options?.xStart ?? scale.xMin;
  const xEnd = options?.xEnd ?? scale.xMax;
  const ySpan = scale.yMax - scale.yMin;
  const jumpThreshold = options?.jumpThreshold ?? ySpan * 1.4;
  const yClamp = options?.yClamp ?? ySpan * 6;

  let d = '';
  let prevY: number | null = null;
  for (let i = 0; i <= samples; i++) {
    const x = xStart + (i / samples) * (xEnd - xStart);
    const y = fn(x);
    if (!Number.isFinite(y) || Math.abs(y) > Math.max(Math.abs(scale.yMin), Math.abs(scale.yMax)) + yClamp) {
      prevY = null;
      continue;
    }
    const px = scale.sx(x);
    const py = scale.sy(y);
    if (prevY === null || Math.abs(y - prevY) > jumpThreshold) {
      d += `M ${px.toFixed(2)} ${py.toFixed(2)} `;
    } else {
      d += `L ${px.toFixed(2)} ${py.toFixed(2)} `;
    }
    prevY = y;
  }
  return d.trim();
}

interface SvgAxesProps {
  scale: PlotScale;
  xLabel?: string;
  yLabel?: string;
  xTicks?: number[];
  yTicks?: number[];
  formatX?: (v: number) => string;
  formatY?: (v: number) => string;
  clipId: string;
}

/** Reusable crisp SVG gridlines, axes, ticks, and clipPath definition. */
export function SvgAxes({
  scale,
  xLabel = 'x',
  yLabel = 'y',
  xTicks,
  yTicks,
  formatX = (v) => fmt(v, 2),
  formatY = (v) => fmt(v, 2),
  clipId,
}: SvgAxesProps) {
  const xt = xTicks ?? niceTicks(scale.xMin, scale.xMax, 6);
  const yt = yTicks ?? niceTicks(scale.yMin, scale.yMax, 5);
  const xAxisY = scale.yMin <= 0 && scale.yMax >= 0 ? scale.sy(0) : scale.sy(scale.yMin);
  const yAxisX = scale.xMin <= 0 && scale.xMax >= 0 ? scale.sx(0) : scale.sx(scale.xMin);

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <rect
            x={scale.pad.left}
            y={scale.pad.top}
            width={scale.plotW}
            height={scale.plotH}
          />
        </clipPath>
      </defs>

      {/* Plot border box */}
      <rect
        x={scale.pad.left}
        y={scale.pad.top}
        width={scale.plotW}
        height={scale.plotH}
        fill="none"
        stroke="var(--border, #d8d5cc)"
        strokeWidth="1"
      />

      {/* Subtle gridlines */}
      {xt.map((t) => (
        <line
          key={`gx-${t}`}
          x1={scale.sx(t)}
          y1={scale.pad.top}
          x2={scale.sx(t)}
          y2={scale.pad.top + scale.plotH}
          stroke="var(--border, #d8d5cc)"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
      ))}
      {yt.map((t) => (
        <line
          key={`gy-${t}`}
          x1={scale.pad.left}
          y1={scale.sy(t)}
          x2={scale.pad.left + scale.plotW}
          y2={scale.sy(t)}
          stroke="var(--border, #d8d5cc)"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
      ))}

      {/* Main axes */}
      <line
        x1={scale.pad.left}
        y1={xAxisY}
        x2={scale.pad.left + scale.plotW}
        y2={xAxisY}
        stroke="var(--text-muted, #57534e)"
        strokeWidth="1.4"
      />
      <line
        x1={yAxisX}
        y1={scale.pad.top}
        x2={yAxisX}
        y2={scale.pad.top + scale.plotH}
        stroke="var(--text-muted, #57534e)"
        strokeWidth="1.4"
      />

      {/* Tick labels */}
      {xt.map((t) => (
        <text
          key={`tx-${t}`}
          x={scale.sx(t)}
          y={scale.pad.top + scale.plotH + 17}
          textAnchor="middle"
          fontSize="11"
          fill="var(--text-muted, #57534e)"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {formatX(t)}
        </text>
      ))}
      {yt.map((t) => (
        <text
          key={`ty-${t}`}
          x={scale.pad.left - 8}
          y={scale.sy(t) + 4}
          textAnchor="end"
          fontSize="11"
          fill="var(--text-muted, #57534e)"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {formatY(t)}
        </text>
      ))}

      {/* Axis labels */}
      <text
        x={scale.pad.left + scale.plotW - 2}
        y={scale.pad.top + scale.plotH + 31}
        textAnchor="end"
        fontSize="11.5"
        fontWeight="600"
        fill="var(--text-muted, #57534e)"
      >
        {xLabel}
      </text>
      <text
        x={scale.pad.left + 6}
        y={scale.pad.top + 13}
        textAnchor="start"
        fontSize="11.5"
        fontWeight="600"
        fill="var(--text-muted, #57534e)"
      >
        {yLabel}
      </text>
    </g>
  );
}
