import { useId, useMemo, useState } from 'react';
import { LabContainer } from './LabContainer';
import { LabSlider, SvgAxes, Tex, createPlotScale, fmt, fmtFixed } from './labMath';

type SequenceId = 'inv-n' | 'alt-inv-n' | 'rational' | 'alt-div' | 'heron';

interface SequenceDef {
  id: SequenceId;
  labelLatex: string;
  formulaLatex: string;
  convergent: boolean;
  description: string;
  evaluate: (n: number, a: number) => number;
  limit: (a: number) => number | null;
  limitLatex: (a: number) => string;
  computeN0: (eps: number, a: number) => number | null;
  n0Explanation?: (eps: number, a: number, n0: number | null) => string;
}

const SEQUENCES: SequenceDef[] = [
  {
    id: 'inv-n',
    labelLatex: String.raw`\tfrac{1}{n}`,
    formulaLatex: String.raw`a_n = \frac{1}{n} \;\xrightarrow{n\to\infty}\; 0`,
    convergent: true,
    description: 'Streng monoton fallende Nullfolge.',
    evaluate: (n) => 1 / n,
    limit: () => 0,
    limitLatex: () => '0',
    computeN0: (eps) => Math.floor(1 / eps) + 1,
    n0Explanation: (eps, _a, n0) =>
      `Da |1/n − 0| < ε ⇔ n > 1/ε = ${fmt(1 / eps, 2)}, gilt n₀ = ⌊1/ε⌋ + 1 = ${n0}.`,
  },
  {
    id: 'alt-inv-n',
    labelLatex: String.raw`\tfrac{(-1)^n}{n}`,
    formulaLatex: String.raw`a_n = \frac{(-1)^n}{n} \;\xrightarrow{n\to\infty}\; 0`,
    convergent: true,
    description: 'Alternierende Nullfolge: springt um den Grenzwert 0 herum.',
    evaluate: (n) => (n % 2 === 0 ? 1 : -1) / n,
    limit: () => 0,
    limitLatex: () => '0',
    computeN0: (eps) => Math.floor(1 / eps) + 1,
    n0Explanation: (_eps, _a, n0) =>
      `Wegen |(-1)^n / n| = 1/n < ε ergibt sich derselbe Schwellenwert n₀ = ${n0} wie bei 1/n.`,
  },
  {
    id: 'rational',
    labelLatex: String.raw`\tfrac{2n^2-3}{n^2+n+1}`,
    formulaLatex: String.raw`a_n = \frac{2n^2 - 3}{n^2 + n + 1} \;\xrightarrow{n\to\infty}\; 2`,
    convergent: true,
    description: 'Rationale Folge: Höchste Potenz n² ausklammern liefert Grenzwert 2.',
    evaluate: (n) => (2 * n * n - 3) / (n * n + n + 1),
    limit: () => 2,
    limitLatex: () => '2',
    computeN0: (eps) => {
      // |a_n - 2| = (2n + 5) / (n^2 + n + 1) is strictly decreasing for n >= 1.
      for (let n = 1; n <= 100000; n++) {
        if ((2 * n + 5) / (n * n + n + 1) < eps) return n;
      }
      return null;
    },
    n0Explanation: (_eps, _a, n0) =>
      n0 !== null
        ? `Exakter Abstand |a_n − 2| = (2n+5)/(n²+n+1) ist streng fallend; ab n₀ = ${n0} gilt |a_n − 2| < ε.`
        : 'n₀ liegt jenseits von 100 000.',
  },
  {
    id: 'alt-div',
    labelLatex: String.raw`(-1)^n`,
    formulaLatex: String.raw`a_n = (-1)^n \quad (\text{divergent})`,
    convergent: false,
    description: 'Zwei Häufungspunkte (−1 und +1): Kein Grenzwert existiert!',
    evaluate: (n) => (n % 2 === 0 ? 1 : -1),
    limit: () => null,
    limitLatex: () => String.raw`\text{existiert nicht}`,
    computeN0: () => null,
    n0Explanation: () =>
      'Für ε < 1 kann kein ε-Streifen gleichzeitig −1 und +1 enthalten. Es existiert kein Grenzwert a und kein n₀(ε).',
  },
  {
    id: 'heron',
    labelLatex: String.raw`\text{Heron } \sqrt{a}`,
    formulaLatex: String.raw`x_1 = a,\quad x_{n+1} = \frac{1}{2}\!\left(x_n + \frac{a}{x_n}\right) \;\longrightarrow\; \sqrt{a}`,
    convergent: true,
    description: 'Quadratische Konvergenz: Die Zahl korrekter Nachkommastellen verdoppelt sich etwa pro Schritt.',
    evaluate: (n, a) => {
      let x = a;
      for (let i = 1; i < n; i++) {
        x = 0.5 * (x + a / x);
      }
      return x;
    },
    limit: (a) => Math.sqrt(a),
    limitLatex: (a) => String.raw`\sqrt{${fmt(a, 1)}} \approx ${fmtFixed(Math.sqrt(a), 5)}`,
    computeN0: (eps, a) => {
      const target = Math.sqrt(a);
      let x = a;
      for (let n = 1; n <= 200; n++) {
        if (Math.abs(x - target) < eps) return n;
        x = 0.5 * (x + a / x);
      }
      return null;
    },
    n0Explanation: (_eps, a, n0) =>
      n0 !== null
        ? `Extrem schnell: Bereits ab n₀ = ${n0} liegt x_n im ε-Streifen um √${fmt(a, 1)} ≈ ${fmtFixed(Math.sqrt(a), 5)}.`
        : 'Nicht innerhalb von 200 Schritten erreicht.',
  },
];

