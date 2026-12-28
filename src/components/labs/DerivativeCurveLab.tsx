import { useId, useMemo, useState } from 'react';
import { LabContainer } from './LabContainer';
import { LabSlider, SvgAxes, Tex, buildFunctionPath, createPlotScale, fmtFixed } from './labMath';

type DerivFnId = 'cubic' | 'quartic' | 'abs' | 'saddle';

interface SpecialPoint {
  x: number;
  y: number;
  kind: 'max' | 'min' | 'saddle' | 'inflection' | 'nondiff';
  label: string;
}

interface DerivFnDef {
  id: DerivFnId;
  labelLatex: string;
  formulaLatex: string;
  xRange: [number, number];
  yRange: [number, number];
  defaultX0: number;
  f: (x: number) => number;
  df: (x: number) => number; // NaN if non-differentiable
  d2f: (x: number) => number; // NaN if non-differentiable
  isDiffAt: (x: number) => boolean;
  specialPoints: SpecialPoint[];
  note: string;
}

/** Find real root of p(x) = x^3 - 3x^2 + 5x + 1 = 0 via Newton. */
const SADDLE_INFLECTION_X = (() => {
  let x = -0.18;
  for (let i = 0; i < 12; i++) {
    const p = x * x * x - 3 * x * x + 5 * x + 1;
    const dp = 3 * x * x - 6 * x + 5;
    x -= p / dp;
  }
  return x;
})();

const expOverQuad = (x: number) => Math.exp(x) / (x * x + 1);
const expOverQuadDf = (x: number) => {
  const d = x * x + 1;
  return (Math.exp(x) * (x - 1) * (x - 1)) / (d * d);
};
const expOverQuadD2f = (x: number) => {
  const d = x * x + 1;
  return (Math.exp(x) * (x - 1) * (x * x * x - 3 * x * x + 5 * x + 1)) / (d * d * d);
};

