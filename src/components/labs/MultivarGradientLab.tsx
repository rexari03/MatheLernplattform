import { useCallback, useEffect, useId, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { LabContainer } from './LabContainer';
import { LabSlider, Tex, fmtFixed } from './labMath';

type MultiFnId = 'loss' | 'paraboloid';

interface MultiFnDef {
  id: MultiFnId;
  labelLatex: string;
  formulaLatex: string;
  gradLatex: string;
  xLabel: string;
  yLabel: string;
  domain: [number, number]; // symmetric square for crisp aspect ratio
  defaultStart: [number, number];
  defaultMode: 'descent' | 'ascent';
  allowAscentToggle: boolean;
  f: (x: number, y: number) => number;
  grad: (x: number, y: number) => [number, number];
  levels: number[];
  optimum: [number, number];
  optimumLabel: string;
  colorValue: (z: number) => number; // normalized [0,1] for heatmap
  note: string;
}

const MULTI_FUNCTIONS: MultiFnDef[] = [
  {
    id: 'loss',
    labelLatex: String.raw`\mathcal{L}(u,v) = u^2 + 2v^2`,
    formulaLatex: String.raw`\mathcal{L}(u,v) = u^2 + 2v^2 \quad (\text{Bsp.\ 12.4.28: Ellipsen})`,
    gradLatex: String.raw`\nabla \mathcal{L}(u,v) = \begin{pmatrix} 2u \\ 4v \end{pmatrix}`,
    xLabel: 'u',
    yLabel: 'v',
    domain: [-2.6, 2.6],
    defaultStart: [2.0, 1.4],
    defaultMode: 'descent',
    allowAscentToggle: false,
    f: (u, v) => u * u + 2 * v * v,
    grad: (u, v) => [2 * u, 4 * v],
    levels: [0.3, 0.8, 1.6, 2.8, 4.5, 6.5, 9, 12],
    optimum: [0, 0],
    optimumLabel: 'Minimum (0 | 0)',
    colorValue: (z) => 1 - Math.exp(-z / 4.2),
    note: 'Beispiel 12.4.28: Für η = 0,25 konvergiert (uₖ, vₖ) rasch nach (0, 0); für η = 0,5 oszilliert vₖ; für η = 1,0 divergiert der Gradientenabstieg!',
  },
  {
    id: 'paraboloid',
    labelLatex: String.raw`4 + x - x^2 - y^2`,
    formulaLatex: String.raw`f(x,y) = 4 + x - x^2 - y^2 = 4{,}25 - \bigl(x - 0{,}5\bigr)^2 - y^2`,
    gradLatex: String.raw`\nabla f(x,y) = \begin{pmatrix} 1 - 2x \\ -2y \end{pmatrix}`,
    xLabel: 'x',
    yLabel: 'y',
    domain: [-2.2, 2.8],
    defaultStart: [-1.4, 1.5],
    defaultMode: 'ascent',
    allowAscentToggle: true,
    f: (x, y) => 4 + x - x * x - y * y,
    grad: (x, y) => [1 - 2 * x, -2 * y],
    levels: [-2, -0.5, 1, 2, 2.8, 3.4, 3.9, 4.15],
    optimum: [0.5, 0],
    optimumLabel: 'Maximum (0,5 | 0)',
    colorValue: (z) => Math.max(0, Math.min(1, (z + 4) / 8.5)),
    note: 'Höhenlinien sind konzentrische Kreise um das globale Maximum (0,5 | 0). Der Gradient steht in jedem Punkt senkrecht auf der Höhenlinie!',
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Perceptually smooth warm/slate palette readable under overlaid dark/light vectors. */
function heatmapRgb(tRaw: number): [number, number, number] {
  const t = Math.max(0, Math.min(1, tRaw));
  // Slate blue -> sage teal -> warm sand -> terracotta tint
  if (t < 0.35) {
    const k = t / 0.35;
    return [Math.round(lerp(43, 58, k)), Math.round(lerp(76, 128, k)), Math.round(lerp(126, 120, k))];
  }
  if (t < 0.7) {
    const k = (t - 0.35) / 0.35;
    return [Math.round(lerp(58, 224, k)), Math.round(lerp(128, 212, k)), Math.round(lerp(120, 178, k))];
  }
  const k = (t - 0.7) / 0.3;
  return [Math.round(lerp(224, 214, k)), Math.round(lerp(212, 124, k)), Math.round(lerp(178, 88, k))];
}

const SVG_SIZE = 500;

export function MultivarGradientLab() {
  const arrowGradId = useId();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const [fnId, setFnId] = useState<MultiFnId>('loss');
  const [startPt, setStartPt] = useState<[number, number]>([2.0, 1.4]);
  const [eta, setEta] = useState(0.25);
  const [steps, setSteps] = useState(8);
  const [mode, setMode] = useState<'descent' | 'ascent'>('descent');

  const fnDef = MULTI_FUNCTIONS.find((f) => f.id === fnId) ?? MULTI_FUNCTIONS[0];
  const [dMin, dMax] = fnDef.domain;
  const span = dMax - dMin;

  const sx = useCallback((x: number) => ((x - dMin) / span) * SVG_SIZE, [dMin, span]);
  const sy = useCallback((y: number) => ((dMax - y) / span) * SVG_SIZE, [dMax, span]);

  // Draw crisp heatmap on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const size = 240;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = ctx.createImageData(size, size);
    const data = img.data;
    for (let py = 0; py < size; py++) {
      const y = dMax - (py / (size - 1)) * span;
      for (let px = 0; px < size; px++) {
        const x = dMin + (px / (size - 1)) * span;
        const z = fnDef.f(x, y);
        const [r, g, b] = heatmapRgb(fnDef.colorValue(z));
        const idx = (py * size + px) * 4;
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [fnDef, dMin, dMax, span]);

  const [x0, y0] = startPt;
  const f0 = fnDef.f(x0, y0);
  const [gx0, gy0] = fnDef.grad(x0, y0);
  const gNorm0 = Math.hypot(gx0, gy0);

  // Compute gradient iteration path
  const trajectory = useMemo(() => {
    const sign = mode === 'ascent' ? 1 : -1;
    const pts: Array<{ k: number; x: number; y: number; z: number; gNorm: number; escaped: boolean }> = [];
    let x = x0;
    let y = y0;
    for (let k = 0; k <= steps; k++) {
      const [gx, gy] = fnDef.grad(x, y);
      const z = fnDef.f(x, y);
      const gNorm = Math.hypot(gx, gy);
      const escaped = !Number.isFinite(x) || !Number.isFinite(y) || Math.abs(x) > 1e4 || Math.abs(y) > 1e4;
      pts.push({ k, x, y, z, gNorm, escaped });
      if (escaped || k === steps) break;
      x = x + sign * eta * gx;
      y = y + sign * eta * gy;
    }
    return pts;
  }, [fnDef, x0, y0, eta, steps, mode]);

  const diverged =
    trajectory.length > 2 &&
    (trajectory[trajectory.length - 1].escaped ||
      trajectory[trajectory.length - 1].gNorm > trajectory[0].gNorm * 2.5 + 1);

  // Exact vector contour shapes (circles for paraboloid, ellipses for loss)
  const contourElements = useMemo(() => {
    if (fnDef.id === 'loss') {
      return fnDef.levels.map((lv) => ({
        key: lv,
        rx: (Math.sqrt(lv) / span) * SVG_SIZE,
        ry: (Math.sqrt(lv / 2) / span) * SVG_SIZE,
        cx: sx(0),
        cy: sy(0),
      }));
    }
    // f(x,y) = 4.25 - (x - 0.5)^2 - y^2 = lv  => r = sqrt(4.25 - lv)
    return fnDef.levels
      .filter((lv) => lv < 4.25)
      .map((lv) => {
        const r = Math.sqrt(4.25 - lv);
        const rPx = (r / span) * SVG_SIZE;
        return { key: lv, rx: rPx, ry: rPx, cx: sx(0.5), cy: sy(0) };
      });
  }, [fnDef, span, sx, sy]);

  // Level-curve tangent line at (x0, y0) perpendicular to gradient
  const tangentLine = useMemo(() => {
    if (gNorm0 < 1e-6) return null;
    const tx = -gy0 / gNorm0;
    const ty = gx0 / gNorm0;
    const halfLen = 1.4;
    return {
      x1: sx(x0 - tx * halfLen),
      y1: sy(y0 - ty * halfLen),
      x2: sx(x0 + tx * halfLen),
      y2: sy(y0 + ty * halfLen),
    };
  }, [x0, y0, gx0, gy0, gNorm0, sx, sy]);

  // Scaled gradient arrow so it stays legible everywhere
  const gradArrow = useMemo(() => {
    if (gNorm0 < 1e-6) return null;
    const maxLenWorld = 1.25;
    const displayLen = Math.min(maxLenWorld, gNorm0 * 0.28);
    const ux = gx0 / gNorm0;
    const uy = gy0 / gNorm0;
    return {
      x1: sx(x0),
      y1: sy(y0),
      x2: sx(x0 + ux * displayLen),
      y2: sy(y0 + uy * displayLen),
    };
  }, [x0, y0, gx0, gy0, gNorm0, sx, sy]);

  const updatePointFromEvent = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = Math.max(0.02, Math.min(0.98, (e.clientX - rect.left) / rect.width));
    const ry = Math.max(0.02, Math.min(0.98, (e.clientY - rect.top) / rect.height));
    const x = Number((dMin + rx * span).toFixed(2));
    const y = Number((dMax - ry * span).toFixed(2));
    setStartPt([x, y]);
  };

  const handleSelectFn = (id: MultiFnId) => {
    const next = MULTI_FUNCTIONS.find((f) => f.id === id) ?? MULTI_FUNCTIONS[0];
    setFnId(id);
    setStartPt(next.defaultStart);
    setMode(next.defaultMode);
    setEta(0.25);
  };

  const handleReset = () => {
    setFnId('loss');
    setStartPt([2.0, 1.4]);
    setEta(0.25);
    setSteps(8);
    setMode('descent');
  };

  const pathD = trajectory
    .filter((p) => !p.escaped)
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${sx(p.x).toFixed(2)} ${sy(p.y).toFixed(2)}`)
    .join(' ');

  return (
    <LabContainer
      eyebrow="Kapitel 12 · Mehrdimensionale Analysis"
      title="Gradient & Höhenlinien"
      subtitle="Klicke oder ziehe auf der Höhenkarte, um den Startpunkt x₀ zu setzen, und beobachte Gradientenabstieg / -aufstieg."
      onReset={handleReset}
    >
      <div className="math-lab-pills" role="group" aria-label="Funktion wählen">
        {MULTI_FUNCTIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="math-lab-pill"
            aria-pressed={item.id === fnId}
            onClick={() => handleSelectFn(item.id)}
          >
            <Tex math={item.labelLatex} />
          </button>
        ))}
      </div>

      <div className="math-lab-formula-box">
        <Tex math={String.raw`${fnDef.formulaLatex}, \qquad ${fnDef.gradLatex}`} display />
      </div>

      <div className="math-lab-controls">
        <LabSlider
          label={<>Lernrate <Tex math="\eta" /></>}
          value={eta}
          min={0.05}
          max={1.1}
          step={0.01}
          tone={diverged ? 'accent' : 'success'}
          valueText={fmtFixed(eta, 2)}
          onChange={setEta}
          hint={
            <span style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.2rem' }}>
              <button
                type="button"
                className="math-lab-btn"
                style={{ padding: '0.18rem 0.5rem', fontSize: '0.73rem' }}
                onClick={() => setEta(0.25)}
              >
                η = 0,25 (konvergiert)
              </button>
              <button
                type="button"
                className="math-lab-btn"
                style={{ padding: '0.18rem 0.5rem', fontSize: '0.73rem' }}
                onClick={() => setEta(1.0)}
              >
                η = 1,0 (divergiert!)
              </button>
            </span>
          }
        />
        <LabSlider
          label="Anzahl Schritte"
          value={steps}
          min={0}
          max={15}
          step={1}
          valueText={`${steps}`}
          onChange={setSteps}
        />
        {fnDef.allowAscentToggle ? (
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>Richtung</span>
            <div className="math-lab-tabs">
              <button
                type="button"
                className="math-lab-tab"
                aria-selected={mode === 'ascent'}
                onClick={() => setMode('ascent')}
              >
                Aufstieg (+η∇f)
              </button>
              <button
                type="button"
                className="math-lab-tab"
                aria-selected={mode === 'descent'}
                onClick={() => setMode('descent')}
              >
                Abstieg (−η∇f)
              </button>
            </div>
          </div>
        ) : null}
      </div>

      <div className="math-lab-multivar-layout">
        <div className="math-lab-plot-wrap">
          <div className="math-lab-plot-caption">
            <span>Interaktive Höhenkarte (Klicken/Ziehen für x₀)</span>
            <span>{fnDef.optimumLabel}</span>
          </div>
          <div
            ref={stageRef}
            className="math-lab-canvas-stage"
            role="application"
            aria-label="Interaktive Höhenlinienkarte — Klicke oder ziehe, um den Startpunkt x0 zu wählen"
            onPointerDown={(e) => {
              draggingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              updatePointFromEvent(e);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              updatePointFromEvent(e);
            }}
            onPointerUp={(e) => {
              draggingRef.current = false;
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
              }
            }}
          >
            <canvas ref={canvasRef} />
            <svg viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`} role="img" aria-label="Höhenlinien, Gradient und Iterationspfad">
              <defs>
                <marker id={arrowGradId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a5f" />
                </marker>
              </defs>

              {/* Coordinate axes */}
              <line x1={0} y1={sy(0)} x2={SVG_SIZE} y2={sy(0)} stroke="rgba(255,255,255,0.55)" strokeWidth="1" />
              <line x1={sx(0)} y1={0} x2={sx(0)} y2={SVG_SIZE} stroke="rgba(255,255,255,0.55)" strokeWidth="1" />
              <text x={SVG_SIZE - 10} y={sy(0) - 6} textAnchor="end" fontSize="13" fontWeight="700" fill="#1c1917">{fnDef.xLabel}</text>
              <text x={sx(0) + 8} y={18} textAnchor="start" fontSize="13" fontWeight="700" fill="#1c1917">{fnDef.yLabel}</text>

              {/* Level curves */}
              {contourElements.map((c) => (
                <ellipse
                  key={c.key}
                  cx={c.cx}
                  cy={c.cy}
                  rx={c.rx}
                  ry={c.ry}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.7)"
                  strokeWidth="1.25"
                />
              ))}

              {/* Optimum marker */}
              <circle
                cx={sx(fnDef.optimum[0])}
                cy={sy(fnDef.optimum[1])}
                r="5.5"
                fill="#2a7b5f"
                stroke="#ffffff"
                strokeWidth="2"
              />

              {/* Level-curve tangent dashed line */}
              {tangentLine ? (
                <line
                  x1={tangentLine.x1}
                  y1={tangentLine.y1}
                  x2={tangentLine.x2}
                  y2={tangentLine.y2}
                  stroke="#1c1917"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  strokeOpacity="0.8"
                />
              ) : null}

              {/* Gradient step path */}
              {pathD ? (
                <path
                  d={pathD}
                  fill="none"
                  stroke="#c83200"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
              ) : null}

              {/* Trajectory points */}
              {trajectory.slice(1).map((p) =>
                p.escaped ? null : (
                  <circle
                    key={p.k}
                    cx={sx(p.x)}
                    cy={sy(p.y)}
                    r="3.8"
                    fill="#c83200"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                  />
                ),
              )}

              {/* Gradient vector at x0 */}
              {gradArrow ? (
                <line
                  x1={gradArrow.x1}
                  y1={gradArrow.y1}
                  x2={gradArrow.x2}
                  y2={gradArrow.y2}
                  stroke="#1e3a5f"
                  strokeWidth="3"
                  markerEnd={`url(#${arrowGradId})`}
                />
              ) : null}

              {/* Start point x0 */}
              <circle
                cx={sx(x0)}
                cy={sy(y0)}
                r="6.5"
                fill="#ffffff"
                stroke="#1e3a5f"
                strokeWidth="2.8"
              />
            </svg>
          </div>
          <div className="math-lab-legend">
            <span className="math-lab-legend-item">
              <span className="math-lab-swatch-line" style={{ background: '#1e3a5f' }} />
              Gradient ∇f(x₀)
            </span>
            <span className="math-lab-legend-item">
              <span className="math-lab-swatch-line" style={{ background: '#c83200' }} />
              Pfad ({mode === 'ascent' ? '+η∇f' : '−η∇f'})
            </span>
            <span className="math-lab-legend-item">
              <span className="math-lab-swatch" style={{ background: '#2a7b5f' }} />
              Optimum
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', minWidth: 0 }}>
          <div className="math-lab-status" data-tone={diverged ? 'accent' : 'success'}>
            {diverged
              ? 'Verfahren divergiert / oszilliert! Verkleinere η (z. B. auf 0,25).'
              : mode === 'ascent'
                ? 'Gradientenaufstieg läuft stabil in Richtung Maximum.'
                : 'Gradientenabstieg konvergiert stabil in Richtung Minimum.'}
          </div>

          <div className="math-lab-metrics">
            <div className="math-lab-metric">
              <span className="math-lab-metric-label">Startpunkt x₀</span>
              <span className="math-lab-metric-value">({fmtFixed(x0, 2)} | {fmtFixed(y0, 2)})</span>
            </div>
            <div className="math-lab-metric">
              <span className="math-lab-metric-label">Wert am Start</span>
              <span className="math-lab-metric-value">{fmtFixed(f0, 3)}</span>
            </div>
            <div className="math-lab-metric" data-tone="def">
              <span className="math-lab-metric-label">Gradient ∇f(x₀)</span>
              <span className="math-lab-metric-value">({fmtFixed(gx0, 2)} | {fmtFixed(gy0, 2)})</span>
            </div>
            <div className="math-lab-metric">
              <span className="math-lab-metric-label">Norm ‖∇f(x₀)‖₂</span>
              <span className="math-lab-metric-value">{fmtFixed(gNorm0, 3)}</span>
            </div>
          </div>

          <div className="math-lab-table-wrap" style={{ maxHeight: '280px', overflowX: 'auto', overflowY: 'auto' }}>
            <table className="math-lab-table math-lab-table-compact">
              <thead>
                <tr>
                  <th>k</th>
                  <th>({fnDef.xLabel}ₖ | {fnDef.yLabel}ₖ)</th>
                  <th>Wert</th>
                  <th>‖∇‖₂</th>
                </tr>
              </thead>
              <tbody>
                {trajectory.map((p) => (
                  <tr key={p.k}>
                    <td>{p.k}</td>
                    <td>{p.escaped ? 'overflow' : `(${fmtFixed(p.x, 3)} | ${fmtFixed(p.y, 3)})`}</td>
                    <td>{p.escaped ? '∞' : fmtFixed(p.z, 3)}</td>
                    <td>{p.escaped ? '∞' : fmtFixed(p.gNorm, 3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="math-lab-note">{fnDef.note}</p>
        </div>
      </div>
    </LabContainer>
  );
}
