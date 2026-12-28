import { useId, useMemo, useState } from 'react';
import { LabContainer } from './LabContainer';
import { LabSlider, SvgAxes, Tex, buildFunctionPath, createPlotScale, fmt, fmtFixed } from './labMath';

type NewtonFnId = 'cos-x' | 'sqrt2' | 'cubic';
type TaylorFnId = 'sin' | 'exp' | 'log1p' | 'sqrt';

interface NewtonFnDef {
  id: NewtonFnId;
  labelLatex: string;
  formulaLatex: string;
  xRange: [number, number];
  yRange: [number, number];
  defaultX0: number;
  x0Range: [number, number];
  f: (x: number) => number;
  df: (x: number) => number;
  root: (x: number) => number;
  rootLabel: string;
}

const COS_X_ROOT = 0.7390851332151607;
const CUBIC_ROOT = 1.5213797068045676;

const NEWTON_FUNCTIONS: NewtonFnDef[] = [
  {
    id: 'cos-x',
    labelLatex: String.raw`\cos x - x`,
    formulaLatex: String.raw`f(x) = \cos x - x, \quad f'(x) = -\sin x - 1`,
    xRange: [-1.0, 2.6],
    yRange: [-2.4, 2.2],
    defaultX0: 2.0,
    x0Range: [-0.8, 2.4],
    f: (x) => Math.cos(x) - x,
    df: (x) => -Math.sin(x) - 1,
    root: () => COS_X_ROOT,
    rootLabel: 'r ≈ 0,739085',
  },
  {
    id: 'sqrt2',
    labelLatex: 'x^2 - 2',
    formulaLatex: String.raw`f(x) = x^2 - 2 \;\;(\text{Heron } \sqrt{2}), \quad f'(x) = 2x`,
    xRange: [-2.8, 3.2],
    yRange: [-2.8, 6.8],
    defaultX0: 2.6,
    x0Range: [-2.6, 3.0],
    f: (x) => x * x - 2,
    df: (x) => 2 * x,
    root: (x) => (x < 0 ? -Math.SQRT2 : Math.SQRT2),
    rootLabel: 'r = ±√2 ≈ ±1,414214',
  },
  {
    id: 'cubic',
    labelLatex: 'x^3 - x - 2',
    formulaLatex: String.raw`f(x) = x^3 - x - 2, \quad f'(x) = 3x^2 - 1`,
    xRange: [-1.6, 2.8],
    yRange: [-4.5, 10.0],
    defaultX0: 2.5,
    x0Range: [-1.2, 2.6],
    f: (x) => x * x * x - x - 2,
    df: (x) => 3 * x * x - 1,
    root: () => CUBIC_ROOT,
    rootLabel: 'r ≈ 1,521380',
  },
];

interface TaylorFnDef {
  id: TaylorFnId;
  labelLatex: string;
  x0: number;
  xRange: [number, number];
  yRange: [number, number];
  evalRange: [number, number];
  defaultEvalX: number;
  f: (x: number) => number;
  coeff: (k: number) => number; // Coefficient of (x - x0)^k
  buildLatex: (n: number) => string;
}

function factorial(k: number): number {
  let res = 1;
  for (let i = 2; i <= k; i++) res *= i;
  return res;
}

function buildTaylorPolynomialLatex(n: number, fn: TaylorFnDef): string {
  const terms: string[] = [];
  for (let k = 0; k <= n; k++) {
    const c = fn.coeff(k);
    if (Math.abs(c) < 1e-12) continue;
    const sign = c < 0 ? '-' : '+';
    const absC = Math.abs(c);

    let term = '';
    if (fn.id === 'sin') {
      term = k === 1 ? 'x' : `\\frac{x^{${k}}}{${k}!}`;
    } else if (fn.id === 'exp') {
      if (k === 0) term = '1';
      else if (k === 1) term = 'x';
      else term = `\\frac{x^{${k}}}{${k}!}`;
    } else if (fn.id === 'log1p') {
      term = k === 1 ? 'x' : `\\frac{x^{${k}}}{${k}}`;
    } else {
      if (k === 0) term = '1';
      else {
        const coeffStr = Math.abs(absC - 0.5) < 1e-12 ? '\\tfrac{1}{2}' : fmt(absC, 4);
        const factor = k === 1 ? '(x-1)' : `(x-1)^{${k}}`;
        term = `${coeffStr}${factor}`;
      }
    }

    if (terms.length === 0) {
      terms.push(c < 0 ? `-${term}` : term);
    } else {
      terms.push(`${sign} ${term}`);
    }
  }
  if (terms.length === 0) return `T_{${n}}(x) = 0`;
  return `T_{${n}}(x) = ${terms.join(' ')}`;
}

