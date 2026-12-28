import { useId, useMemo, useState } from 'react';
import { LabContainer } from './LabContainer';
import { LabSlider, SvgAxes, Tex, buildFunctionPath, createPlotScale, fmt, fmtFixed } from './labMath';

type IntFnId = 'id' | 'sq' | 'sin' | 'cubic' | 'semicircle';
type SumMethod = 'lower' | 'upper' | 'left' | 'right' | 'mid';

interface IntFnDef {
  id: IntFnId;
  labelLatex: string;
  formulaLatex: string;
  a: number;
  b: number;
  yRange: [number, number];
  f: (x: number) => number;
  F: (x: number) => number; // antiderivative with F(a) = 0
  exactIntegral: number;
  exactIntegralLatex: string;
  exactAbsArea: number;
  criticalPoints: number[]; // for exact inf/sup on subintervals
}

const INT_FUNCTIONS: IntFnDef[] = [
  {
    id: 'id',
    labelLatex: 'x',
    formulaLatex: String.raw`f(x) = x \quad \text{auf } [0, 1]`,
    a: 0,
    b: 1,
    yRange: [-0.2, 1.2],
    f: (x) => x,
    F: (x) => 0.5 * x * x,
    exactIntegral: 0.5,
    exactIntegralLatex: String.raw`\frac{1}{2}`,
    exactAbsArea: 0.5,
    criticalPoints: [],
  },
  {
    id: 'sq',
    labelLatex: 'x^2',
    formulaLatex: String.raw`f(x) = x^2 \quad \text{auf } [0, 1]`,
    a: 0,
    b: 1,
    yRange: [-0.2, 1.2],
    f: (x) => x * x,
    F: (x) => (x * x * x) / 3,
    exactIntegral: 1 / 3,
    exactIntegralLatex: String.raw`\frac{1}{3}`,
    exactAbsArea: 1 / 3,
    criticalPoints: [],
  },
  {
    id: 'sin',
    labelLatex: String.raw`\sin(x)`,
    formulaLatex: String.raw`f(x) = \sin(x) \quad \text{auf } [0, 2\pi]`,
    a: 0,
    b: 2 * Math.PI,
    yRange: [-1.4, 2.3],
    f: (x) => Math.sin(x),
    F: (x) => 1 - Math.cos(x),
    exactIntegral: 0,
    exactIntegralLatex: '0',
    exactAbsArea: 4,
    criticalPoints: [Math.PI / 2, (3 * Math.PI) / 2],
  },
  {
    id: 'cubic',
    labelLatex: 'x^3 - x',
    formulaLatex: String.raw`f(x) = x^3 - x \quad \text{auf } [-1{,}2;\, 1{,}2]`,
    a: -1.2,
    b: 1.2,
    yRange: [-0.65, 0.75],
    f: (x) => x * x * x - x,
    F: (x) => (Math.pow(x, 4) - Math.pow(1.2, 4)) / 4 - (x * x - 1.2 * 1.2) / 2,
    exactIntegral: 0,
    exactIntegralLatex: '0',
    exactAbsArea: 0.5968,
    criticalPoints: [-1 / Math.sqrt(3), 1 / Math.sqrt(3)],
  },
  {
    id: 'semicircle',
    labelLatex: String.raw`\sqrt{1-x^2}`,
    formulaLatex: String.raw`f(x) = \sqrt{1 - x^2} \quad \text{auf } [-1, 1]\;(\text{Halbkreis})`,
    a: -1,
    b: 1,
    yRange: [-0.25, 1.85],
    f: (x) => Math.sqrt(Math.max(0, 1 - x * x)),
    F: (x) => {
      const xc = Math.max(-1, Math.min(1, x));
      return 0.5 * (xc * Math.sqrt(Math.max(0, 1 - xc * xc)) + Math.asin(xc)) + Math.PI / 4;
    },
    exactIntegral: Math.PI / 2,
    exactIntegralLatex: String.raw`\frac{\pi}{2}`,
    exactAbsArea: Math.PI / 2,
    criticalPoints: [0],
  },
];

const METHOD_LABELS: Record<SumMethod, string> = {
  lower: 'Untersumme',
  upper: 'Obersumme',
  left: 'Links',
  right: 'Rechts',
  mid: 'Mittelpunkt',
};

