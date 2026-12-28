import { useId, useMemo, useState } from 'react';
import { LabContainer } from './LabContainer';
import { LabSlider, SvgAxes, Tex, createPlotScale, fmt, fmtFixed } from './labMath';

type SeriesId = 'geometric' | 'harmonic-alpha' | 'alt-harmonic' | 'telescoping';
type ViewMode = 'both' | 'sums' | 'terms';

/** High-accuracy Riemann zeta(alpha) for alpha > 1 using Euler-Maclaurin expansion. */
function riemannZeta(alpha: number): number {
  const M = 100;
  let sum = 0;
  for (let k = 1; k < M; k++) {
    sum += 1 / Math.pow(k, alpha);
  }
  const m1 = Math.pow(M, 1 - alpha) / (alpha - 1);
  const m2 = 0.5 / Math.pow(M, alpha);
  const m3 = alpha / (12 * Math.pow(M, alpha + 1));
  const m4 = -(alpha * (alpha + 1) * (alpha + 2)) / (720 * Math.pow(M, alpha + 3));
  return sum + m1 + m2 + m3 + m4;
}

export function SeriesPartialSumsLab() {
  const clipSumId = useId();
  const clipTermId = useId();
  const [seriesId, setSeriesId] = useState<SeriesId>('geometric');
  const [n, setN] = useState(20);
  const [q, setQ] = useState(0.6);
  const [alpha, setAlpha] = useState(2.0);
  const [viewMode, setViewMode] = useState<ViewMode>('both');

  const meta = useMemo(() => {
    if (seriesId === 'geometric') {
      const conv = Math.abs(q) < 1;
      const lim = conv ? 1 / (1 - q) : null;
      return {
        startK: 0,
        formulaLatex: String.raw`s_n = \sum_{k=0}^{n} q^k \quad (q = ${fmt(q, 2)})`,
        convergent: conv,
        limit: lim,
        limitNote: conv
          ? String.raw`\frac{1}{1 - (${fmt(q, 2)})} = ${fmtFixed(lim!, 5)}`
          : q === 1
            ? String.raw`\text{divergent } (s_n = n + 1 \to \infty)`
            : q > 1
              ? String.raw`\text{divergent } (q > 1)`
              : String.raw`\text{divergent } (q \le -1)`,
        explanation: conv
          ? 'Geometrische Reihe konvergiert für |q| < 1 exakt gegen 1/(1−q).'
          : 'Notwendige Bedingung a_k → 0 ist für |q| ≥ 1 verletzt: die Reihe divergiert!',
        term: (k: number) => Math.pow(q, k),
      };
    }

    if (seriesId === 'harmonic-alpha') {
      const conv = alpha > 1;
      const lim = conv ? riemannZeta(alpha) : null;
      let special = '';
      if (Math.abs(alpha - 2) < 1e-6) special = String.raw` = \frac{\pi^2}{6}`;
      else if (Math.abs(alpha - 1) < 1e-6) special = String.raw`\text{ (harmonische Reihe — divergiert!)}`;
      return {
        startK: 1,
        formulaLatex: String.raw`s_n = \sum_{k=1}^{n} \frac{1}{k^{\alpha}} \quad (\alpha = ${fmt(alpha, 1)})`,
        convergent: conv,
        limit: lim,
        limitNote: conv
          ? String.raw`\zeta(${fmt(alpha, 1)})${special} \approx ${fmtFixed(lim!, 5)}`
          : String.raw`\text{divergent } (\alpha \le 1)${special}`,
        explanation: conv
          ? 'Allgemeine harmonische (p-)Reihe konvergiert für α > 1 (Integral-/Verdichtungskriterium).'
          : 'Achtung Klausurfalle: Obwohl 1/k^α → 0 gilt, divergiert die Reihe für alle α ≤ 1!',
        term: (k: number) => 1 / Math.pow(k, alpha),
      };
    }

    if (seriesId === 'alt-harmonic') {
      return {
        startK: 1,
        formulaLatex: String.raw`s_n = \sum_{k=1}^{n} \frac{(-1)^{k-1}}{k} \;\longrightarrow\; \ln 2`,
        convergent: true,
        limit: Math.LN2,
        limitNote: String.raw`\ln 2 \approx ${fmtFixed(Math.LN2, 5)}`,
        explanation: 'Konvergiert nach dem Leibniz-Kriterium (bedingt, nicht absolut!). Partialsummen pendeln um ln 2.',
        term: (k: number) => (k % 2 === 1 ? 1 : -1) / k,
      };
    }

    return {
      startK: 1,
      formulaLatex: String.raw`s_n = \sum_{k=1}^{n} \frac{1}{k(k+1)} = 1 - \frac{1}{n+1} \;\longrightarrow\; 1`,
      convergent: true,
      limit: 1,
      limitNote: String.raw`1`,
      explanation: 'Teleskopreihe: Partialbruchzerlegung 1/k − 1/(k+1) lässt alle Zwischenglieder wegfallen.',
      term: (k: number) => 1 / (k * (k + 1)),
    };
  }, [seriesId, q, alpha]);

  const data = useMemo(() => {
    const terms: Array<{ k: number; ak: number; sk: number }> = [];
    let running = 0;
    let sMin = 0;
    let sMax = 0;
    let tMin = 0;
    let tMax = 0;

    for (let k = meta.startK; k <= n; k++) {
      const ak = meta.term(k);
      running += ak;
      terms.push({ k, ak, sk: running });
      sMin = Math.min(sMin, running);
      sMax = Math.max(sMax, running);
      tMin = Math.min(tMin, ak);
      tMax = Math.max(tMax, ak);
    }

    if (meta.limit !== null) {
      sMin = Math.min(sMin, meta.limit);
      sMax = Math.max(sMax, meta.limit);
    }

    const sPad = (sMax - sMin || 1) * 0.14;
    const tPad = (tMax - tMin || 1) * 0.16;

    return {
      terms,
      lastSk: terms[terms.length - 1]?.sk ?? 0,
      lastAk: terms[terms.length - 1]?.ak ?? 0,
      sMin: sMin - sPad,
      sMax: sMax + sPad,
      tMin: tMin < 0 ? tMin - tPad : 0,
      tMax: tMax + tPad,
    };
  }, [meta, n]);

  const sumScale = useMemo(
    () => createPlotScale(meta.startK - 0.6, n + 0.8, data.sMin, data.sMax, 520, 300, { top: 20, right: 18, bottom: 38, left: 54 }),
    [meta.startK, n, data.sMin, data.sMax],
  );

  const termScale = useMemo(
    () => createPlotScale(meta.startK - 0.6, n + 0.8, data.tMin, data.tMax, 520, 300, { top: 20, right: 18, bottom: 38, left: 54 }),
    [meta.startK, n, data.tMin, data.tMax],
  );

  const pathPartialSums = useMemo(
    () =>
      data.terms
        .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${sumScale.sx(pt.k).toFixed(2)} ${sumScale.sy(pt.sk).toFixed(2)}`)
        .join(' '),
    [data.terms, sumScale],
  );

  const zeroTermY = termScale.sy(0);
  const barWidth = Math.max(2, Math.min(18, (termScale.plotW / Math.max(1, data.terms.length)) * 0.72));

  const handleReset = () => {
    setSeriesId('geometric');
    setN(20);
    setQ(0.6);
    setAlpha(2.0);
    setViewMode('both');
  };

  return (
    <LabContainer
      eyebrow="Kapitel 3 & 4 · Unendliche Reihen"
      title="Partialsummen & Reihen"
      subtitle="Vergleiche die Konvergenz der Partialsummen sₙ mit den einzelnen Reihengliedern aₖ."
      onReset={handleReset}
      headerActions={
        <div className="math-lab-tabs" role="group" aria-label="Ansicht wählen">
          {(
            [
              ['both', 'Nebeneinander'],
              ['sums', 'Nur sₙ'],
              ['terms', 'Nur aₖ'],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              className="math-lab-tab"
              aria-selected={viewMode === mode}
              onClick={() => setViewMode(mode)}
            >
              {label}
            </button>
          ))}
        </div>
      }
    >
      <div className="math-lab-pills" role="group" aria-label="Reihe wählen">
        <button type="button" className="math-lab-pill" aria-pressed={seriesId === 'geometric'} onClick={() => setSeriesId('geometric')}>
          Geometrische Reihe <Tex math="\sum q^k" />
        </button>
        <button type="button" className="math-lab-pill" aria-pressed={seriesId === 'harmonic-alpha'} onClick={() => setSeriesId('harmonic-alpha')}>
          Allg. harmonisch <Tex math="\sum \tfrac{1}{k^\alpha}" />
        </button>
        <button type="button" className="math-lab-pill" aria-pressed={seriesId === 'alt-harmonic'} onClick={() => setSeriesId('alt-harmonic')}>
          Alt. harmonisch <Tex math="\sum \tfrac{(-1)^{k-1}}{k}" />
        </button>
        <button type="button" className="math-lab-pill" aria-pressed={seriesId === 'telescoping'} onClick={() => setSeriesId('telescoping')}>
          Teleskop <Tex math="\sum \tfrac{1}{k(k+1)}" />
        </button>
      </div>

      <div className="math-lab-formula-box">
        <Tex math={meta.formulaLatex} display />
      </div>

      <div className="math-lab-controls">
        <LabSlider
          label={<>Obere Summationsgrenze <Tex math="n" /></>}
          value={n}
          min={1}
          max={60}
          step={1}
          valueText={`${n}`}
          onChange={setN}
        />
        {seriesId === 'geometric' ? (
          <LabSlider
            label={<>Quotient <Tex math="q" /></>}
            value={q}
            min={-0.95}
            max={1.15}
            step={0.05}
            tone={Math.abs(q) < 1 ? 'success' : 'accent'}
            valueText={fmtFixed(q, 2)}
            onChange={setQ}
            hint="Konvergent genau für |q| < 1"
          />
        ) : null}
        {seriesId === 'harmonic-alpha' ? (
          <LabSlider
            label={<>Exponent <Tex math="\alpha" /></>}
            value={alpha}
            min={0.3}
            max={3.0}
            step={0.1}
            tone={alpha > 1 ? 'success' : 'accent'}
            valueText={fmtFixed(alpha, 1)}
            onChange={setAlpha}
            hint="Konvergent genau für α > 1"
          />
        ) : null}
      </div>

      <div className="math-lab-status" data-tone={meta.convergent ? 'success' : 'accent'}>
        <span>{meta.convergent ? 'Konvergent:' : 'Divergent:'}</span>
        <Tex math={meta.limitNote} />
      </div>

      <div className={viewMode === 'both' ? 'math-lab-plot-grid' : undefined}>
        {viewMode === 'both' || viewMode === 'sums' ? (
          <div className="math-lab-plot-wrap">
            <div className="math-lab-plot-caption">
              <span>Partialsummen <Tex math="s_k" /></span>
              {meta.limit !== null ? <span>Grenzwert <Tex math="s" /> (gestrichelt)</span> : <span>kein endlicher Grenzwert</span>}
            </div>
            <svg
              className="math-lab-svg"
              viewBox={`0 0 ${sumScale.width} ${sumScale.height}`}
              role="img"
              aria-label={`Partialsummen s_k bis n gleich ${n}`}
            >
              <SvgAxes scale={sumScale} xLabel="k" yLabel="sₖ" clipId={clipSumId} formatX={(v) => `${Math.round(v)}`} />
              <g clipPath={`url(#${clipSumId})`}>
                {meta.limit !== null ? (
                  <line
                    x1={sumScale.pad.left}
                    y1={sumScale.sy(meta.limit)}
                    x2={sumScale.pad.left + sumScale.plotW}
                    y2={sumScale.sy(meta.limit)}
                    stroke="var(--success, #2a7b5f)"
                    strokeWidth="1.8"
                    strokeDasharray="6 4"
                  />
                ) : null}
                <path d={pathPartialSums} fill="none" stroke="var(--def, #2b4c7e)" strokeWidth="2" />
                {data.terms.map((pt) => {
                  const isLast = pt.k === n;
                  return (
                    <circle
                      key={pt.k}
                      cx={sumScale.sx(pt.k)}
                      cy={sumScale.sy(pt.sk)}
                      r={isLast ? 5 : data.terms.length > 35 ? 2.4 : 3.2}
                      fill={isLast ? 'var(--accent, #c83200)' : 'var(--def, #2b4c7e)'}
                      stroke="var(--surface, #ffffff)"
                      strokeWidth="0.9"
                    >
                      <title>{`k = ${pt.k}: sₖ = ${fmtFixed(pt.sk, 5)}`}</title>
                    </circle>
                  );
                })}
              </g>
            </svg>
          </div>
        ) : null}

        {viewMode === 'both' || viewMode === 'terms' ? (
          <div className="math-lab-plot-wrap">
            <div className="math-lab-plot-caption">
              <span>Einzelglieder <Tex math="a_k" /></span>
              <span>grün: ≥ 0, rot: &lt; 0</span>
            </div>
            <svg
              className="math-lab-svg"
              viewBox={`0 0 ${termScale.width} ${termScale.height}`}
              role="img"
              aria-label={`Einzelglieder a_k bis n gleich ${n}`}
            >
              <SvgAxes scale={termScale} xLabel="k" yLabel="aₖ" clipId={clipTermId} formatX={(v) => `${Math.round(v)}`} />
              <g clipPath={`url(#${clipTermId})`}>
                {data.terms.map((pt) => {
                  const x = termScale.sx(pt.k) - barWidth / 2;
                  const yVal = termScale.sy(pt.ak);
                  const y = Math.min(zeroTermY, yVal);
                  const h = Math.max(1.2, Math.abs(zeroTermY - yVal));
                  return (
                    <rect
                      key={pt.k}
                      x={x}
                      y={y}
                      width={barWidth}
                      height={h}
                      rx={Math.min(2, barWidth / 3)}
                      fill={pt.ak >= 0 ? 'var(--success, #2a7b5f)' : 'var(--accent, #c83200)'}
                      fillOpacity={pt.k === n ? 0.95 : 0.72}
                    >
                      <title>{`k = ${pt.k}: aₖ = ${fmtFixed(pt.ak, 5)}`}</title>
                    </rect>
                  );
                })}
              </g>
            </svg>
          </div>
        ) : null}
      </div>

      <div className="math-lab-metrics">
        <div className="math-lab-metric" data-tone="def">
          <span className="math-lab-metric-label">Partialsumme s<sub>{n}</sub></span>
          <span className="math-lab-metric-value">{fmtFixed(data.lastSk, 5)}</span>
        </div>
        <div className="math-lab-metric">
          <span className="math-lab-metric-label">Letztes Glied a<sub>{n}</sub></span>
          <span className="math-lab-metric-value">{fmtFixed(data.lastAk, 5)}</span>
        </div>
        <div className="math-lab-metric" data-tone={meta.convergent ? 'success' : 'accent'}>
          <span className="math-lab-metric-label">Grenzwert s</span>
          <span className="math-lab-metric-value">
            {meta.limit !== null ? fmtFixed(meta.limit, 5) : 'divergent'}
          </span>
        </div>
        <div className="math-lab-metric">
          <span className="math-lab-metric-label">Restfehler |s − s<sub>{n}</sub>|</span>
          <span className="math-lab-metric-value">
            {meta.limit !== null ? fmtFixed(Math.abs(meta.limit - data.lastSk), 5) : '—'}
          </span>
        </div>
      </div>

      <p className="math-lab-note">{meta.explanation}</p>
    </LabContainer>
  );
}
