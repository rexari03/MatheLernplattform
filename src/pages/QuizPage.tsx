import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Shuffle,
  XCircle,
} from 'lucide-react';
import type { Chapter, QuizQuestion } from '../types';
import type { LearningStore } from '../store/useLearningStore';
import { MathText } from '../components/math/MathText';

interface QuizPageProps {
  chapters: Chapter[];
  quizQuestions: QuizQuestion[];
  initialChapterId?: number;
  store: LearningStore;
}

type QuizMode = 'all' | 'wrong' | 'unanswered';

export function parseGermanNumber(raw: string): number {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(',', '.');
  return cleaned === '' ? Number.NaN : Number(cleaned);
}

export function evaluateQuestionAnswer(
  q: QuizQuestion,
  answer: { index?: number; bool?: boolean; numeric?: string },
): boolean {
  if (q.type === 'mcq') {
    return answer.index !== undefined && answer.index === q.correctIndex;
  }
  if (q.type === 'true-false') {
    return answer.bool !== undefined && answer.bool === q.correctBool;
  }
  if (q.type === 'numeric' && typeof q.correctNumber === 'number') {
    const val = parseGermanNumber(answer.numeric ?? '');
    if (!Number.isFinite(val)) return false;
    const tol = q.tolerance ?? 1e-3;
    return Math.abs(val - q.correctNumber) <= tol;
  }
  return false;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function QuizPage({
  chapters,
  quizQuestions,
  initialChapterId,
  store,
}: QuizPageProps) {
  const [chapterFilter, setChapterFilter] = useState<string>(
    initialChapterId ? String(initialChapterId) : 'all',
  );
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [mode, setMode] = useState<QuizMode>('all');
  const [shuffledSeed, setShuffledSeed] = useState(0);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | undefined>(undefined);
  const [selectedBool, setSelectedBool] = useState<boolean | undefined>(undefined);
  const [numericInput, setNumericInput] = useState('');
  const [submitted, setSubmitted] = useState<null | { correct: boolean }>(null);
  const [showHint, setShowHint] = useState(false);

  const chapterMap = useMemo(
    () => new Map(chapters.map((c) => [c.id, c])),
    [chapters],
  );

  const filteredQuestions = useMemo(() => {
    const list = quizQuestions.filter((q) => {
      if (chapterFilter !== 'all' && q.chapterId !== Number(chapterFilter)) {
        return false;
      }
      if (difficultyFilter !== 'all' && q.difficulty !== Number(difficultyFilter)) {
        return false;
      }
      const attempt = store.state.quizAttempts[q.id];
      if (mode === 'wrong') {
        return Boolean(attempt && !attempt.selectedCorrect);
      }
      if (mode === 'unanswered') {
        return !attempt;
      }
      return true;
    });
    return shuffledSeed > 0 ? shuffleArray(list) : list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizQuestions, chapterFilter, difficultyFilter, mode, shuffledSeed]);

  const safeIndex =
    filteredQuestions.length === 0
      ? 0
      : Math.min(currentIndex, filteredQuestions.length - 1);
  const activeQuestion = filteredQuestions[safeIndex];

  const resetInputs = () => {
    setSelectedIndex(undefined);
    setSelectedBool(undefined);
    setNumericInput('');
    setSubmitted(null);
    setShowHint(false);
  };

  const handleFilterChange = (fn: () => void) => {
    fn();
    setCurrentIndex(0);
    resetInputs();
  };

  const handleCheck = () => {
    if (!activeQuestion) return;
    const isCorrect = evaluateQuestionAnswer(activeQuestion, {
      index: selectedIndex,
      bool: selectedBool,
      numeric: numericInput,
    });
    setSubmitted({ correct: isCorrect });
    store.actions.recordQuizAttempt(activeQuestion.id, isCorrect);
  };

  const canSubmit = (() => {
    if (!activeQuestion) return false;
    if (activeQuestion.type === 'mcq') return selectedIndex !== undefined;
    if (activeQuestion.type === 'true-false') return selectedBool !== undefined;
    return Number.isFinite(parseGermanNumber(numericInput));
  })();

  const goTo = (nextIdx: number) => {
    setCurrentIndex(nextIdx);
    resetInputs();
  };

  return (
    <div>
      <header className="page-header">
        <div className="page-eyebrow">Lernkontrolle & Klausurvorbereitung</div>
        <h1 className="page-title">Quiz-Trainer</h1>
        <p className="page-subtitle">
          Trainiere Single-Choice-, Wahr/Falsch- und Rechenaufgaben (Komma oder Punkt
          erlaubt, z. B. <code className="math-inline-code">0,5</code> oder{' '}
          <code className="math-inline-code">0.5</code>) mit sofortiger Erklärung und
          Skriptverweis.
        </p>
      </header>

      {/* Filters */}
      <section className="card filter-bar" aria-label="Quizfilter">
        <div className="filter-field" style={{ flex: '1 1 200px' }}>
          <label htmlFor="quiz-chapter">Kapitel</label>
          <select
            id="quiz-chapter"
            className="select"
            value={chapterFilter}
            onChange={(e) =>
              handleFilterChange(() => setChapterFilter(e.target.value))
            }
          >
            <option value="all">Alle Kapitel ({quizQuestions.length})</option>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((chId) => {
              const count = quizQuestions.filter((q) => q.chapterId === chId).length;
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
          <label htmlFor="quiz-diff">Schwierigkeit</label>
          <select
            id="quiz-diff"
            className="select"
            value={difficultyFilter}
            onChange={(e) =>
              handleFilterChange(() => setDifficultyFilter(e.target.value))
            }
          >
            <option value="all">Alle Stufen</option>
            <option value="1">1 · Grundlagen</option>
            <option value="2">2 · Klausurniveau</option>
            <option value="3">3 · Anspruchsvoll</option>
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="quiz-mode">Modus</label>
          <select
            id="quiz-mode"
            className="select"
            value={mode}
            onChange={(e) =>
              handleFilterChange(() => setMode(e.target.value as QuizMode))
            }
          >
            <option value="all">Alle Fragen</option>
            <option value="wrong">Nur falsch beantwortete</option>
            <option value="unanswered">Noch unbeantwortet</option>
          </select>
        </div>

        <button
          type="button"
          className="btn"
          style={{ height: 40 }}
          onClick={() => handleFilterChange(() => setShuffledSeed((s) => s + 1))}
        >
          <Shuffle size={15} /> Mischen
        </button>
      </section>

      {quizQuestions.length === 0 ? (
        <div className="empty-state">
          <HelpCircle size={28} />
          <h3>Noch keine Quizfragen geladen</h3>
          <p>Sobald die Aufgaben in `src/data/quizzes` eingebunden sind, kannst du hier starten.</p>
        </div>
      ) : !activeQuestion ? (
        <div className="empty-state">
          <CheckCircle2 size={28} color="var(--success)" />
          <h3>Keine Aufgaben in diesem Filter</h3>
          <p>
            {mode === 'wrong'
              ? 'Super — aktuell sind keine falsch beantworteten Fragen offen!'
              : mode === 'unanswered'
                ? 'Alle Fragen dieses Filters wurden bereits bearbeitet.'
                : 'Wähle ein anderes Kapitel oder eine andere Schwierigkeit.'}
          </p>
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: 12 }}
            onClick={() =>
              handleFilterChange(() => {
                setMode('all');
                setDifficultyFilter('all');
              })
            }
          >
            Filter zurücksetzen
          </button>
        </div>
      ) : (
        <section className="card" aria-label="Aktuelle Quizfrage">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.9rem',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <span className="badge badge-def">
                Kapitel {activeQuestion.chapterId}
                {activeQuestion.sectionId ? ` · ${activeQuestion.sectionId}` : ''}
              </span>
              <span
                className={`badge ${
                  activeQuestion.difficulty === 3
                    ? 'badge-danger'
                    : activeQuestion.difficulty === 2
                      ? 'badge-warn'
                      : 'badge-success'
                }`}
              >
                Stufe {activeQuestion.difficulty}
              </span>
              <span className="badge">
                {activeQuestion.type === 'mcq'
                  ? 'Single Choice'
                  : activeQuestion.type === 'true-false'
                    ? 'Wahr / Falsch'
                    : 'Rechenaufgabe'}
              </span>
            </div>
            <span className="mono tabular-nums" style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Frage {safeIndex + 1} / {filteredQuestions.length}
            </span>
          </div>

          <div style={{ fontSize: '1.08rem', lineHeight: 1.6, marginBottom: '1.15rem' }}>
            <MathText text={activeQuestion.prompt} />
          </div>

          {/* MCQ */}
          {activeQuestion.type === 'mcq' && activeQuestion.options && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {activeQuestion.options.map((option, idx) => {
                let cls = 'quiz-option';
                if (submitted) {
                  if (idx === activeQuestion.correctIndex) cls += ' correct';
                  else if (idx === selectedIndex) cls += ' incorrect';
                } else if (idx === selectedIndex) {
                  cls += ' selected';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    className={cls}
                    disabled={submitted !== null}
                    onClick={() => setSelectedIndex(idx)}
                  >
                    <span className="quiz-option-key">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span style={{ flex: 1 }}>
                      <MathText text={option} inline />
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* True / False */}
          {activeQuestion.type === 'true-false' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.7rem' }}>
              {[
                { val: true, label: 'Wahr' },
                { val: false, label: 'Falsch' },
              ].map((opt) => {
                let cls = 'quiz-option';
                if (submitted) {
                  if (opt.val === activeQuestion.correctBool) cls += ' correct';
                  else if (opt.val === selectedBool) cls += ' incorrect';
                } else if (opt.val === selectedBool) {
                  cls += ' selected';
                }
                return (
                  <button
                    key={String(opt.val)}
                    type="button"
                    className={cls}
                    disabled={submitted !== null}
                    onClick={() => setSelectedBool(opt.val)}
                  >
                    <span className="quiz-option-key">{opt.val ? 'W' : 'F'}</span>
                    <span style={{ fontWeight: 700 }}>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Numeric */}
          {activeQuestion.type === 'numeric' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!submitted && canSubmit) handleCheck();
              }}
              style={{ maxWidth: 340 }}
            >
              <label
                htmlFor="quiz-numeric-input"
                style={{
                  display: 'block',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  marginBottom: 4,
                }}
              >
                Dein Zahlenwert (Komma oder Punkt)
              </label>
              <input
                id="quiz-numeric-input"
                type="text"
                inputMode="decimal"
                className="input mono tabular-nums"
                placeholder="z. B. 0,5 oder -2.25"
                disabled={submitted !== null}
                value={numericInput}
                onChange={(e) => setNumericInput(e.target.value)}
              />
              {submitted && typeof activeQuestion.correctNumber === 'number' && (
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 6 }}>
                  Exakter Wert:{' '}
                  <strong className="mono">
                    {String(activeQuestion.correctNumber).replace('.', ',')}
                  </strong>
                  {activeQuestion.tolerance
                    ? ` (Toleranz ±${activeQuestion.tolerance})`
                    : ''}
                </p>
              )}
            </form>
          )}

          {/* Hint */}
          {activeQuestion.hint && !submitted && (
            <div style={{ marginTop: '0.9rem' }}>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setShowHint((h) => !h)}
              >
                <Lightbulb size={14} color="var(--warn)" />
                {showHint ? 'Hinweis ausblenden' : 'Hinweis anzeigen'}
              </button>
              {showHint && (
                <div
                  className="card-muted"
                  style={{ marginTop: 6, fontSize: '0.9rem', padding: '0.7rem 0.9rem' }}
                >
                  <MathText text={activeQuestion.hint} />
                </div>
              )}
            </div>
          )}

          {/* Action bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.65rem',
              marginTop: '1.2rem',
            }}
          >
            <button
              type="button"
              className="btn"
              disabled={safeIndex === 0}
              onClick={() => goTo(safeIndex - 1)}
            >
              <ArrowLeft size={16} /> Zurück
            </button>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {!submitted ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!canSubmit}
                  onClick={handleCheck}
                >
                  Antwort prüfen
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() =>
                    safeIndex < filteredQuestions.length - 1
                      ? goTo(safeIndex + 1)
                      : goTo(0)
                  }
                >
                  {safeIndex < filteredQuestions.length - 1
                    ? 'Nächste Frage'
                    : 'Nochmal von vorn'}
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Feedback */}
          {submitted && (
            <div
              className={`feedback-box ${submitted.correct ? 'correct' : 'incorrect'}`}
              role="status"
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontWeight: 700,
                  marginBottom: 6,
                  color: submitted.correct ? 'var(--success)' : 'var(--danger)',
                }}
              >
                {submitted.correct ? (
                  <>
                    <CheckCircle2 size={18} /> Richtig!
                  </>
                ) : (
                  <>
                    <XCircle size={18} /> Noch nicht ganz richtig
                  </>
                )}
                {activeQuestion.scriptRef && (
                  <span
                    className="script-page-pill"
                    style={{ marginLeft: 'auto', color: 'var(--text-muted)' }}
                  >
                    Skript: {activeQuestion.scriptRef}
                  </span>
                )}
              </div>
              <div style={{ fontSize: '0.93rem' }}>
                <MathText text={activeQuestion.explanation} />
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