function sampleExtremum(fn: IntFnDef, x0: number, x1: number, mode: 'min' | 'max'): number {
  const candidates = [x0, x1];
  for (const cp of fn.criticalPoints) {
    if (cp > x0 && cp < x1) candidates.push(cp);
  }
  const inner = 20;
  for (let i = 1; i < inner; i++) {
    candidates.push(x0 + (i / inner) * (x1 - x0));
  }
  let best = fn.f(candidates[0]);
  for (let i = 1; i < candidates.length; i++) {
    const v = fn.f(candidates[i]);
    if (mode === 'min' ? v < best : v > best) best = v;
  }
  return best;
}

export function IntegralStepLab() {
  const clipId = useId();
  const [fnId, setFnId] = useState<IntFnId>('sin');
  const [n, setN] = useState(12);
  const [method, setMethod] = useState<SumMethod>('lower');
  const [showAntideriv, setShowAntideriv] = useState(false);

  const fnDef = INT_FUNCTIONS.find((f) => f.id === fnId) ?? INT_FUNCTIONS[0];

  const { rects, sumValue } = useMemo(() => {
    const h = (fnDef.b - fnDef.a) / n;
    const list: Array<{ x0: number; x1: number; height: number }> = [];
    let total = 0;

    for (let i = 0; i < n; i++) {
      const x0 = fnDef.a + i * h;
      const x1 = x0 + h;
      let height: number;
      switch (method) {
        case 'lower':
          height = sampleExtremum(fnDef, x0, x1, 'min');
          break;
        case 'upper':
          height = sampleExtremum(fnDef, x0, x1, 'max');
          break;
        case 'left':
          height = fnDef.f(x0);
          break;
        case 'right':
          height = fnDef.f(x1);
          break;
        case 'mid':
          height = fnDef.f(0.5 * (x0 + x1));
          break;
      }
      list.push({ x0, x1, height });
      total += height * h;
    }
    return { rects: list, sumValue: total };
  }, [fnDef, n, method]);

  const yMaxAdjusted = showAntideriv
    ? Math.max(fnDef.yRange[1], fnDef.exactAbsArea * 0.55 + 0.5, fnDef.F(fnDef.b) + 0.3)
    : fnDef.yRange[1];

  const scale = useMemo(
    () =>
      createPlotScale(fnDef.a - (fnDef.b - fnDef.a) * 0.05, fnDef.b + (fnDef.b - fnDef.a) * 0.05, fnDef.yRange[0], yMaxAdjusted, 680, 360, {
        top: 22,
        right: 24,
        bottom: 40,
        left: 54,
      }),
    [fnDef, yMaxAdjusted],
  );

  const zeroY = scale.sy(0);
  const absError = Math.abs(sumValue - fnDef.exactIntegral);

  const handleReset = () => {
    setFnId('sin');
    setN(12);
    setMethod('lower');
    setShowAntideriv(false);
  };

  return (
    <LabContainer
      eyebrow="Kapitel 10 & 11 · Integralrechnung & Hauptsatz"
      title="Riemann- & Treppensummen"
      subtitle="Verfeinere die Zerlegung, vergleiche orientiertes Integral mit Betrags-Flächeninhalt und blende die Stammfunktion F(x) ein."
      onReset={handleReset}
    >
      <div className="math-lab-pills" role="group" aria-label="Funktion wählen">
        {INT_FUNCTIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="math-lab-pill"
            aria-pressed={item.id === fnId}
            onClick={() => setFnId(item.id)}
          >
            <Tex math={item.labelLatex} />
          </button>
        ))}
      </div>

      <div className="math-lab-formula-box">
        <Tex math={String.raw`${fnDef.formulaLatex}, \qquad \int_{${fmt(fnDef.a, 2)}}^{${fnDef.id === 'sin' ? '2\\pi' : fmt(fnDef.b, 2)}} f(x)\,dx = ${fnDef.exactIntegralLatex}`} display />
      </div>

      <div className="math-lab-pills" role="group" aria-label="Summenmethode wählen">
        {(Object.keys(METHOD_LABELS) as SumMethod[]).map((m) => (
          <button
            key={m}
            type="button"
            className="math-lab-pill"
            aria-pressed={method === m}
            onClick={() => setMethod(m)}
          >
            {METHOD_LABELS[m]}
          </button>
        ))}
      </div>

      <div className="math-lab-controls">
        <LabSlider
          label={<>Anzahl Teilintervalle <Tex math="n" /></>}
          value={n}
          min={2}
          max={60}
          step={1}
          valueText={`${n}`}
          onChange={setN}
          hint={`Schrittweite Δx = ${fmtFixed((fnDef.b - fnDef.a) / n, 4)}`}
        />
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <label className="math-lab-toggle">
            <input type="checkbox" checked={showAntideriv} onChange={(e) => setShowAntideriv(e.target.checked)} />
            <span>Stammfunktion <Tex math="F(x) = \int_a^x f(t)\,dt" /> anzeigen</span>
          </label>
        </div>
      </div>

      <div className="math-lab-plot-wrap">
        <svg
          className="math-lab-svg"
          viewBox={`0 0 ${scale.width} ${scale.height}`}
          role="img"
          aria-label={`${METHOD_LABELS[method]} für ${fnDef.id} mit ${n} Teilintervallen`}
        >
          <SvgAxes scale={scale} xLabel="x" yLabel="y" clipId={clipId} />
          <g clipPath={`url(#${clipId})`}>
            {/* Riemann / step rectangles */}
            {rects.map((r, idx) => {
              const x = scale.sx(r.x0);
              const w = Math.max(0.5, scale.sx(r.x1) - x);
              const yTop = scale.sy(r.height);
              const y = Math.min(zeroY, yTop);
              const h = Math.max(0.5, Math.abs(zeroY - yTop));
              const isPos = r.height >= 0;
              const color = isPos ? 'var(--success, #2a7b5f)' : 'var(--accent, #c83200)';
              return (
                <rect
                  key={idx}
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  fill={color}
                  fillOpacity="0.28"
                  stroke={color}
                  strokeWidth={n > 40 ? '0.6' : '1.1'}
                />
              );
            })}

            {/* Antiderivative F(x) */}
            {showAntideriv ? (
              <path
                d={buildFunctionPath(fnDef.F, scale, 360, { xStart: fnDef.a, xEnd: fnDef.b })}
                fill="none"
                stroke="var(--def, #2b4c7e)"
                strokeWidth="2.2"
                strokeDasharray="6 4"
              />
            ) : null}

            {/* Function curve f(x) */}
            <path
              d={buildFunctionPath(fnDef.f, scale, 420, { xStart: fnDef.a, xEnd: fnDef.b })}
              fill="none"
              stroke="var(--text, #1c1917)"
              strokeWidth="2.4"
            />
          </g>
        </svg>

        <div className="math-lab-legend">
          <span className="math-lab-legend-item">
            <span className="math-lab-swatch" style={{ background: 'var(--success, #2a7b5f)' }} />
            positiver Beitrag (+)
          </span>
          <span className="math-lab-legend-item">
            <span className="math-lab-swatch" style={{ background: 'var(--accent, #c83200)' }} />
            negativer Beitrag (−)
          </span>
          {showAntideriv ? (
            <span className="math-lab-legend-item">
              <span className="math-lab-swatch-line" style={{ background: 'var(--def, #2b4c7e)' }} />
              Stammfunktion F(x) (Hauptsatz)
            </span>
          ) : null}
        </div>
      </div>

      <div className="math-lab-metrics">
        <div className="math-lab-metric" data-tone="def">
          <span className="math-lab-metric-label">{METHOD_LABELS[method]} (n = {n})</span>
          <span className="math-lab-metric-value">{fmtFixed(sumValue, 5)}</span>
        </div>
        <div className="math-lab-metric" data-tone="success">
          <span className="math-lab-metric-label">Orientiertes Integral ∫ f</span>
          <span className="math-lab-metric-value">{fmtFixed(fnDef.exactIntegral, 5)}</span>
        </div>
        <div className="math-lab-metric">
          <span className="math-lab-metric-label">Betrags-Fläche ∫ |f|</span>
          <span className="math-lab-metric-value">{fmtFixed(fnDef.exactAbsArea, 5)}</span>
        </div>
        <div className="math-lab-metric" data-tone={absError < 0.05 ? 'success' : 'accent'}>
          <span className="math-lab-metric-label">Fehler |Summe − ∫ f|</span>
          <span className="math-lab-metric-value">{fmtFixed(absError, 5)}</span>
        </div>
      </div>
    </LabContainer>
  );
}