const TAYLOR_FUNCTIONS: TaylorFnDef[] = [
  {
    id: 'sin',
    labelLatex: String.raw`\sin(x)\;(x_0=0)`,
    x0: 0,
    xRange: [-5.5, 5.5],
    yRange: [-2.6, 2.6],
    evalRange: [-4.5, 4.5],
    defaultEvalX: 2.2,
    f: (x) => Math.sin(x),
    coeff: (k) => (k % 2 === 0 ? 0 : (Math.pow(-1, (k - 1) / 2) / factorial(k))),
    buildLatex: (n) => buildTaylorPolynomialLatex(n, TAYLOR_FUNCTIONS[0]),
  },
  {
    id: 'exp',
    labelLatex: String.raw`e^x\;(x_0=0)`,
    x0: 0,
    xRange: [-3.2, 3.2],
    yRange: [-1.5, 10],
    evalRange: [-2.8, 2.4],
    defaultEvalX: 1.8,
    f: (x) => Math.exp(x),
    coeff: (k) => 1 / factorial(k),
    buildLatex: (n) => buildTaylorPolynomialLatex(n, TAYLOR_FUNCTIONS[1]),
  },
  {
    id: 'log1p',
    labelLatex: String.raw`\ln(1+x)\;(x_0=0)`,
    x0: 0,
    xRange: [-0.95, 2.6],
    yRange: [-3.2, 2.2],
    evalRange: [-0.8, 1.4],
    defaultEvalX: 0.85,
    f: (x) => (x > -1 ? Math.log(1 + x) : Number.NaN),
    coeff: (k) => (k === 0 ? 0 : Math.pow(-1, k - 1) / k),
    buildLatex: (n) => buildTaylorPolynomialLatex(n, TAYLOR_FUNCTIONS[2]),
  },
  {
    id: 'sqrt',
    labelLatex: String.raw`\sqrt{x}\;(x_0=1)`,
    x0: 1,
    xRange: [0, 3.2],
    yRange: [-0.5, 2.4],
    evalRange: [0.05, 2.8],
    defaultEvalX: 2.1,
    f: (x) => (x >= 0 ? Math.sqrt(x) : Number.NaN),
    coeff: (k) => {
      let c = 1;
      for (let i = 1; i <= k; i++) {
        c *= (0.5 - (i - 1)) / i;
      }
      return c;
    },
    buildLatex: (n) => buildTaylorPolynomialLatex(n, TAYLOR_FUNCTIONS[3]),
  },
];

function evalTaylor(fn: TaylorFnDef, n: number, x: number): number {
  const dx = x - fn.x0;
  let sum = 0;
  let pow = 1;
  for (let k = 0; k <= n; k++) {
    sum += fn.coeff(k) * pow;
    pow *= dx;
  }
  return sum;
}

