import { useMemo, useState } from 'react';
import { Check, Copy, Printer, Search } from 'lucide-react';
import type { Chapter, FormulaEntry } from '../types';
import { MathFormula, MathText } from '../components/math/MathText';

interface FormulasPageProps {
  chapters: Chapter[];
  formulas: FormulaEntry[];
  initialChapterId?: number;
  onNotify?: (text: string, tone?: 'success' | 'info' | 'warn') => void;
}

function toPlainFormulaLabel(title: string): string {
  return title
    .replace(/\$/g, '')
    .replace(/\\sqrt\{([^}]+)\}/g, '√$1')
    .replace(/\\varepsilon/g, 'Epsilon')
    .replace(/\\delta/g, 'Delta')
    .replace(/\\mathbb\{([A-Za-z])\}/g, '$1')
    .replace(/\\(exp|sin|cos|tan|log|ln)\b/g, '$1')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function FormulasPage({
  chapters,
  formulas,
  initialChapterId,
  onNotify,
}: FormulasPageProps) {
  const [query, setQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState<string>(
    initialChapterId ? String(initialChapterId) : 'all',
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const chapterMap = useMemo(
    () => new Map(chapters.map((c) => [c.id, c])),
    [chapters],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return formulas.filter((f) => {
      if (chapterFilter !== 'all' && f.chapterId !== Number(chapterFilter)) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        f.title,
        f.latex,
        f.description ?? '',
        f.conditions ?? '',
        ...(f.tags ?? []),
        `kapitel ${f.chapterId}`,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [formulas, query, chapterFilter]);

  const grouped = useMemo(() => {
    const map = new Map<number, FormulaEntry[]>();
    for (const entry of filtered) {
      const list = map.get(entry.chapterId) ?? [];
      list.push(entry);
      map.set(entry.chapterId, list);
    }
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [filtered]);

  const handleCopy = async (entry: FormulaEntry) => {
    try {
      await navigator.clipboard.writeText(entry.latex);
      setCopiedId(entry.id);
      onNotify?.(`LaTeX kopiert: ${toPlainFormulaLabel(entry.title)}`);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === entry.id ? null : cur));
      }, 1600);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div>
      <header className="page-header">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '0.75rem',
          }}
        >
          <div>
            <h1 className="page-title">Formelsammlung</h1>
            <p className="page-subtitle">
              {formulas.length} zentrale Definitionen, Kriterien und Formeln aus allen
              12 Kapiteln: durchsuchbar, kopierbar als LaTeX und druckoptimiert.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary no-print"
            onClick={() => window.print()}
          >
            <Printer size={16} /> Drucken / PDF
          </button>
        </div>
      </header>

      <section className="card filter-bar no-print" aria-label="Formeln filtern">
        <div className="filter-field" style={{ flex: '1 1 260px' }}>
          <label htmlFor="formula-search">Suche (Begriff, Kriterium, Tag, LaTeX)</label>
          <div style={{ position: 'relative' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
                pointerEvents: 'none',
              }}
            />
            <input
              id="formula-search"
              type="search"
              className="input"
              style={{ paddingLeft: 34 }}
              placeholder="z. B. Taylor, Leibniz, Cauchy, Hesse …"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="filter-field" style={{ minWidth: 210 }}>
          <label htmlFor="formula-chapter">Kapitel</label>
          <select
            id="formula-chapter"
            className="select"
            value={chapterFilter}
            onChange={(e) => setChapterFilter(e.target.value)}
          >
            <option value="all">Alle Kapitel ({formulas.length})</option>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((chId) => {
              const ch = chapterMap.get(chId);
              const count = formulas.filter((f) => f.chapterId === chId).length;
              return (
                <option key={chId} value={chId}>
                  Kap. {chId}: {ch ? ch.title : `Kapitel ${chId}`} ({count})
                </option>
              );
            })}
          </select>
        </div>

        <span className="badge tabular-nums" style={{ height: 34 }}>
          {filtered.length} Treffer
        </span>
      </section>

      {grouped.length === 0 ? (
        <div className="empty-state">
          <h3>Keine Formeln gefunden</h3>
          <p>Passe Suchbegriff oder Kapitelfilter an.</p>
        </div>
      ) : (
        grouped.map(([chId, entries]) => {
          const ch = chapterMap.get(chId);
          return (
            <section
              key={chId}
              style={{ marginBottom: '1.6rem' }}
              aria-labelledby={`formula-ch-${chId}`}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid var(--border)',
                  paddingBottom: '0.35rem',
                  marginBottom: '0.75rem',
                }}
              >
                <h2
                  id={`formula-ch-${chId}`}
                  className="serif"
                  style={{ fontSize: '1.22rem' }}
                >
                  Kapitel {chId}
                  {ch ? `: ${ch.title}` : ''}
                </h2>
                {ch && (
                  <a
                    href={`#/kapitel/${chId}`}
                    className="no-print"
                    style={{ fontSize: '0.8rem' }}
                  >
                    Zum Kapitel →
                  </a>
                )}
              </div>

              <div className="formula-grid">
                {entries.map((entry) => (
                  <article key={entry.id} className="formula-card">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '0.5rem',
                      }}
                    >
                      <h3 className="serif" style={{ fontSize: '0.98rem' }}>
                        <MathText text={entry.title} inline />
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        {entry.sectionId && (
                          <span className="script-page-pill">{entry.sectionId}</span>
                        )}
                        <button
                          type="button"
                          className="btn btn-ghost btn-icon no-print"
                          style={{ width: 28, height: 28 }}
                          aria-label={`LaTeX für ${toPlainFormulaLabel(entry.title)} kopieren`}
                          title="LaTeX kopieren"
                          onClick={() => void handleCopy(entry)}
                        >
                          {copiedId === entry.id ? (
                            <Check size={14} color="var(--success)" />
                          ) : (
                            <Copy size={14} />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="formula-latex-box">
                      <MathFormula latex={entry.latex} displayMode />
                    </div>

                    {entry.description && (
                      <div style={{ fontSize: '0.84rem', color: 'var(--text)' }}>
                        <MathText text={entry.description} inline />
                      </div>
                    )}

                    {entry.conditions && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        <strong>Voraussetzung:</strong>{' '}
                        <MathText text={entry.conditions} inline />
                      </div>
                    )}

                    {entry.tags && entry.tags.length > 0 && (
                      <div
                        className="no-print"
                        style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 'auto' }}
                      >
                        {entry.tags.map((tag) => (
                          <span key={tag} className="badge" style={{ fontSize: '0.68rem' }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}
