import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Layers, RotateCw } from 'lucide-react';
import type { Chapter, Flashcard, FlashcardCategory } from '../types';
import {
  isFlashcardDue,
  type FlashcardRating,
  type LearningStore,
} from '../store/useLearningStore';
import { MathText } from '../components/math/MathText';

interface FlashcardsPageProps {
  chapters: Chapter[];
  flashcards: Flashcard[];
  initialChapterId?: number;
  store: LearningStore;
}

const CATEGORY_LABELS: Record<FlashcardCategory, string> = {
  definition: 'Definition',
  theorem: 'Satz',
  formula: 'Formel',
  example: 'Beispiel',
  pitfall: 'Klausurfalle',
  'proof-idea': 'Beweisidee',
};

function formatDueDate(iso: string | undefined): string {
  if (!iso) return 'Jetzt fällig';
  const d = new Date(iso);
  if (d.getTime() <= Date.now()) return 'Jetzt fällig';
  return d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function FlashcardsPage({
  chapters,
  flashcards,
  initialChapterId,
  store,
}: FlashcardsPageProps) {
  const [chapterFilter, setChapterFilter] = useState<string>(
    initialChapterId ? String(initialChapterId) : 'all',
  );
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [mode, setMode] = useState<'due' | 'all'>('due');
  const [flipped, setFlipped] = useState(false);
  const [cursor, setCursor] = useState(0);
  const [sessionReviewed, setSessionReviewed] = useState(0);

  const chapterMap = useMemo(
    () => new Map(chapters.map((c) => [c.id, c])),
    [chapters],
  );

  const filtered = useMemo(() => {
    const base = flashcards.filter((card) => {
      if (chapterFilter !== 'all' && card.chapterId !== Number(chapterFilter)) {
        return false;
      }
      if (categoryFilter !== 'all' && card.category !== categoryFilter) {
        return false;
      }
      return true;
    });

    if (mode === 'due') {
      const now = Date.now();
      return base
        .filter((card) => isFlashcardDue(store.state.flashcards[card.id], now))
        .sort((a, b) => {
          const da = store.state.flashcards[a.id]?.dueAt ?? '';
          const db = store.state.flashcards[b.id]?.dueAt ?? '';
          return da.localeCompare(db);
        });
    }
    return base;
  }, [flashcards, chapterFilter, categoryFilter, mode, store.state.flashcards]);

  const activeCard =
    filtered.length === 0 ? undefined : filtered[cursor % filtered.length];
  const activeSrs = activeCard ? store.state.flashcards[activeCard.id] : undefined;

  const handleRate = (rating: FlashcardRating) => {
    if (!activeCard) return;
    store.actions.reviewFlashcard(activeCard.id, rating);
    setFlipped(false);
    setSessionReviewed((n) => n + 1);
    if (mode === 'all') {
      setCursor((c) => c + 1);
    } else {
      setCursor(0);
    }
  };

  // Keyboard shortcuts: Space/Enter flip, 1..4 rate
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') {
        return;
      }
      if (!activeCard) return;

      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        handleRate(Number(e.key) as FlashcardRating);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Box distribution summary
  const boxCounts = useMemo(() => {
    const counts = [0, 0, 0, 0, 0];
    for (const card of flashcards) {
      const box = store.state.flashcards[card.id]?.box ?? 1;
      counts[Math.min(4, Math.max(0, box - 1))] += 1;
    }
    return counts;
  }, [flashcards, store.state.flashcards]);

  return (
    <div>
      <header className="page-header">
        <div className="page-eyebrow">Spaced Repetition · Leitner-System (Boxen 1–5)</div>
        <h1 className="page-title">Karteikarten</h1>
        <p className="page-subtitle">
          Wiederhole Definitionen, Sätze, Formeln und Klausurfallen im optimalen Intervall
          (0 / 1 / 3 / 7 / 16 Tage). Tastenkürzel: <code className="math-inline-code">Leertaste</code>{' '}
          umdrehen, <code className="math-inline-code">1</code>–<code className="math-inline-code">4</code> bewerten.
        </p>
      </header>

      {/* Filters */}
      <section className="card filter-bar" aria-label="Karteikarten filtern">
        <div className="filter-field" style={{ flex: '1 1 200px' }}>
          <label htmlFor="fc-chapter">Kapitel</label>
          <select
            id="fc-chapter"
            className="select"
            value={chapterFilter}
            onChange={(e) => {
              setChapterFilter(e.target.value);
              setCursor(0);
              setFlipped(false);
            }}
          >
            <option value="all">Alle Kapitel ({flashcards.length})</option>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((chId) => {
              const count = flashcards.filter((c) => c.chapterId === chId).length;
              if (count === 0) return null;
              const ch = chapterMap.get(chId);
              return (
                <option key={chId} value={chId}>
                  Kap. {chId}: {ch ? ch.title : `Kapitel ${chId}`} ({count})
                </option>
              );
            })}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="fc-category">Kategorie</label>
          <select
            id="fc-category"
            className="select"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setCursor(0);
              setFlipped(false);
            }}
          >
            <option value="all">Alle Kategorien</option>
            {(Object.keys(CATEGORY_LABELS) as FlashcardCategory[]).map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_LABELS[cat]}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="fc-mode">Stapel</label>
          <select
            id="fc-mode"
            className="select"
            value={mode}
            onChange={(e) => {
              setMode(e.target.value as 'due' | 'all');
              setCursor(0);
              setFlipped(false);
            }}
          >
            <option value="due">Fällige zuerst</option>
            <option value="all">Alle Karten</option>
          </select>
        </div>

        <span className="badge badge-def tabular-nums" style={{ height: 34 }}>
          Heute gelernt: {sessionReviewed}
        </span>
      </section>

      {/* Leitner Box Summary */}
      {flashcards.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
            gap: '0.45rem',
            marginBottom: '1rem',
          }}
          aria-label="Verteilung auf Leitner-Boxen"
        >
          {boxCounts.map((count, i) => (
            <div
              key={i}
              className="card-muted"
              style={{ padding: '0.45rem 0.6rem', textAlign: 'center' }}
            >
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                Box {i + 1}
              </div>
              <div className="mono tabular-nums" style={{ fontWeight: 800, fontSize: '1.05rem' }}>
                {count}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Card Stage */}
      {flashcards.length === 0 ? (
        <div className="empty-state">
          <Layers size={28} />
          <h3>Noch keine Karteikarten geladen</h3>
          <p>Sobald die Stapel in `src/data/flashcards` eingebunden sind, kannst du loslegen.</p>
        </div>
      ) : !activeCard ? (
        <div className="empty-state">
          <CheckCircle2 size={32} color="var(--success)" />
          <h3>Alle fälligen Karten erledigt!</h3>
          <p>
            Du hast in dieser Sitzung <strong>{sessionReviewed}</strong> Karten wiederholt.
            Wechsle zu „Alle Karten“, um weiter zu üben.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: 12 }}
            onClick={() => setMode('all')}
          >
            Alle Karten anzeigen
          </button>
        </div>
      ) : (
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              maxWidth: 680,
              margin: '0 auto 0.45rem',
              fontSize: '0.82rem',
              color: 'var(--text-muted)',
            }}
          >
            <span>
              Verbleibend im Stapel: <strong className="tabular-nums">{filtered.length}</strong>
            </span>
            <span>
              Box {activeSrs?.box ?? 1} · {formatDueDate(activeSrs?.dueAt)}
            </span>
          </div>

          <div className="flashcard-stage">
            <div
              className={`flashcard-inner${flipped ? ' flipped' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={
                flipped
                  ? 'Antwortseite. Drücke Leertaste, um zur Frage zurückzukehren.'
                  : 'Frageseite. Drücke Leertaste, um die Antwort aufzudecken.'
              }
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
            >
              {/* Front */}
              <div className="flashcard-face front">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <span className="badge badge-accent">
                    {CATEGORY_LABELS[activeCard.category]}
                  </span>
                  <span className="badge">
                    Kap. {activeCard.chapterId}
                    {activeCard.scriptRef ? ` · ${activeCard.scriptRef}` : ''}
                  </span>
                </div>
                <div className="flashcard-content">
                  <MathText text={activeCard.front} />
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <RotateCw size={14} /> Klicken oder Leertaste für Antwort
                </div>
              </div>

              {/* Back */}
              <div className="flashcard-face back">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <span className="badge badge-def">Antwort</span>
                  {activeCard.scriptRef && (
                    <span className="script-page-pill">{activeCard.scriptRef}</span>
                  )}
                </div>
                <div className="flashcard-content" style={{ fontSize: '0.98rem' }}>
                  <MathText text={activeCard.back} />
                </div>
                <div
                  style={{
                    textAlign: 'center',
                    fontSize: '0.78rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  Wie sicher saß die Antwort? (Tasten 1–4)
                </div>
              </div>
            </div>
          </div>

          {!flipped ? (
            <div style={{ textAlign: 'center', marginTop: '0.8rem' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setFlipped(true)}
              >
                <RotateCw size={16} /> Antwort aufdecken
              </button>
            </div>
          ) : (
            <div className="srs-rating-row" role="group" aria-label="Antwort bewerten">
              <button
                type="button"
                className="srs-btn again"
                onClick={() => handleRate(1)}
              >
                1 · Nochmal
                <span>Box 1 (10 Min)</span>
              </button>
              <button
                type="button"
                className="srs-btn hard"
                onClick={() => handleRate(2)}
              >
                2 · Schwer
                <span>Bald wieder</span>
              </button>
              <button
                type="button"
                className="srs-btn good"
                onClick={() => handleRate(3)}
              >
                3 · Gut
                <span>Nächste Box</span>
              </button>
              <button
                type="button"
                className="srs-btn easy"
                onClick={() => handleRate(4)}
              >
                4 · Einfach
                <span>+2 Boxen</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