export function NewtonTaylorLab() {
  const clipNewtId = useId();
  const clipTayId = useId();
  const [tab, setTab] = useState<'newton' | 'taylor'>('newton');

  // Newton state
  const [newtId, setNewtId] = useState<NewtonFnId>('cos-x');
  const [startX0, setStartX0] = useState(2.0);
  const [steps, setSteps] = useState(4);

  // Taylor state
  const [tayId, setTayId] = useState<TaylorFnId>('sin');
  const [degree, setDegree] = useState(5);
  const [evalX, setEvalX] = useState(2.2);

  const newtFn = NEWTON_FUNCTIONS.find((f) => f.id === newtId) ?? NEWTON_FUNCTIONS[0];
  const tayFn = TAYLOR_FUNCTIONS.find((f) => f.id === tayId) ?? TAYLOR_FUNCTIONS[0];

  const newtonData = useMemo(() => {
    const rows: Array<{
      i: number;
      xi: number;
      fx: number;
      dfx: number;
      nextX: number | null;
      err: number;
    }> = [];
    let warn: string | null = null;
    let xi = startX0;
    for (let i = 0; i <= steps; i++) {
      const fx = newtFn.f(xi);
      const dfx = newtFn.df(xi);
      const target = newtFn.root(xi);
      const err = Math.abs(xi - target);
      if (i === steps) {
        rows.push({ i, xi, fx, dfx, nextX: null, err });
        break;
      }
      if (!Number.isFinite(dfx) || Math.abs(dfx) < 1e-6) {
        rows.push({ i, xi, fx, dfx, nextX: null, err });
        warn = `Abbruch bei x_${i} = ${fmtFixed(xi, 4)}: Ableitung f′(x_${i}) ≈ 0 — Tangente ist waagerecht!`;
        break;
      }
      const nextX = xi - fx / dfx;
      if (!Number.isFinite(nextX) || Math.abs(nextX) > 1e6) {
        rows.push({ i, xi, fx, dfx, nextX: null, err });
        warn = `Iteration divergiert nach Schritt ${i}. Wähle einen Startwert näher an der Nullstelle.`;
        break;
      }
      rows.push({ i, xi, fx, dfx, nextX, err });
      xi = nextX;
    }
    return { rows, warn };
  }, [newtFn, startX0, steps]);

  const newtScale = useMemo(
    () =>
      createPlotScale(newtFn.xRange[0], newtFn.xRange[1], newtFn.yRange[0], newtFn.yRange[1], 680, 350, {
        top: 20,
        right: 20,
        bottom: 38,
        left: 52,
      }),
    [newtFn],
  );

  const tayScale = useMemo(
    () =>
      createPlotScale(tayFn.xRange[0], tayFn.xRange[1], tayFn.yRange[0], tayFn.yRange[1], 680, 360, {
        top: 20,
        right: 20,
        bottom: 38,
        left: 52,
      }),
    [tayFn],
  );

  const tayFx = tayFn.f(evalX);
  const tayTx = evalTaylor(tayFn, degree, evalX);
  const tayErr = Math.abs(tayFx - tayTx);
  const tayLatex = useMemo(() => buildTaylorPolynomialLatex(degree, tayFn), [degree, tayFn]);

  const tayPaths = useMemo(
    () => ({
      fPath: buildFunctionPath(tayFn.f, tayScale, 420),
      tnPath: buildFunctionPath((x) => evalTaylor(tayFn, degree, x), tayScale, 420),
      tPrevPath:
        degree > 0 ? buildFunctionPath((x) => evalTaylor(tayFn, degree - 1, x), tayScale, 320) : '',
    }),
    [tayFn, tayScale, degree],
  );

  const handleReset = () => {
    if (tab === 'newton') {
      setNewtId('cos-x');
      setStartX0(2.0);
      setSteps(4);
    } else {
      setTayId('sin');
      setDegree(5);
      setEvalX(2.2);
    }
  };

  return (
    <LabContainer
      eyebrow="Kapitel 7 & 8 · Approximation & Nullstellen"
      title="Newton-Verfahren & Taylor-Polynome"
      subtitle="Beobachte die quadratische Konvergenz des Newton-Verfahrens oder die lokale Güte von Taylorpolynomen Tₙ(x)."
      tabs={[
        { id: 'newton', label: 'Newton-Verfahren' },
        { id: 'taylor', label: <>Taylorpolynome <Tex math="T_n(x)" /></> },
      ]}
      activeTab={tab}
      onTabChange={(id) => setTab(id as 'newton' | 'taylor')}
      onReset={handleReset}
    >
      {tab === 'newton' ? (
        <>
          <div className="math-lab-pills" role="group" aria-label="Funktion wählen">
            {NEWTON_FUNCTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="math-lab-pill"
                aria-pressed={item.id === newtId}
                onClick={() => {
                  setNewtId(item.id);
                  setStartX0(item.defaultX0);
                }}
              >
                <Tex math={item.labelLatex} />
              </button>
            ))}
          </div>

          <div className="math-lab-formula-box">
            <Tex math={String.raw`${newtFn.formulaLatex} \qquad\Longrightarrow\qquad x_{i+1} = x_i - \frac{f(x_i)}{f'(x_i)}`} display />
          </div>

          <div className="math-lab-controls">
            <LabSlider
              label={<>Startwert <Tex math="x_0" /></>}
              value={startX0}
              min={newtFn.x0Range[0]}
              max={newtFn.x0Range[1]}
              step={0.05}
              valueText={fmtFixed(startX0, 2)}
              onChange={(v) => setStartX0(Math.abs(v) < 0.02 ? 0 : Number(v.toFixed(2)))}
            />
            <LabSlider
              label={<>Anzahl Schritte <Tex math="k" /></>}
              value={steps}
              min={1}
              max={6}
              step={1}
              tone="accent"
              valueText={`${steps}`}
              onChange={setSteps}
            />
          </div>

          {newtonData.warn ? (
            <div className="math-lab-status" data-tone="accent">{newtonData.warn}</div>
          ) : (
            <div className="math-lab-status" data-tone="success">
              Zielnullstelle {newtFn.rootLabel} · Fehler nach {newtonData.rows.length - 1} Schritten:{' '}
              {fmtFixed(newtonData.rows[newtonData.rows.length - 1]?.err ?? 0, 8)}
            </div>
          )}

          <div className="math-lab-plot-wrap">
            <svg
              className="math-lab-svg"
              viewBox={`0 0 ${newtScale.width} ${newtScale.height}`}
              role="img"
              aria-label={`Newton-Verfahren für ${newtFn.id} mit Startwert ${fmtFixed(startX0, 2)}`}
            >
              <SvgAxes scale={newtScale} xLabel="x" yLabel="f(x)" clipId={clipNewtId} />
              <g clipPath={`url(#${clipNewtId})`}>
                <path d={buildFunctionPath(newtFn.f, newtScale, 400)} fill="none" stroke="var(--text, #1c1917)" strokeWidth="2.3" />

                {newtonData.rows.map((row) => (
                  <g key={row.i}>
                    {/* Dashed vertical drop */}
                    <line
                      x1={newtScale.sx(row.xi)}
                      y1={newtScale.sy(0)}
                      x2={newtScale.sx(row.xi)}
                      y2={newtScale.sy(row.fx)}
                      stroke="var(--def, #2b4c7e)"
                      strokeWidth="1.2"
                      strokeDasharray="4 3"
                      strokeOpacity="0.7"
                    />
                    {/* Tangent line to next iterate */}
                    {row.nextX !== null ? (
                      <line
                        x1={newtScale.sx(row.xi)}
                        y1={newtScale.sy(row.fx)}
                        x2={newtScale.sx(row.nextX)}
                        y2={newtScale.sy(0)}
                        stroke="var(--accent, #c83200)"
                        strokeWidth="1.6"
                        strokeOpacity={Math.max(0.45, 1 - row.i * 0.08)}
                      />
                    ) : null}
                    {/* Point on curve */}
                    <circle
                      cx={newtScale.sx(row.xi)}
                      cy={newtScale.sy(row.fx)}
                      r="3.8"
                      fill="var(--def, #2b4c7e)"
                      stroke="var(--surface, #ffffff)"
                      strokeWidth="1"
                    />
                    {/* Point on x-axis */}
                    <circle
                      cx={newtScale.sx(row.xi)}
                      cy={newtScale.sy(0)}
                      r={row.i === 0 ? 5 : 3.6}
                      fill={row.i === newtonData.rows.length - 1 ? 'var(--success, #2a7b5f)' : 'var(--accent, #c83200)'}
                      stroke="var(--surface, #ffffff)"
                      strokeWidth="1"
                    />
                    {row.i <= 2 ? (
                      <text
                        x={newtScale.sx(row.xi)}
                        y={newtScale.sy(0) + (row.fx >= 0 ? 15 : -8)}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="700"
                        fill="var(--text, #1c1917)"
                      >
                        x{row.i}
                      </text>
                    ) : null}
                  </g>
                ))}
              </g>
            </svg>
          </div>

          <div className="math-lab-table-wrap">
            <table className="math-lab-table">
              <thead>
                <tr>
                  <th>i</th>
                  <th>xᵢ</th>
                  <th>f(xᵢ)</th>
                  <th>f′(xᵢ)</th>
                  <th>|xᵢ − r|</th>
                </tr>
              </thead>
              <tbody>
                {newtonData.rows.map((row) => (
                  <tr key={row.i}>
                    <td>{row.i}</td>
                    <td>{fmtFixed(row.xi, 7)}</td>
                    <td>{fmtFixed(row.fx, 7)}</td>
                    <td>{fmtFixed(row.dfx, 5)}</td>
                    <td>{fmtFixed(row.err, 8)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <div className="math-lab-pills" role="group" aria-label="Funktion wählen">
            {TAYLOR_FUNCTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="math-lab-pill"
                aria-pressed={item.id === tayId}
                onClick={() => {
                  setTayId(item.id);
                  setEvalX(item.defaultEvalX);
                }}
              >
                <Tex math={item.labelLatex} />
              </button>
            ))}
          </div>

          <div className="math-lab-formula-box">
            <Tex math={tayLatex} display />
          </div>

          <div className="math-lab-controls">
            <LabSlider
              label={<>Grad <Tex math="n" /></>}
              value={degree}
              min={0}
              max={11}
              step={1}
              valueText={`${degree}`}
              onChange={setDegree}
            />
            <LabSlider
              label={<>Auswertungsstelle <Tex math="x" /></>}
              value={evalX}
              min={tayFn.evalRange[0]}
              max={tayFn.evalRange[1]}
              step={0.05}
              tone="accent"
              valueText={fmtFixed(evalX, 2)}
              onChange={setEvalX}
            />
          </div>

          <div className="math-lab-plot-wrap">
            <svg
              className="math-lab-svg"
              viewBox={`0 0 ${tayScale.width} ${tayScale.height}`}
              role="img"
              aria-label={`Taylorpolynom Grad ${degree} für ${tayFn.id}`}
            >
              <SvgAxes scale={tayScale} xLabel="x" yLabel="y" clipId={clipTayId} />
              <g clipPath={`url(#${clipTayId})`}>
                {/* Previous polynomial faintly */}
                {tayPaths.tPrevPath ? (
                  <path
                    d={tayPaths.tPrevPath}
                    fill="none"
                    stroke="var(--text-muted, #57534e)"
                    strokeWidth="1.4"
                    strokeDasharray="4 4"
                    strokeOpacity="0.45"
                  />
                ) : null}

                {/* Original function f(x) */}
                <path d={tayPaths.fPath} fill="none" stroke="var(--text, #1c1917)" strokeWidth="2.3" />

                {/* Current Taylor polynomial T_n(x) */}
                <path d={tayPaths.tnPath} fill="none" stroke="var(--def, #2b4c7e)" strokeWidth="2.4" />

                {/* Vertical error bar |R_n(x)| */}
                {Number.isFinite(tayFx) && Number.isFinite(tayTx) ? (
                  <g>
                    <line
                      x1={tayScale.sx(evalX)}
                      y1={tayScale.sy(tayFx)}
                      x2={tayScale.sx(evalX)}
                      y2={tayScale.sy(tayTx)}
                      stroke="var(--accent, #c83200)"
                      strokeWidth="2.4"
                    />
                    <circle cx={tayScale.sx(evalX)} cy={tayScale.sy(tayFx)} r="4.5" fill="var(--text, #1c1917)" stroke="var(--surface, #ffffff)" strokeWidth="1.2" />
                    <circle cx={tayScale.sx(evalX)} cy={tayScale.sy(tayTx)} r="4.5" fill="var(--def, #2b4c7e)" stroke="var(--surface, #ffffff)" strokeWidth="1.2" />
                  </g>
                ) : null}

                {/* Center x0 marker */}
                <circle
                  cx={tayScale.sx(tayFn.x0)}
                  cy={tayScale.sy(tayFn.f(tayFn.x0))}
                  r="4.2"
                  fill="var(--success, #2a7b5f)"
                  stroke="var(--surface, #ffffff)"
                  strokeWidth="1.3"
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
                T<sub>{degree}</sub>(x)
              </span>
              {degree > 0 ? (
                <span className="math-lab-legend-item">
                  <span className="math-lab-swatch-line" style={{ background: 'var(--text-muted, #57534e)' }} />
                  T<sub>{degree - 1}</sub>(x)
                </span>
              ) : null}
              <span className="math-lab-legend-item">
                <span className="math-lab-swatch-line" style={{ background: 'var(--accent, #c83200)' }} />
                Restglied |R<sub>{degree}</sub>(x)|
              </span>
            </div>
          </div>

          <div className="math-lab-metrics">
            <div className="math-lab-metric">
              <span className="math-lab-metric-label">Exakter Wert f({fmtFixed(evalX, 2)})</span>
              <span className="math-lab-metric-value">{fmtFixed(tayFx, 6)}</span>
            </div>
            <div className="math-lab-metric" data-tone="def">
              <span className="math-lab-metric-label">Näherung T<sub>{degree}</sub>({fmtFixed(evalX, 2)})</span>
              <span className="math-lab-metric-value">{fmtFixed(tayTx, 6)}</span>
            </div>
            <div className="math-lab-metric" data-tone={tayErr < 0.05 ? 'success' : 'accent'}>
              <span className="math-lab-metric-label">Fehler |R<sub>{degree}</sub>(x)|</span>
              <span className="math-lab-metric-value">{fmtFixed(tayErr, 6)}</span>
            </div>
          </div>

          {tayId === 'log1p' ? (
            <p className="math-lab-note">
              Hinweis: Der Konvergenzradius der Taylorreihe von ln(1+x) um x₀ = 0 ist R = 1 (Konvergenzintervall (−1, 1]). Für x &gt; 1 divergiert Tₙ(x)!
            </p>
          ) : tayId === 'sqrt' ? (
            <p className="math-lab-note">
              Hinweis: Die Binomialreihe für √x um x₀ = 1 hat Konvergenzradius R = 1 (Intervall [0, 2]).
            </p>
          ) : null}
        </>
      )}
    </LabContainer>
  );
}
