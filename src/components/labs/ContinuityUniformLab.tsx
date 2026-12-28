import { useId, useMemo, useState } from 'react';
import { LabContainer } from './LabContainer';
import { LabSlider, SvgAxes, Tex, buildFunctionPath, createPlotScale, fmtFixed } from './labMath';

type ContFnId = 'linear' | 'quad' | 'sgn' | 'abs';
type UnifFnId = 'power' | 'shift' | 'sin-n';

interface ContFnDef {
  id: ContFnId;
  labelLatex: string;
  formulaLatex: string;
  evaluate: (x: number) => number;
  yRange: [number, number];
  /** Returns exact maximum valid delta (Infinity if unconstrained, null if none exists). */
  optimalDelta: (x0: number, eps: number) => number | null;
  checkValid: (x0: number, eps: number, delta: number) => boolean;
  discontinuous?: boolean;
}

const CONT_FUNCTIONS: ContFnDef[] = [
  {
    id: 'linear',
    labelLatex: '2x + 1',
    formulaLatex: 'f(x) = 2x + 1',
    evaluate: (x) => 2 * x + 1,
    yRange: [-4, 6],
    optimalDelta: (_x0, eps) => eps / 2,
    checkValid: (_x0, eps, delta) => 2 * delta <= eps + 1e-9,
  },
  {
    id: 'quad',
    labelLatex: 'x^2',
    formulaLatex: 'f(x) = x^2',
    evaluate: (x) => x * x,
    yRange: [-0.8, 5.2],
    optimalDelta: (x0, eps) => -Math.abs(x0) + Math.sqrt(x0 * x0 + eps),
    checkValid: (x0, eps, delta) => delta * delta + 2 * Math.abs(x0) * delta <= eps + 1e-9,
  },
  {
    id: 'sgn',
    labelLatex: String.raw`\operatorname{sgn}(x)`,
    formulaLatex: String.raw`f(x) = \operatorname{sgn}(x) = \begin{cases} -1, & x < 0 \\ 0, & x = 0 \\ 1, & x > 0 \end{cases}`,
    evaluate: (x) => (x > 0 ? 1 : x < 0 ? -1 : 0),
    yRange: [-1.8, 1.8],
    discontinuous: true,
    optimalDelta: (x0, eps) => {
      if (Math.abs(x0) < 1e-9) return eps > 1 ? Infinity : null;
      return eps > 2 ? Infinity : Math.abs(x0);
    },
    checkValid: (x0, eps, delta) => {
      if (Math.abs(x0) < 1e-9) {
        return eps > 1;
      }
      if (delta <= Math.abs(x0) + 1e-9) return true;
      // Interval crosses 0: jump to 0 is 1, jump to opposite sign is 2.
      return eps > 2;
    },
  },
  {
    id: 'abs',
    labelLatex: '|x|',
    formulaLatex: 'f(x) = |x|',
    evaluate: (x) => Math.abs(x),
    yRange: [-0.6, 3.4],
    optimalDelta: (_x0, eps) => eps,
    checkValid: (_x0, eps, delta) => delta <= eps + 1e-9,
  },
];

interface UnifFnDef {
  id: UnifFnId;
  labelLatex: string;
  formulaLatex: string;
  domain: [number, number];
  yRange: [number, number];
  uniform: boolean;
  fn: (x: number, n: number) => number;
  limit: (x: number) => number;
  supError: (n: number) => number;
  explanation: string;
}