export function SequenceEpsilonLab() {
  const clipId = useId();
  const [seqId, setSeqId] = useState<SequenceId>('inv-n');
  const [eps, setEps] = useState(0.2);
  const [maxN, setMaxN] = useState(30);
  const [heronA, setHeronA] = useState(5);

  const seq = SEQUENCES.find((s) => s.id === seqId) ?? SEQUENCES[0];

  const { points, limitVal, n0, yMin, yMax, insideCount, outsideCount } = useMemo(() => {
    const pts: Array<{ n: number; value: number; inside: boolean }> = [];
    const lim = seq.limit(heronA);
    let minV = Infinity;
    let maxV = -Infinity;

    let x = heronA;
    for (let n = 1; n <= maxN; n++) {
      let value: number;
      if (seq.id === 'heron') {
        value = x;
        x = 0.5 * (x + heronA / x);
      } else {
        value = seq.evaluate(n, heronA);
      }
      const inside = lim !== null ? Math.abs(value - lim) < eps : false;
      pts.push({ n, value, inside });
      minV = Math.min(minV, value);
      maxV = Math.max(maxV, value);
    }

    if (lim !== null) {
      minV = Math.min(minV, lim - eps);
      maxV = Math.max(maxV, lim + eps);
    } else {
      minV = Math.min(minV, -1.2);
      maxV = Math.max(maxV, 1.2);
    }

    const span = maxV - minV || 1;
    const padY = span * 0.14;
    const computedN0 = seq.computeN0(eps, heronA);

    return {
      points: pts,
      limitVal: lim,
      n0: computedN0,
      yMin: minV - padY,
      yMax: maxV + padY,
      insideCount: pts.filter((p) => p.inside).length,
      outsideCount: pts.filter((p) => !p.inside).length,
    };
  }, [seq, maxN, eps, heronA]);

  const scale = useMemo(
    () => createPlotScale(0, maxN + 1, yMin, yMax, 680, 350, { top: 22, right: 24, bottom: 40, left: 56 }),
    [maxN, yMin, yMax],
  );

  const n0Val = n0 !== null ? seq.evaluate(n0, heronA) : null;
  const n0Diff = n0Val !== null && limitVal !== null ? Math.abs(n0Val - limitVal) : null;

  const handleReset = () => {
    setSeqId('inv-n');
    setEps(0.2);
    setMaxN(30);
    setHeronA(5);
  };

  return (
    <LabContainer
      eyebrow="Kapitel 2 & 3 · Folgen & Grenzwerte"
      title="ε-N-Folgenlabor"
      subtitle="Prüfe interaktiv, ab welchem Index n₀ alle weiteren Folgenglieder im ε-Streifen um den Grenzwert a liegen."
      onReset={handleReset}
    >
      <div className="math-lab-pills" role="group" aria-label="Folge wählen">
        {SEQUENCES.map((item) => (
          <button
            key={item.id}
            type="button"
            className="math-lab-pill"
            aria-pressed={item.id === seqId}
            onClick={() => setSeqId(item.id)}
          >
            <Tex math={item.labelLatex} />
          </button>
        ))}
      </div>

      <div className="math-lab-formula-box">
        <Tex math={seq.formulaLatex} display />
      </div>

      <div className="math-lab-controls">
        <LabSlider
          label={<>Toleranz <Tex math="\varepsilon" /></>}
          value={eps}
          min={0.02}
          max={1.0}
          step={0.01}
          tone="accent"
          valueText={fmtFixed(eps, 2)}
          onChange={setEps}
          hint="Halbe Höhe des grünen ε-Streifens um a"
        />
        <LabSlider
          label={<>Anzeige bis Index <Tex math="N" /></>}
          value={maxN}
          min={15}
          max={80}
          step={1}
          valueText={`${maxN}`}
          onChange={setMaxN}
          hint="Anzahl der dargestellten Folgenglieder"
        />
        {seq.id === 'heron' ? (
          <LabSlider
            label={<>Radikand <Tex math="a" /></>}
            value={heronA}
            min={1}
            max={10}
            step={0.5}
            tone="success"
            valueText={fmt(heronA, 1)}
            onChange={setHeronA}
            hint={<>Zielwert <Tex math={`\\sqrt{${fmt(heronA, 1)}} \\approx ${fmtFixed(Math.sqrt(heronA), 4)}`} /></>}
          />
        ) : null}
      </div>

      <div
        className="math-lab-status"
        data-tone={!seq.convergent ? 'accent' : n0 !== null && n0 <= maxN ? 'success' : 'def'}
      >
        {!seq.convergent
          ? 'Divergent: Es gibt keinen Grenzwert a — kein ε-Streifen fängt die Folge dauerhaft ein.'
          : n0 !== null && n0 <= maxN
            ? `Ab n₀ = ${n0} liegen alle dargestellten Glieder (n ≥ ${n0}) strikt im ε-Streifen (|aₙ − a| < ${fmtFixed(eps, 2)}).`
            : n0 !== null
              ? `Konvergent, aber n₀ = ${n0} liegt außerhalb des aktuellen Fensters N = ${maxN}. Erhöhe N oder ε!`
              : 'n₀ liegt sehr weit draußen — erhöhe ε, um die Schranke zu sehen.'}
      </div>

      <div className="math-lab-plot-wrap">
        <div className="math-lab-plot-caption">
          <span>{seq.description}</span>
          <span>
            {seq.convergent ? (
              <>
                Grenzwert: <Tex math={`a = ${seq.limitLatex(heronA)}`} />
              </>
            ) : (
              'Häufungspunkte: −1 und +1'
            )}
          </span>
        </div>

        <svg
          className="math-lab-svg"
          viewBox={`0 0 ${scale.width} ${scale.height}`}
          role="img"
          aria-label={`Diagramm der Folge ${seq.id} mit epsilon gleich ${fmtFixed(eps, 2)} und ${maxN} Gliedern`}
        >
          <SvgAxes
            scale={scale}
            xLabel="n"
            yLabel="aₙ"
            clipId={clipId}
            formatX={(v) => `${Math.round(v)}`}
          />

          <g clipPath={`url(#${clipId})`}>
            {limitVal !== null ? (
              <>
                {/* Shaded epsilon strip */}
                <rect
                  x={scale.pad.left}
                  y={scale.sy(limitVal + eps)}
                  width={scale.plotW}
                  height={Math.max(1, scale.sy(limitVal - eps) - scale.sy(limitVal + eps))}
                  fill="var(--success, #2a7b5f)"
                  fillOpacity="0.14"
                />
                {/* Strip boundary lines */}
                <line
                  x1={scale.pad.left}
                  y1={scale.sy(limitVal + eps)}
                  x2={scale.pad.left + scale.plotW}
                  y2={scale.sy(limitVal + eps)}
                  stroke="var(--success, #2a7b5f)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  strokeOpacity="0.7"
                />
                <line
                  x1={scale.pad.left}
                  y1={scale.sy(limitVal - eps)}
                  x2={scale.pad.left + scale.plotW}
                  y2={scale.sy(limitVal - eps)}
                  stroke="var(--success, #2a7b5f)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  strokeOpacity="0.7"
                />
                {/* Limit line */}
                <line
                  x1={scale.pad.left}
                  y1={scale.sy(limitVal)}
                  x2={scale.pad.left + scale.plotW}
                  y2={scale.sy(limitVal)}
                  stroke="var(--def, #2b4c7e)"
                  strokeWidth="1.8"
                />
              </>
            ) : (
              <>
                {/* Two accumulation point reference lines for divergent (-1)^n */}
                <line
                  x1={scale.pad.left}
                  y1={scale.sy(1)}
                  x2={scale.pad.left + scale.plotW}
                  y2={scale.sy(1)}
                  stroke="var(--accent, #c83200)"
                  strokeWidth="1.2"
                  strokeDasharray="5 5"
                  strokeOpacity="0.65"
                />
                <line
                  x1={scale.pad.left}
                  y1={scale.sy(-1)}
                  x2={scale.pad.left + scale.plotW}
                  y2={scale.sy(-1)}
                  stroke="var(--accent, #c83200)"
                  strokeWidth="1.2"
                  strokeDasharray="5 5"
                  strokeOpacity="0.65"
                />
              </>
            )}

            {/* Vertical n_0 threshold line */}
            {n0 !== null && n0 <= maxN ? (
              <g>
                <line
                  x1={scale.sx(n0)}
                  y1={scale.pad.top}
                  x2={scale.sx(n0)}
                  y2={scale.pad.top + scale.plotH}
                  stroke="var(--def, #2b4c7e)"
                  strokeWidth="1.6"
                  strokeDasharray="5 4"
                />
                <rect
                  x={Math.min(scale.sx(n0) + 4, scale.pad.left + scale.plotW - 58)}
                  y={scale.pad.top + 6}
                  width="54"
                  height="20"
                  rx="4"
                  fill="var(--def, #2b4c7e)"
                />
                <text
                  x={Math.min(scale.sx(n0) + 31, scale.pad.left + scale.plotW - 31)}
                  y={scale.pad.top + 20}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="var(--def-ink, var(--lab-def-ink, #ffffff))"
                >
                  n₀ = {n0}
                </text>
              </g>
            ) : null}

            {/* Sequence points */}
            {points.map((p) => {
              const color = !seq.convergent
                ? 'var(--accent, #c83200)'
                : p.inside
                  ? 'var(--success, #2a7b5f)'
                  : 'var(--accent, #c83200)';
              const isN0 = n0 === p.n;
              return (
                <circle
                  key={p.n}
                  cx={scale.sx(p.n)}
                  cy={scale.sy(p.value)}
                  r={isN0 ? 5.5 : maxN > 55 ? 2.9 : 3.7}
                  fill={color}
                  stroke={isN0 ? 'var(--def, #2b4c7e)' : 'var(--surface, #ffffff)'}
                  strokeWidth={isN0 ? 2 : 0.9}
                >
                  <title>{`n = ${p.n}: aₙ = ${fmtFixed(p.value, 5)}`}</title>
                </circle>
              );
            })}
          </g>
        </svg>

        <div className="math-lab-legend">
          {seq.convergent ? (
            <>
              <span className="math-lab-legend-item">
                <span className="math-lab-swatch" style={{ background: 'var(--success, #2a7b5f)' }} />
                im ε-Streifen ({insideCount})
              </span>
              <span className="math-lab-legend-item">
                <span className="math-lab-swatch" style={{ background: 'var(--accent, #c83200)' }} />
                außerhalb ({outsideCount})
              </span>
              <span className="math-lab-legend-item">
                <span className="math-lab-swatch-line" style={{ background: 'var(--def, #2b4c7e)' }} />
                Grenzwert a &amp; Schranke n₀
              </span>
            </>
          ) : (
            <span className="math-lab-legend-item">
              <span className="math-lab-swatch" style={{ background: 'var(--accent, #c83200)' }} />
              springt dauerhaft zwischen −1 und +1 (divergent)
            </span>
          )}
        </div>
      </div>

      <div className="math-lab-metrics">
        <div className="math-lab-metric" data-tone={seq.convergent ? 'def' : 'accent'}>
          <span className="math-lab-metric-label">Schwellenwert n₀(ε)</span>
          <span className="math-lab-metric-value">
            {seq.convergent ? (n0 !== null ? `n₀ = ${n0}` : '> 100 000') : 'existiert nicht'}
          </span>
        </div>
        <div className="math-lab-metric">
          <span className="math-lab-metric-label">Wert bei n₀</span>
          <span className="math-lab-metric-value">
            {n0 !== null && n0Val !== null ? <>a<sub>{n0}</sub> = {fmtFixed(n0Val, 5)}</> : '—'}
          </span>
        </div>
        <div className="math-lab-metric" data-tone={n0Diff !== null && n0Diff < eps ? 'success' : undefined}>
          <span className="math-lab-metric-label">Abstand |aₙ₀ − a|</span>
          <span className="math-lab-metric-value">
            {n0Diff !== null ? `${fmtFixed(n0Diff, 5)} < ${fmtFixed(eps, 2)}` : '—'}
          </span>
        </div>
        <div className="math-lab-metric">
          <span className="math-lab-metric-label">Letztes Glied a<sub>{maxN}</sub></span>
          <span className="math-lab-metric-value">
            {fmtFixed(points[points.length - 1]?.value ?? 0, 5)}
          </span>
        </div>
      </div>

      {seq.n0Explanation ? (
        <p className="math-lab-note">{seq.n0Explanation(eps, heronA, n0)}</p>
      ) : null}
    </LabContainer>
  );
}