const DERIV_FUNCTIONS: DerivFnDef[] = [
  {
    id: 'cubic',
    labelLatex: 'x^3 - 3x',
    formulaLatex: String.raw`f(x) = x^3 - 3x, \quad f'(x) = 3x^2 - 3, \quad f''(x) = 6x`,
    xRange: [-2.6, 2.6],
    yRange: [-5.5, 5.5],
    defaultX0: 0.4,
    f: (x) => x * x * x - 3 * x,
    df: (x) => 3 * x * x - 3,
    d2f: (x) => 6 * x,
    isDiffAt: () => true,
    specialPoints: [
      { x: -1, y: 2, kind: 'max', label: 'Lok. Max (−1 | 2)' },
      { x: 1, y: -2, kind: 'min', label: 'Lok. Min (1 | −2)' },
      { x: 0, y: 0, kind: 'inflection', label: 'WP (0 | 0)' },
    ],
    note: 'Klassisches Polynom mit lokalem Maximum, lokalem Minimum und Wendepunkt im Ursprung.',
  },
  {
    id: 'quartic',
    labelLatex: 'x^4 - 4x^2 + 2',
    formulaLatex: String.raw`f(x) = x^4 - 4x^2 + 2, \quad f'(x) = 4x^3 - 8x, \quad f''(x) = 12x^2 - 8`,
    xRange: [-2.5, 2.5],
    yRange: [-5.5, 6.5],
    defaultX0: 0.8,
    f: (x) => Math.pow(x, 4) - 4 * x * x + 2,
    df: (x) => 4 * Math.pow(x, 3) - 8 * x,
    d2f: (x) => 12 * x * x - 8,
    isDiffAt: () => true,
    specialPoints: [
      { x: -Math.SQRT2, y: -2, kind: 'min', label: 'Min (−√2 | −2)' },
      { x: 0, y: 2, kind: 'max', label: 'Lok. Max (0 | 2)' },
      { x: Math.SQRT2, y: -2, kind: 'min', label: 'Min (√2 | −2)' },
      { x: -Math.sqrt(2 / 3), y: -2 / 9, kind: 'inflection', label: 'WP (−√⅔)' },
      { x: Math.sqrt(2 / 3), y: -2 / 9, kind: 'inflection', label: 'WP (√⅔)' },
    ],
    note: 'Symmetrisches Polynom 4. Grades mit zwei globalen Minima, einem lokalen Maximum und zwei Wendepunkten.',
  },
  {
    id: 'abs',
    labelLatex: '|x|',
    formulaLatex: String.raw`f(x) = |x|, \quad f'(x) = \operatorname{sgn}(x)\;(x \neq 0)`,
    xRange: [-2.6, 2.6],
    yRange: [-1.8, 3.2],
    defaultX0: 0,
    f: (x) => Math.abs(x),
    df: (x) => (Math.abs(x) < 1e-9 ? Number.NaN : x > 0 ? 1 : -1),
    d2f: (x) => (Math.abs(x) < 1e-9 ? Number.NaN : 0),
    isDiffAt: (x) => Math.abs(x) >= 1e-9,
    specialPoints: [
      { x: 0, y: 0, kind: 'nondiff', label: 'Min, nicht diff’bar (0 | 0)' },
    ],
    note: 'Klausurklassiker: Stetig in x = 0, aber dort nicht differenzierbar (f′₋(0) = −1 ≠ +1 = f′₊(0)).',
  },
  {
    id: 'saddle',
    labelLatex: String.raw`\tfrac{e^x}{x^2+1}`,
    formulaLatex: String.raw`f(x) = \frac{e^x}{x^2 + 1}, \quad f'(x) = \frac{e^x (x-1)^2}{(x^2 + 1)^2} \ge 0`,
    xRange: [-1.8, 2.5],
    yRange: [-0.8, 3.4],
    defaultX0: 1.0,
    f: expOverQuad,
    df: expOverQuadDf,
    d2f: expOverQuadD2f,
    isDiffAt: () => true,
    specialPoints: [
      { x: 1, y: Math.E / 2, kind: 'saddle', label: 'Sattelpunkt (1 | e/2)' },
      { x: SADDLE_INFLECTION_X, y: expOverQuad(SADDLE_INFLECTION_X), kind: 'inflection', label: `WP (${fmtFixed(SADDLE_INFLECTION_X, 2)})` },
    ],
    note: 'Achtung Klausurfalle! Bei x = 1 gilt f′(1) = 0 und f″(1) = 0 — aber kein Extremum, sondern ein Sattelpunkt, da f′ überall ≥ 0!',
  },
];