const UNIF_FUNCTIONS: UnifFnDef[] = [
  {
    id: 'power',
    labelLatex: String.raw`x^n \text{ auf } [0,1]`,
    formulaLatex: String.raw`f_n(x) = x^n \;\longrightarrow\; f(x) = \begin{cases} 0, & 0 \le x < 1 \\ 1, & x = 1 \end{cases}`,
    domain: [0, 1],
    yRange: [-0.45, 1.45],
    uniform: false,
    fn: (x, n) => Math.pow(x, n),
    limit: (x) => (x >= 1 - 1e-12 ? 1 : 0),
    supError: () => 1,
    explanation: 'NICHT gleichmäßig konvergent! Die stetigen Funktionen xⁿ konvergieren gegen eine unstetige Grenzfunktion; für jedes n bleibt sup |xⁿ − f(x)| = 1.',
  },
  {
    id: 'shift',
    labelLatex: String.raw`x + \tfrac{1}{n}`,
    formulaLatex: String.raw`f_n(x) = x + \frac{1}{n} \;\rightrightarrows\; f(x) = x \quad \text{auf } [-1, 1]`,
    domain: [-1, 1],
    yRange: [-1.5, 2.1],
    uniform: true,
    fn: (x, n) => x + 1 / n,
    limit: (x) => x,
    supError: (n) => 1 / n,
    explanation: 'Gleichmäßig konvergent: Der maximale Abstand ist überall exakt 1/n → 0. Für n > 1/ε liegt der gesamte Graph im ε-Schlauch.',
  },
  {
    id: 'sin-n',
    labelLatex: String.raw`\tfrac{\sin(nx)}{n}`,
    formulaLatex: String.raw`f_n(x) = \frac{\sin(nx)}{n} \;\rightrightarrows\; f(x) = 0 \quad \text{auf } [-\pi, \pi]`,
    domain: [-Math.PI, Math.PI],
    yRange: [-1.15, 1.15],
    uniform: true,
    fn: (x, n) => Math.sin(n * x) / n,
    limit: () => 0,
    supError: (n) => 1 / n,
    explanation: 'Gleichmäßig konvergent gegen 0: Trotz immer schnellerer Oszillationen gilt sup |sin(nx)/n| = 1/n → 0!',
  },
];

export function ContinuityUniformLab() {
  const clipContId = useId();
  const clipUnifId = useId();
  const [tab, setTab] = useState<'epsilon-delta' | 'uniform'>('epsilon-delta');

  // Tab 1 state
  const [fnId, setFnId] = useState<ContFnId>('quad');
  const [x0, setX0] = useState(1.0);
  const [eps, setEps] = useState(0.7);
  const [delta, setDelta] = useState(0.4);

  // Tab 2 state
  const [unifId, setUnifId] = useState<UnifFnId>('power');
  const [unifN, setUnifN] = useState(6);
  const [unifEps, setUnifEps] = useState(0.25);

  const contFn = CONT_FUNCTIONS.find((f) => f.id === fnId) ?? CONT_FUNCTIONS[0];
  const unifFn = UNIF_FUNCTIONS.find((f) => f.id === unifId) ?? UNIF_FUNCTIONS[0];

  const fx0 = contFn.evaluate(x0);
  const isDeltaValid = contFn.checkValid(x0, eps, delta);
  const optDelta = contFn.optimalDelta(x0, eps);

  const contScale = useMemo(
    () => createPlotScale(-2.6, 2.6, contFn.yRange[0], contFn.yRange[1], 680, 360, { top: 20, right: 24, bottom: 38, left: 52 }),
    [contFn],
  );

  // Colored path segments for Tab 1 (split inside/outside delta band and inside/outside eps strip)
  const contPaths = useMemo(() => {
    const main = contFn.id === 'sgn'
      ? `${buildFunctionPath(contFn.evaluate, contScale, 200, { xStart: -2.6, xEnd: -0.0001 })} ${buildFunctionPath(contFn.evaluate, contScale, 200, { xStart: 0.0001, xEnd: 2.6 })}`
      : buildFunctionPath(contFn.evaluate, contScale, 420);

    const xL = Math.max(-2.6, x0 - delta);
    const xR = Math.min(2.6, x0 + delta);
    let insideOk = '';
    let insideBad = '';
    const samples = 240;
    let prevOk: boolean | null = null;
    let prevY: number | null = null;

    for (let i = 0; i <= samples; i++) {
      const x = xL + (i / samples) * (xR - xL);
      const y = contFn.evaluate(x);
      const ok = Math.abs(y - fx0) < eps;
      const px = contScale.sx(x).toFixed(2);
      const py = contScale.sy(y).toFixed(2);
      const jumped = prevY !== null && Math.abs(y - prevY) > 0.5;
      if (ok) {
        insideOk += prevOk === true && !jumped ? `L ${px} ${py} ` : `M ${px} ${py} `;
      } else {
        insideBad += prevOk === false && !jumped ? `L ${px} ${py} ` : `M ${px} ${py} `;
      }
      prevOk = ok;
      prevY = y;
    }

    return { main, insideOk: insideOk.trim(), insideBad: insideBad.trim() };
  }, [contFn, contScale, x0, delta, eps, fx0]);

  const unifScale = useMemo(
    () =>
      createPlotScale(
        unifFn.domain[0],
        unifFn.domain[1],
        unifFn.yRange[0],
        unifFn.yRange[1],
        680,
        360,
        { top: 20, right: 24, bottom: 38, left: 54 },
      ),
    [unifFn],
  );

  const supErr = unifFn.supError(unifN);
  const insideTube = supErr < unifEps;

  const unifPaths = useMemo(() => {
    const [d0, d1] = unifFn.domain;
    const samples = 440;
    let fnInside = '';
    let fnOutside = '';
    let prevIn: boolean | null = null;

    for (let i = 0; i <= samples; i++) {
      const x = d0 + (i / samples) * (d1 - d0);
      const y = unifFn.fn(x, unifN);
      const ly = unifFn.limit(x);
      const ok = Math.abs(y - ly) < unifEps;
      const px = unifScale.sx(x).toFixed(2);
      const py = unifScale.sy(y).toFixed(2);
      if (ok) {
        fnInside += prevIn === true ? `L ${px} ${py} ` : `M ${px} ${py} `;
      } else {
        fnOutside += prevIn === false ? `L ${px} ${py} ` : `M ${px} ${py} `;
      }
      prevIn = ok;
    }

    const limitPath =
      unifFn.id === 'power'
        ? `M ${unifScale.sx(0).toFixed(2)} ${unifScale.sy(0).toFixed(2)} L ${unifScale.sx(1).toFixed(2)} ${unifScale.sy(0).toFixed(2)}`
        : buildFunctionPath(unifFn.limit, unifScale, 200);

    // Epsilon tube polygon around f(x) (for x^n, draw on [0, 1))
    const tubePtsTop: string[] = [];
    const tubePtsBot: string[] = [];
    const tSamples = 120;
    const tEnd = unifFn.id === 'power' ? 0.9999 : d1;
    for (let i = 0; i <= tSamples; i++) {
      const x = d0 + (i / tSamples) * (tEnd - d0);
      const ly = unifFn.limit(x);
      tubePtsTop.push(`${unifScale.sx(x).toFixed(2)},${unifScale.sy(ly + unifEps).toFixed(2)}`);
      tubePtsBot.unshift(`${unifScale.sx(x).toFixed(2)},${unifScale.sy(ly - unifEps).toFixed(2)}`);
    }

    return {
      fnInside: fnInside.trim(),
      fnOutside: fnOutside.trim(),
      limitPath,
      tubePolygon: [...tubePtsTop, ...tubePtsBot].join(' '),
    };
  }, [unifFn, unifN, unifEps, unifScale]);

  const handleChooseOptimal = () => {
    if (optDelta === null) return;
    if (!Number.isFinite(optDelta)) {
      setDelta(1.5);
      return;
    }
    const clamped = Math.max(0.05, Math.min(1.5, Math.floor(optDelta * 20) / 20));
    setDelta(clamped);
  };

  const handleReset = () => {
    if (tab === 'epsilon-delta') {
      setFnId('quad');
      setX0(1.0);
      setEps(0.7);
      setDelta(0.4);
    } else {
      setUnifId('power');
      setUnifN(6);
      setUnifEps(0.25);
    }
  };

  return (
    <LabContainer
      eyebrow="Kapitel 4 & 5 · Stetigkeit & Funktionenfolgen"
      title="ε-δ-Stetigkeitslabor"
      subtitle="Teste die ε-δ-Definition lokal an stetigen und unstetigen Stellen oder vergleiche punktweise und gleichmäßige Konvergenz."
      tabs={[
        { id: 'epsilon-delta', label: <>ε-δ-Kasten (Stetigkeit)</> },
        { id: 'uniform', label: <>Punktweise vs. gleichmäßig</> },
      ]}
      activeTab={tab}
      onTabChange={(id) => setTab(id as 'epsilon-delta' | 'uniform')}
      onReset={handleReset}
    >
      {tab === 'epsilon-delta' ? (
        <>
          <div className="math-lab-pills" role="group" aria-label="Funktion wählen">
            {CONT_FUNCTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="math-lab-pill"
                aria-pressed={item.id === fnId}
                onClick={() => {
                  setFnId(item.id);
                  if (item.id === 'sgn') {
                    setX0(0);
                    setEps(0.6);
                    setDelta(0.5);
                  }
                }}
              >
                <Tex math={item.labelLatex} />
              </button>
            ))}
          </div>

          <div className="math-lab-formula-box">
            <Tex math={contFn.formulaLatex} display />
          </div>

          <div className="math-lab-controls">
            <LabSlider
              label={<>Stelle <Tex math="x_0" /></>}
              value={x0}
              min={-2.0}
              max={2.0}
              step={0.1}
              valueText={fmtFixed(x0, 1)}
              onChange={setX0}
            />
            <LabSlider
              label={<>Vorgabe <Tex math="\varepsilon" /></>}
              value={eps}
              min={0.1}
              max={1.8}
              step={0.05}
              tone="success"
              valueText={fmtFixed(eps, 2)}
              onChange={setEps}
            />
            <LabSlider
              label={<>Antwort <Tex math="\delta" /></>}
              value={delta}
              min={0.05}
              max={1.5}
              step={0.05}
              tone={isDeltaValid ? 'def' : 'accent'}
              valueText={fmtFixed(delta, 2)}
              onChange={setDelta}
            />
          </div>

          <div className="math-lab-control-row">
            <div className="math-lab-status" data-tone={isDeltaValid ? 'success' : 'accent'}>
              {isDeltaValid
                ? 'Gültiges δ gefunden! Der Graph bleibt im δ-Intervall vollständig im ε-Streifen.'
                : optDelta === null
                  ? 'Kein δ möglich! Unstetigkeit (Sprung) bei x₀ = 0 für ε ≤ 1.'
                  : 'Graph verlässt den ε-Streifen! Verkleinere δ.'}
            </div>
            <button
              type="button"
              className="math-lab-btn math-lab-btn-primary"
              onClick={handleChooseOptimal}
              disabled={optDelta === null}
            >
              Optimales δ wählen
            </button>
          </div>

          <div className="math-lab-plot-wrap">
            <svg
              className="math-lab-svg"
              viewBox={`0 0 ${contScale.width} ${contScale.height}`}
              role="img"
              aria-label={`Epsilon-Delta-Diagramm für ${contFn.id} bei x0 gleich ${fmtFixed(x0, 1)}`}
            >
              <SvgAxes scale={contScale} xLabel="x" yLabel="f(x)" clipId={clipContId} />
              <g clipPath={`url(#${clipContId})`}>
                {/* Horizontal epsilon band */}
                <rect
                  x={contScale.pad.left}
                  y={contScale.sy(fx0 + eps)}
                  width={contScale.plotW}
                  height={Math.max(1, contScale.sy(fx0 - eps) - contScale.sy(fx0 + eps))}
                  fill="var(--success, #2a7b5f)"
                  fillOpacity="0.12"
                />
                {/* Vertical delta band */}
                <rect
                  x={contScale.sx(x0 - delta)}
                  y={contScale.pad.top}
                  width={Math.max(1, contScale.sx(x0 + delta) - contScale.sx(x0 - delta))}
                  height={contScale.plotH}
                  fill={isDeltaValid ? 'var(--def, #2b4c7e)' : 'var(--accent, #c83200)'}
                  fillOpacity="0.1"
                />
                {/* Highlighted epsilon-delta box */}
                <rect
                  x={contScale.sx(x0 - delta)}
                  y={contScale.sy(fx0 + eps)}
                  width={Math.max(1, contScale.sx(x0 + delta) - contScale.sx(x0 - delta))}
                  height={Math.max(1, contScale.sy(fx0 - eps) - contScale.sy(fx0 + eps))}
                  fill="none"
                  stroke={isDeltaValid ? 'var(--success, #2a7b5f)' : 'var(--accent, #c83200)'}
                  strokeWidth="1.8"
                  strokeDasharray="5 3"
                />

                {/* Full function curve (muted) */}
                <path
                  d={contPaths.main}
                  fill="none"
                  stroke="var(--text-muted, #57534e)"
                  strokeWidth="1.9"
                  strokeOpacity="0.55"
                />

                {/* Segment inside delta band: green if inside eps strip, red if outside */}
                {contPaths.insideOk ? (
                  <path d={contPaths.insideOk} fill="none" stroke="var(--success, #2a7b5f)" strokeWidth="3.2" />
                ) : null}
                {contPaths.insideBad ? (
                  <path d={contPaths.insideBad} fill="none" stroke="var(--accent, #c83200)" strokeWidth="3.4" />
                ) : null}

                {/* Jump markers for sgn(x) */}
                {contFn.id === 'sgn' ? (
                  <>
                    <circle cx={contScale.sx(0)} cy={contScale.sy(1)} r="4.2" fill="var(--surface, #ffffff)" stroke="var(--text-muted, #57534e)" strokeWidth="1.8" />
                    <circle cx={contScale.sx(0)} cy={contScale.sy(-1)} r="4.2" fill="var(--surface, #ffffff)" stroke="var(--text-muted, #57534e)" strokeWidth="1.8" />
                    <circle cx={contScale.sx(0)} cy={contScale.sy(0)} r="4.2" fill="var(--text-muted, #57534e)" />
                  </>
                ) : null}

                {/* Point (x0, f(x0)) */}
                <circle
                  cx={contScale.sx(x0)}
                  cy={contScale.sy(fx0)}
                  r="5.2"
                  fill="var(--def, #2b4c7e)"
                  stroke="var(--surface, #ffffff)"
                  strokeWidth="1.8"
                />
              </g>
            </svg>
            <div className="math-lab-legend">
              <span className="math-lab-legend-item">
                <span className="math-lab-swatch" style={{ background: 'var(--success, #2a7b5f)' }} />
                im ε-Streifen &amp; δ-Umgebung
              </span>
              <span className="math-lab-legend-item">
                <span className="math-lab-swatch" style={{ background: 'var(--accent, #c83200)' }} />
                verlässt ε-Streifen
              </span>
              <span className="math-lab-legend-item">
                <span className="math-lab-swatch" style={{ background: 'var(--def, #2b4c7e)' }} />
                Punkt (x₀, f(x₀))
              </span>
            </div>
          </div>

          <div className="math-lab-metrics">
            <div className="math-lab-metric">
              <span className="math-lab-metric-label">Stelle x₀ &amp; Wert f(x₀)</span>
              <span className="math-lab-metric-value">({fmtFixed(x0, 1)} | {fmtFixed(fx0, 2)})</span>
            </div>
            <div className="math-lab-metric" data-tone="success">
              <span className="math-lab-metric-label">ε-Streifen</span>
              <span className="math-lab-metric-value">({fmtFixed(fx0 - eps, 2)}; {fmtFixed(fx0 + eps, 2)})</span>
            </div>
            <div className="math-lab-metric" data-tone={isDeltaValid ? 'def' : 'accent'}>
              <span className="math-lab-metric-label">Maximales gültiges δ</span>
              <span className="math-lab-metric-value">
                {optDelta === null ? 'existiert nicht' : Number.isFinite(optDelta) ? fmtFixed(optDelta, 3) : 'beliebig (> 0)'}
              </span>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="math-lab-pills" role="group" aria-label="Funktionenfolge wählen">
            {UNIF_FUNCTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="math-lab-pill"
                aria-pressed={item.id === unifId}
                onClick={() => setUnifId(item.id)}
              >
                <Tex math={item.labelLatex} />
              </button>
            ))}
          </div>

          <div className="math-lab-formula-box">
            <Tex math={unifFn.formulaLatex} display />
          </div>

          <div className="math-lab-controls">
            <LabSlider
              label={<>Folgenglied <Tex math="n" /></>}
              value={unifN}
              min={1}
              max={30}
              step={1}
              valueText={`${unifN}`}
              onChange={setUnifN}
            />
            <LabSlider
              label={<>Schlauchradius <Tex math="\varepsilon" /></>}
              value={unifEps}
              min={0.05}
              max={0.5}
              step={0.01}
              tone="success"
              valueText={fmtFixed(unifEps, 2)}
              onChange={setUnifEps}
            />
          </div>

          <div className="math-lab-status" data-tone={insideTube ? 'success' : 'accent'}>
            {insideTube
              ? `f_${unifN} liegt vollständig im ε-Schlauch (sup |fₙ − f| = ${fmtFixed(supErr, 4)} < ${fmtFixed(unifEps, 2)}).`
              : `f_${unifN} verlässt den ε-Schlauch! sup |fₙ − f| = ${fmtFixed(supErr, 4)} ≥ ${fmtFixed(unifEps, 2)}.`}
          </div>

          <div className="math-lab-plot-wrap">
            <svg
              className="math-lab-svg"
              viewBox={`0 0 ${unifScale.width} ${unifScale.height}`}
              role="img"
              aria-label={`Konvergenzdiagramm für ${unifFn.id} mit n gleich ${unifN}`}
            >
              <SvgAxes scale={unifScale} xLabel="x" yLabel="y" clipId={clipUnifId} />
              <g clipPath={`url(#${clipUnifId})`}>
                {/* Epsilon tube */}
                <polygon
                  points={unifPaths.tubePolygon}
                  fill="var(--success, #2a7b5f)"
                  fillOpacity="0.14"
                  stroke="var(--success, #2a7b5f)"
                  strokeOpacity="0.45"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
                {/* Limit function */}
                <path
                  d={unifPaths.limitPath}
                  fill="none"
                  stroke="var(--def, #2b4c7e)"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
                {/* f_n inside vs outside */}
                {unifPaths.fnInside ? (
                  <path d={unifPaths.fnInside} fill="none" stroke="var(--success, #2a7b5f)" strokeWidth="2.8" />
                ) : null}
                {unifPaths.fnOutside ? (
                  <path d={unifPaths.fnOutside} fill="none" stroke="var(--accent, #c83200)" strokeWidth="3.1" />
                ) : null}

                {/* Jump markers for x^n limit */}
                {unifFn.id === 'power' ? (
                  <>
                    <circle cx={unifScale.sx(1)} cy={unifScale.sy(0)} r="4.5" fill="var(--surface, #ffffff)" stroke="var(--def, #2b4c7e)" strokeWidth="1.8" />
                    <circle cx={unifScale.sx(1)} cy={unifScale.sy(1)} r="4.5" fill="var(--def, #2b4c7e)" />
                  </>
                ) : null}
              </g>
            </svg>
            <div className="math-lab-legend">
              <span className="math-lab-legend-item">
                <span className="math-lab-swatch-line" style={{ background: 'var(--def, #2b4c7e)' }} />
                Grenzfunktion f(x)
              </span>
              <span className="math-lab-legend-item">
                <span className="math-lab-swatch" style={{ background: 'var(--success, #2a7b5f)' }} />
                fₙ im ε-Schlauch
              </span>
              <span className="math-lab-legend-item">
                <span className="math-lab-swatch" style={{ background: 'var(--accent, #c83200)' }} />
                fₙ außerhalb
              </span>
            </div>
          </div>

          <div className="math-lab-metrics">
            <div className="math-lab-metric" data-tone={unifFn.uniform ? 'success' : 'accent'}>
              <span className="math-lab-metric-label">Konvergenztyp</span>
              <span className="math-lab-metric-value">{unifFn.uniform ? 'gleichmäßig' : 'nur punktweise'}</span>
            </div>
            <div className="math-lab-metric" data-tone={insideTube ? 'success' : 'accent'}>
              <span className="math-lab-metric-label">sup |f_{unifN}(x) − f(x)|</span>
              <span className="math-lab-metric-value">{fmtFixed(supErr, 4)}</span>
            </div>
            <div className="math-lab-metric">
              <span className="math-lab-metric-label">Schranke N(ε)</span>
              <span className="math-lab-metric-value">
                {unifFn.uniform ? `${Math.floor(1 / unifEps) + 1}` : 'existiert nicht'}
              </span>
            </div>
          </div>

          <p className="math-lab-note">{unifFn.explanation}</p>
        </>
      )}
    </LabContainer>
  );
}