export function DerivativeCurveLab() {
  const clipId = useId();
  const [fnId, setFnId] = useState<DerivFnId>('cubic');
  const [x0, setX0] = useState(0.4);
  const [h, setH] = useState(0.9);
  const [showDf, setShowDf] = useState(true);
  const [showD2f, setShowD2f] = useState(false);

  const fnDef = DERIV_FUNCTIONS.find((f) => f.id === fnId) ?? DERIV_FUNCTIONS[0];
  const safeH = Math.abs(h) < 0.01 ? 0 : h;

  const scale = useMemo(
    () =>
      createPlotScale(fnDef.xRange[0], fnDef.xRange[1], fnDef.yRange[0], fnDef.yRange[1], 680, 380, {
        top: 22,
        right: 22,
        bottom: 40,
        left: 52,
      }),
    [fnDef],
  );

  const fx0 = fnDef.f(x0);
  const x1 = x0 + safeH;
  const fx1 = fnDef.f(x1);
  const diffAtX0 = fnDef.isDiffAt(x0);
  const dfx0 = diffAtX0 ? fnDef.df(x0) : Number.NaN;
  const d2fx0 = diffAtX0 ? fnDef.d2f(x0) : Number.NaN;
  const secantSlope = safeH !== 0 ? (fx1 - fx0) / safeH : Number.NaN;

  const paths = useMemo(() => {
    const fPath = buildFunctionPath(fnDef.f, scale, 420);
    const dfPath =
      fnDef.id === 'abs'
        ? `${buildFunctionPath(fnDef.df, scale, 160, { xStart: fnDef.xRange[0], xEnd: -0.01 })} ${buildFunctionPath(fnDef.df, scale, 160, { xStart: 0.01, xEnd: fnDef.xRange[1] })}`
        : buildFunctionPath(fnDef.df, scale, 360);
    const d2fPath =
      fnDef.id === 'abs'
        ? `${buildFunctionPath(fnDef.d2f, scale, 80, { xStart: fnDef.xRange[0], xEnd: -0.01 })} ${buildFunctionPath(fnDef.d2f, scale, 80, { xStart: 0.01, xEnd: fnDef.xRange[1] })}`
        : buildFunctionPath(fnDef.d2f, scale, 360);

    const tangentLine =
      diffAtX0 && Number.isFinite(dfx0)
        ? {
            x1: fnDef.xRange[0],
            y1: fx0 + dfx0 * (fnDef.xRange[0] - x0),
            x2: fnDef.xRange[1],
            y2: fx0 + dfx0 * (fnDef.xRange[1] - x0),
          }
        : null;

    const secantLine =
      safeH !== 0 && Number.isFinite(secantSlope)
        ? {
            x1: fnDef.xRange[0],
            y1: fx0 + secantSlope * (fnDef.xRange[0] - x0),
            x2: fnDef.xRange[1],
            y2: fx0 + secantSlope * (fnDef.xRange[1] - x0),
          }
        : null;

    return { fPath, dfPath, d2fPath, tangentLine, secantLine };
  }, [fnDef, scale, diffAtX0, dfx0, fx0, x0, safeH, secantSlope]);

  const monotony = !diffAtX0
    ? 'Knickstelle (links fallend, rechts steigend)'
    : Math.abs(dfx0) < 1e-3
      ? 'waagerechte Tangente (f′ = 0)'
      : dfx0 > 0
        ? 'streng steigend (f′ > 0)'
        : 'streng fallend (f′ < 0)';

  const curvature = !diffAtX0
    ? 'nicht definiert'
    : Math.abs(d2fx0) < 1e-3
      ? 'Wendestelle / gerade (f″ = 0)'
      : d2fx0 > 0
        ? 'linksgekrümmt / konvex (f″ > 0)'
        : 'rechtsgekrümmt / konkav (f″ < 0)';

  const handleSelectFn = (id: DerivFnId) => {
    const next = DERIV_FUNCTIONS.find((f) => f.id === id) ?? DERIV_FUNCTIONS[0];
    setFnId(id);
    setX0(next.defaultX0);
    setH(0.8);
  };

  const handleReset = () => {
    setFnId('cubic');
    setX0(0.4);
    setH(0.9);
    setShowDf(true);
    setShowD2f(false);
  };

  return (
    <LabContainer
      eyebrow="Kapitel 7 & 8 · Differentialrechnung & Kurvendiskussion"
      title="Ableitung & Kurvendiskussion"
      subtitle="Vergleiche Sekanten- und Tangentensteigung, blende f′ und f″ ein und untersuche Extrema, Sattel- und Wendepunkte."
      onReset={handleReset}
    >
      <div className="math-lab-pills" role="group" aria-label="Funktion wählen">
        {DERIV_FUNCTIONS.map((item) => (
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
        <Tex math={fnDef.formulaLatex} display />
      </div>

      <div className="math-lab-controls">
        <LabSlider
          label={<>Entwicklungsstelle <Tex math="x_0" /></>}
          value={x0}
          min={fnDef.xRange[0] + 0.2}
          max={fnDef.xRange[1] - 0.2}
          step={0.05}
          valueText={fmtFixed(x0, 2)}
          onChange={(v) => setX0(Math.abs(v) < 0.02 ? 0 : Number(v.toFixed(2)))}
        />
        <LabSlider
          label={<>Schrittweite <Tex math="h" /></>}
          value={h}
          min={-2.0}
          max={2.0}
          step={0.05}
          tone="accent"
          valueText={safeH === 0 ? '0 (Grenzwert)' : fmtFixed(safeH, 2)}
          onChange={(v) => setH(Math.abs(v) < 0.02 ? 0 : Number(v.toFixed(2)))}
          hint={
            <button
              type="button"
              className="math-lab-btn"
              style={{ marginTop: '0.2rem', padding: '0.2rem 0.55rem', fontSize: '0.74rem' }}
              onClick={() => setH(0.05)}
            >
              h → 0 (0,05)
            </button>
          }
        />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '0.55rem' }}>
          <label className="math-lab-toggle">
            <input type="checkbox" checked={showDf} onChange={(e) => setShowDf(e.target.checked)} />
            <span>Erste Ableitung <Tex math="f'(x)" /> anzeigen</span>
          </label>
          <label className="math-lab-toggle">
            <input type="checkbox" checked={showD2f} onChange={(e) => setShowD2f(e.target.checked)} />
            <span>Zweite Ableitung <Tex math="f''(x)" /> anzeigen</span>
          </label>
        </div>
      </div>

      {!diffAtX0 ? (
        <div className="math-lab-status" data-tone="accent">
          Nicht differenzierbar in x₀ = 0! Linksseitige Ableitung f′₋(0) = −1, rechtsseitige f′₊(0) = +1 — es existiert keine eindeutige Tangente.
        </div>
      ) : null}

      <div className="math-lab-plot-wrap">
        <svg
          className="math-lab-svg"
          viewBox={`0 0 ${scale.width} ${scale.height}`}
          role="img"
          aria-label={`Kurvendiskussion für ${fnDef.id} mit Sekante und Tangente bei x0 gleich ${fmtFixed(x0, 2)}`}
        >
          <SvgAxes scale={scale} xLabel="x" yLabel="y" clipId={clipId} />
          <g clipPath={`url(#${clipId})`}>
            {/* f''(x) */}
            {showD2f && paths.d2fPath ? (
              <path
                d={paths.d2fPath}
                fill="none"
                stroke="var(--text-muted, #57534e)"
                strokeWidth="1.6"
                strokeDasharray="4 4"
                strokeOpacity="0.85"
              />
            ) : null}

            {/* f'(x) */}
            {showDf && paths.dfPath ? (
              <path
                d={paths.dfPath}
                fill="none"
                stroke="var(--success, #2a7b5f)"
                strokeWidth="1.8"
                strokeDasharray="7 4"
              />
            ) : null}

            {/* Tangent line */}
            {paths.tangentLine ? (
              <line
                x1={scale.sx(paths.tangentLine.x1)}
                y1={scale.sy(paths.tangentLine.y1)}
                x2={scale.sx(paths.tangentLine.x2)}
                y2={scale.sy(paths.tangentLine.y2)}
                stroke="var(--def, #2b4c7e)"
                strokeWidth="2"
              />
            ) : null}

            {/* Secant line */}
            {paths.secantLine ? (
              <line
                x1={scale.sx(paths.secantLine.x1)}
                y1={scale.sy(paths.secantLine.y1)}
                x2={scale.sx(paths.secantLine.x2)}
                y2={scale.sy(paths.secantLine.y2)}
                stroke="var(--accent, #c83200)"
                strokeWidth="1.8"
                strokeDasharray="5 3"
              />
            ) : null}

            {/* Function curve f(x) */}
            <path d={paths.fPath} fill="none" stroke="var(--text, #1c1917)" strokeWidth="2.4" />

            {/* Special points (extrema / saddle / inflection) */}
            {fnDef.specialPoints.map((pt) => {
              const fill =
                pt.kind === 'max' || pt.kind === 'min'
                  ? 'var(--success, #2a7b5f)'
                  : pt.kind === 'saddle' || pt.kind === 'nondiff'
                    ? 'var(--accent, #c83200)'
                    : 'var(--def, #2b4c7e)';
              return (
                <g key={pt.label}>
                  <circle
                    cx={scale.sx(pt.x)}
                    cy={scale.sy(pt.y)}
                    r="4.5"
                    fill={fill}
                    stroke="var(--surface, #ffffff)"
                    strokeWidth="1.4"
                  >
                    <title>{pt.label}</title>
                  </circle>
                </g>
              );
            })}

            {/* Secant triangle */}
            {safeH !== 0 ? (
              <g>
                <line
                  x1={scale.sx(x0)}
                  y1={scale.sy(fx0)}
                  x2={scale.sx(x1)}
                  y2={scale.sy(fx0)}
                  stroke="var(--accent, #c83200)"
                  strokeWidth="1.2"
                  strokeOpacity="0.6"
                  strokeDasharray="3 3"
                />
                <line
                  x1={scale.sx(x1)}
                  y1={scale.sy(fx0)}
                  x2={scale.sx(x1)}
                  y2={scale.sy(fx1)}
                  stroke="var(--accent, #c83200)"
                  strokeWidth="1.2"
                  strokeOpacity="0.6"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={scale.sx(x1)}
                  cy={scale.sy(fx1)}
                  r="4.8"
                  fill="var(--accent, #c83200)"
                  stroke="var(--surface, #ffffff)"
                  strokeWidth="1.5"
                />
              </g>
            ) : null}

            {/* Active point (x0, f(x0)) */}
            <circle
              cx={scale.sx(x0)}
              cy={scale.sy(fx0)}
              r="5.6"
              fill="var(--def, #2b4c7e)"
              stroke="var(--surface, #ffffff)"
              strokeWidth="1.8"
            />
          </g>
        </svg>

        <div className="math-lab-legend">
          <span className="math-lab-legend-item">
            <span className="math-lab-swatch-line" style={{ background: 'var(--text, #1c1917)' }} />
            f(x)
          </span>
          <span className="math-lab-legend-item">
            <span className="math-lab-swatch-line" style={{ background: 'var(--def, #2b4c7e)' }} />
            Tangente bei x₀
          </span>
          <span className="math-lab-legend-item">
            <span className="math-lab-swatch-line" style={{ background: 'var(--accent, #c83200)' }} />
            Sekante (x₀, x₀+h)
          </span>
          {showDf ? (
            <span className="math-lab-legend-item">
              <span className="math-lab-swatch-line" style={{ background: 'var(--success, #2a7b5f)' }} />
              f′(x)
            </span>
          ) : null}
          {showD2f ? (
            <span className="math-lab-legend-item">
              <span className="math-lab-swatch-line" style={{ background: 'var(--text-muted, #57534e)' }} />
              f″(x)
            </span>
          ) : null}
        </div>
      </div>

      <div className="math-lab-metrics">
        <div className="math-lab-metric">
          <span className="math-lab-metric-label">Funktionswert f(x₀)</span>
          <span className="math-lab-metric-value">{fmtFixed(fx0, 4)}</span>
        </div>
        <div className="math-lab-metric" data-tone="accent">
          <span className="math-lab-metric-label">Differenzenquotient</span>
          <span className="math-lab-metric-value">
            {safeH === 0 ? 'h = 0' : fmtFixed(secantSlope, 4)}
          </span>
        </div>
        <div className="math-lab-metric" data-tone={diffAtX0 ? 'def' : 'accent'}>
          <span className="math-lab-metric-label">Ableitung f′(x₀)</span>
          <span className="math-lab-metric-value">
            {diffAtX0 ? fmtFixed(dfx0, 4) : 'nicht diff’bar'}
          </span>
        </div>
        <div className="math-lab-metric">
          <span className="math-lab-metric-label">2. Ableitung f″(x₀)</span>
          <span className="math-lab-metric-value">
            {diffAtX0 ? fmtFixed(d2fx0, 4) : '—'}
          </span>
        </div>
      </div>

      <div className="math-lab-table-wrap">
        <table className="math-lab-table">
          <thead>
            <tr>
              <th>Eigenschaft bei x₀ = {fmtFixed(x0, 2)}</th>
              <th>Befund</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ textAlign: 'left', fontFamily: 'inherit' }}>Monotonie</td>
              <td style={{ textAlign: 'left', fontFamily: 'inherit' }}>{monotony}</td>
            </tr>
            <tr>
              <td style={{ textAlign: 'left', fontFamily: 'inherit' }}>Krümmung</td>
              <td style={{ textAlign: 'left', fontFamily: 'inherit' }}>{curvature}</td>
            </tr>
            <tr>
              <td style={{ textAlign: 'left', fontFamily: 'inherit' }}>Markierte Punkte</td>
              <td style={{ textAlign: 'left', fontFamily: 'inherit' }}>
                {fnDef.specialPoints.map((p) => p.label).join(' · ')}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="math-lab-note">{fnDef.note}</p>
    </LabContainer>
  );
}
