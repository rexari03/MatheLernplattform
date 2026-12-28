import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flag,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { Chapter, ExamResult, QuizQuestion } from '../types';
import type { LearningStore } from '../store/useLearningStore';
import { MathText } from '../components/math/MathText';
import { ModalDialog } from '../components/common/ModalDialog';
import { evaluateQuestionAnswer } from './QuizPage';

interface ExamPageProps {
  chapters: Chapter[];
  quizQuestions: QuizQuestion[];
  store: LearningStore;
}

type ExamAnswer = { index?: number; bool?: boolean; numeric?: string };

function germanGrade(pct: number): string {
  if (pct >= 95) return '1,0';
  if (pct >= 90) return '1,3';
  if (pct >= 85) return '1,7';
  if (pct >= 80) return '2,0';
  if (pct >= 75) return '2,3';
  if (pct >= 70) return '2,7';
  if (pct >= 65) return '3,0';
  if (pct >= 60) return '3,3';
  if (pct >= 55) return '3,7';
  if (pct >= 50) return '4,0';
  return '5,0';
}

function formatTimer(seconds: number): string {
  const s = Math.max(0, seconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function ExamPage({ chapters, quizQuestions, store }: ExamPageProps) {
  const [phase, setPhase] = useState<'setup' | 'running' | 'result'>('setup');
  const [questionCount, setQuestionCount] = useState(20);
  const [durationMinutes, setDurationMinutes] = useState(90);
  const [selectedChapters, setSelectedChapters] = useState<number[]>(
    Array.from({ length: 12 }, (_, i) => i + 1),
  );

  const [examQuestions, setExamQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, ExamAnswer>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(90 * 60);
  const [startedAt, setStartedAt] = useState<number>(0);
  const [submitDialogOpen, setSubmitDialogOpen] = useState(false);
  const [lastResult, setLastResult] = useState<ExamResult | null>(null);

  const chapterMap = useMemo(
    () => new Map(chapters.map((c) => [c.id, c])),
    [chapters],
  );

  const availablePool = useMemo(
    () => quizQuestions.filter((q) => selectedChapters.includes(q.chapterId)),
    [quizQuestions, selectedChapters],
  );

  const finishExam = () => {
    const durationSeconds = Math.max(
      1,
      Math.round((Date.now() - startedAt) / 1000),
    );
    const byChapter: Record<number, { total: number; correct: number }> = {};
    let correctCount = 0;

    for (const q of examQuestions) {
      const ok = evaluateQuestionAnswer(q, answers[q.id] ?? {});
      if (ok) correctCount += 1;
      if (!byChapter[q.chapterId]) byChapter[q.chapterId] = { total: 0, correct: 0 };
      byChapter[q.chapterId].total += 1;
      if (ok) byChapter[q.chapterId].correct += 1;
      store.actions.recordQuizAttempt(q.id, ok);
    }

    const result: ExamResult = {
      id: `exam-${Date.now()}`,
      date: new Date().toISOString(),
      durationSeconds,
      chapterIds: selectedChapters,
      totalQuestions: examQuestions.length,
      correctCount,
      byChapter,
    };

    store.actions.recordExamResult(result);
    setLastResult(result);
    setSubmitDialogOpen(false);
    setPhase('result');
  };

  // Timer tick during running exam
  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  // Auto-submit when timer hits 0
  useEffect(() => {
    if (phase === 'running' && remainingSeconds === 0 && examQuestions.length > 0) {
      finishExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds, phase]);

  const startExam = () => {
    const pool = shuffle(availablePool).slice(
      0,
      Math.min(questionCount, availablePool.length),
    );
    if (pool.length === 0) return;
    setExamQuestions(pool);
    setAnswers({});
    setFlagged([]);
    setCurrentIdx(0);
    setRemainingSeconds(durationMinutes * 60);
    setStartedAt(Date.now());
    setPhase('running');
  };

  const toggleChapter = (chId: number) => {
    setSelectedChapters((prev) =>
      prev.includes(chId) ? prev.filter((id) => id !== chId) : [...prev, chId].sort((a, b) => a - b),
    );
  };

  const isAnswered = (q: QuizQuestion) => {
    const a = answers[q.id];
    if (!a) return false;
    if (q.type === 'mcq') return a.index !== undefined;
    if (q.type === 'true-false') return a.bool !== undefined;
    return (a.numeric ?? '').trim() !== '';
  };

  if (quizQuestions.length === 0) {
    return (
      <div>
        <header className="page-header">
          <div className="page-eyebrow">Realistische Klausursimulation</div>
          <h1 className="page-title">Probeklausur</h1>
        </header>
        <div className="empty-state">
          <ClipboardCheck size={28} />
          <h3>Noch keine Klausurfragen verfügbar</h3>
          <p>Sobald die Aufgaben in `src/data/quizzes` eingebunden sind, kannst du hier eine Probeklausur starten.</p>
        </div>
      </div>
    );
  }

  // SETUP VIEW
  if (phase === 'setup') {
    return (
      <div>
        <header className="page-header">
          <div className="page-eyebrow">Realistische Klausursimulation</div>
          <h1 className="page-title">Probeklausur</h1>
          <p className="page-subtitle">
            Stelle dir deine eigene Prüfung mit Timer, Fragen-Navigator, Notenschätzung
            und Schwachstellenanalyse nach Kapitel zusammen.
          </p>
        </header>

        <section className="card" style={{ marginBottom: '1.35rem' }}>
          <h2 className="serif" style={{ fontSize: '1.22rem', marginBottom: '0.9rem' }}>
            Prüfung konfigurieren
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '0.9rem',
              marginBottom: '1.1rem',
            }}
          >
            <div className="filter-field">
              <label htmlFor="exam-count">Anzahl Aufgaben</label>
              <select
                id="exam-count"
                className="select"
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
              >
                <option value={15}>15 Aufgaben</option>
                <option value={20}>20 Aufgaben</option>
                <option value={30}>30 Aufgaben</option>
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="exam-duration">Bearbeitungszeit</label>
              <select
                id="exam-duration"
                className="select"
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
              >
                <option value={45}>45 Minuten</option>
                <option value={60}>60 Minuten</option>
                <option value={90}>90 Minuten (Standard)</option>
                <option value={120}>120 Minuten</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: '1.1rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 8,
              }}
            >
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                Kapitel auswählen ({selectedChapters.length}/12)
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() =>
                    setSelectedChapters(Array.from({ length: 12 }, (_, i) => i + 1))
                  }
                >
                  Alle
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() => setSelectedChapters([])}
                >
                  Keine
                </button>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '0.4rem',
              }}
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((chId) => {
                const checked = selectedChapters.includes(chId);
                const ch = chapterMap.get(chId);
                const count = quizQuestions.filter((q) => q.chapterId === chId).length;
                return (
                  <label
                    key={chId}
                    className={`checklist-item${checked ? ' checked' : ''}`}
                    style={{ fontSize: '0.83rem' }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleChapter(chId)}
                    />
                    <span>
                      <strong>Kap. {chId}</strong>
                      {ch ? `: ${ch.title}` : ''} ({count})
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
              paddingTop: '0.9rem',
              borderTop: '1px solid var(--border)',
            }}
          >
            <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Verfügbarer Fragenpool: <strong className="tabular-nums">{availablePool.length}</strong>{' '}
              Aufgaben
            </span>
            <button
              type="button"
              className="btn btn-primary"
              disabled={availablePool.length === 0}
              onClick={startExam}
            >
              <Play size={16} /> Probeklausur starten
            </button>
          </div>
        </section>

        {/* Past Exam History */}
        {store.state.examResults.length > 0 && (
          <section className="card">
            <h2 className="serif" style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>
              Bisherige Ergebnisse
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {store.state.examResults.slice(0, 8).map((res) => {
                const pct =
                  res.totalQuestions === 0
                    ? 0
                    : Math.round((res.correctCount / res.totalQuestions) * 100);
                return (
                  <div
                    key={res.id}
                    className="card-muted"
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.6rem 0.9rem',
                      fontSize: '0.86rem',
                    }}
                  >
                    <span>
                      {new Date(res.date).toLocaleDateString('de-DE', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                    <span className="tabular-nums">
                      <strong>
                        {res.correctCount}/{res.totalQuestions}
                      </strong>{' '}
                      ({pct}%) · Dauer {formatTimer(res.durationSeconds)}
                    </span>
                    <span
                      className={`badge ${pct >= 50 ? 'badge-success' : 'badge-danger'}`}
                    >
                      Note {germanGrade(pct)}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  // RUNNING VIEW
  if (phase === 'running') {
    const activeQ = examQuestions[currentIdx];
    const currentAns = answers[activeQ.id] ?? {};
    const isFlagged = flagged.includes(activeQ.id);
    const answeredCount = examQuestions.filter(isAnswered).length;

    return (
      <div>
        <div
          className="card"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1rem',
          }}
        >
          <div>
            <strong className="serif" style={{ fontSize: '1.1rem' }}>
              Probeklausur läuft
            </strong>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {answeredCount} von {examQuestions.length} beantwortet
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span
              className={`badge mono tabular-nums ${remainingSeconds < 300 ? 'badge-danger' : 'badge-def'}`}
              style={{ fontSize: '0.92rem', padding: '0.35rem 0.7rem' }}
            >
              <Clock size={14} /> {formatTimer(remainingSeconds)}
            </span>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setSubmitDialogOpen(true)}
            >
              Abgeben
            </button>
          </div>
        </div>

        <div className="exam-layout">
          <section className="card">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '0.85rem',
              }}
            >
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span className="badge badge-accent">
                  Aufgabe {currentIdx + 1} / {examQuestions.length}
                </span>
                <span className="badge">Kapitel {activeQ.chapterId}</span>
              </div>
              <button
                type="button"
                className={`btn btn-sm${isFlagged ? ' btn-def' : ''}`}
                aria-pressed={isFlagged}
                onClick={() =>
                  setFlagged((prev) =>
                    prev.includes(activeQ.id)
                      ? prev.filter((id) => id !== activeQ.id)
                      : [...prev, activeQ.id],
                  )
                }
              >
                <Flag size={14} /> {isFlagged ? 'Markiert' : 'Merken'}
              </button>
            </div>

            <div style={{ fontSize: '1.06rem', marginBottom: '1.1rem' }}>
              <MathText text={activeQ.prompt} />
            </div>

            {activeQ.type === 'mcq' && activeQ.options && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {activeQ.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`quiz-option${currentAns.index === idx ? ' selected' : ''}`}
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [activeQ.id]: { index: idx },
                      }))
                    }
                  >
                    <span className="quiz-option-key">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span style={{ flex: 1 }}>
                      <MathText text={opt} inline />
                    </span>
                  </button>
                ))}
              </div>
            )}

            {activeQ.type === 'true-false' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.65rem' }}>
                {[
                  { val: true, label: 'Wahr' },
                  { val: false, label: 'Falsch' },
                ].map((opt) => (
                  <button
                    key={String(opt.val)}
                    type="button"
                    className={`quiz-option${currentAns.bool === opt.val ? ' selected' : ''}`}
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [activeQ.id]: { bool: opt.val },
                      }))
                    }
                  >
                    <span className="quiz-option-key">{opt.val ? 'W' : 'F'}</span>
                    <strong>{opt.label}</strong>
                  </button>
                ))}
              </div>
            )}

            {activeQ.type === 'numeric' && (
              <div style={{ maxWidth: 320 }}>
                <label
                  htmlFor={`exam-num-${activeQ.id}`}
                  style={{
                    display: 'block',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    marginBottom: 4,
                  }}
                >
                  Zahlenwert (Komma oder Punkt)
                </label>
                <input
                  id={`exam-num-${activeQ.id}`}
                  type="text"
                  inputMode="decimal"
                  className="input mono tabular-nums"
                  placeholder="z. B. 0,5"
                  value={currentAns.numeric ?? ''}
                  onChange={(e) =>
                    setAnswers((prev) => ({
                      ...prev,
                      [activeQ.id]: { numeric: e.target.value },
                    }))
                  }
                />
              </div>
            )}

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: '1.25rem',
              }}
            >
              <button
                type="button"
                className="btn"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => i - 1)}
              >
                ← Vorherige
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={currentIdx === examQuestions.length - 1}
                onClick={() => setCurrentIdx((i) => i + 1)}
              >
                Nächste →
              </button>
            </div>
          </section>

          <aside className="card" aria-label="Fragen-Navigator">
            <h2 className="serif" style={{ fontSize: '1rem', marginBottom: '0.6rem' }}>
              Navigator
            </h2>
            <div className="exam-nav-grid">
              {examQuestions.map((q, idx) => {
                const classes = ['exam-nav-num'];
                if (idx === currentIdx) classes.push('current');
                else if (isAnswered(q)) classes.push('answered');
                if (flagged.includes(q.id)) classes.push('flagged');
                return (
                  <button
                    key={q.id}
                    type="button"
                    className={classes.join(' ')}
                    onClick={() => setCurrentIdx(idx)}
                    aria-label={`Aufgabe ${idx + 1}${flagged.includes(q.id) ? ', markiert' : ''}${isAnswered(q) ? ', beantwortet' : ''}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div
              style={{
                marginTop: '0.75rem',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    background: 'var(--accent)',
                    display: 'inline-block',
                  }}
                />
                Terrakotta: aktuelle Aufgabe
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    background: 'var(--def-soft)',
                    border: '1px solid var(--def)',
                    display: 'inline-block',
                  }}
                />
                Blau: beantwortet
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    background: 'var(--surface)',
                    border: '2px solid var(--warn)',
                    display: 'inline-block',
                  }}
                />
                Gelber Rahmen: gemerkt
              </span>
            </div>
          </aside>
        </div>

        <ModalDialog
          open={submitDialogOpen}
          onClose={() => setSubmitDialogOpen(false)}
          title="Probeklausur abgeben?"
        >
          <p>
            Du hast <strong>{answeredCount}</strong> von{' '}
            <strong>{examQuestions.length}</strong> Aufgaben beantwortet. Nach der Abgabe
            siehst du Note, Schwachstellenanalyse und alle Musterlösungen.
          </p>
          <div className="dialog-actions">
            <button
              type="button"
              className="btn"
              autoFocus
              onClick={() => setSubmitDialogOpen(false)}
            >
              Weiterarbeiten
            </button>
            <button type="button" className="btn btn-primary" onClick={finishExam}>
              Jetzt abgeben
            </button>
          </div>
        </ModalDialog>
      </div>
    );
  }

  // RESULT VIEW
  const result = lastResult!;
  const pct =
    result.totalQuestions === 0
      ? 0
      : Math.round((result.correctCount / result.totalQuestions) * 100);
  const grade = germanGrade(pct);
  const chapterBreakdown = Object.entries(result.byChapter)
    .map(([chId, score]) => ({
      chapterId: Number(chId),
      ...score,
      pct: score.total === 0 ? 0 : Math.round((score.correct / score.total) * 100),
    }))
    .sort((a, b) => a.pct - b.pct);

  return (
    <div>
      <header className="page-header">
        <div className="page-eyebrow">Auswertung</div>
        <h1 className="page-title">Dein Klausurergebnis</h1>
      </header>

      <section
        className="card"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '1rem',
          marginBottom: '1.25rem',
          textAlign: 'center',
        }}
      >
        <div>
          <div className="stat-label" style={{ justifyContent: 'center' }}>
            Punkte
          </div>
          <div className="stat-value">
            {result.correctCount} / {result.totalQuestions}
          </div>
          <div className="stat-sub">{pct}% richtig</div>
        </div>
        <div>
          <div className="stat-label" style={{ justifyContent: 'center' }}>
            Notenschätzung
          </div>
          <div
            className="stat-value"
            style={{ color: pct >= 50 ? 'var(--success)' : 'var(--danger)' }}
          >
            {grade}
          </div>
          <div className="stat-sub">{pct >= 50 ? 'Bestanden' : 'Nicht bestanden'}</div>
        </div>
        <div>
          <div className="stat-label" style={{ justifyContent: 'center' }}>
            Bearbeitungszeit
          </div>
          <div className="stat-value mono">{formatTimer(result.durationSeconds)}</div>
          <div className="stat-sub">Minuten:Sekunden</div>
        </div>
      </section>

      {/* Schwachstellenanalyse */}
      <section className="card" style={{ marginBottom: '1.25rem' }}>
        <h2 className="serif" style={{ fontSize: '1.2rem', marginBottom: '0.85rem' }}>
          Schwachstellenanalyse nach Kapitel
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          {chapterBreakdown.map((item) => {
            const ch = chapterMap.get(item.chapterId);
            const barClass =
              item.pct >= 75 ? '' : item.pct >= 50 ? 'warn' : 'accent';
            return (
              <div key={item.chapterId}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.88rem',
                    marginBottom: 4,
                  }}
                >
                  <a href={`#/kapitel/${item.chapterId}`} style={{ fontWeight: 600 }}>
                    Kapitel {item.chapterId}
                    {ch ? `: ${ch.title}` : ''}
                  </a>
                  <span className="mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
                    {item.correct}/{item.total} ({item.pct}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill ${barClass}`}
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full Answer Review */}
      <section style={{ marginBottom: '1.5rem' }}>
        <h2 className="serif" style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>
          Vollständige Durchsicht
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {examQuestions.map((q, idx) => {
            const ok = evaluateQuestionAnswer(q, answers[q.id] ?? {});
            return (
              <article
                key={q.id}
                className="card"
                style={{
                  borderLeftWidth: 4,
                  borderLeftColor: ok ? 'var(--success)' : 'var(--danger)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 6,
                    fontWeight: 700,
                    color: ok ? 'var(--success)' : 'var(--danger)',
                  }}
                >
                  {ok ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                  Aufgabe {idx + 1} (Kap. {q.chapterId})
                  {q.scriptRef && (
                    <span className="script-page-pill" style={{ marginLeft: 'auto' }}>
                      {q.scriptRef}
                    </span>
                  )}
                </div>
                <div style={{ marginBottom: 8 }}>
                  <MathText text={q.prompt} />
                </div>
                <div
                  className="card-muted"
                  style={{ fontSize: '0.89rem', padding: '0.65rem 0.85rem' }}
                >
                  <MathText text={q.explanation} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button type="button" className="btn btn-primary" onClick={() => setPhase('setup')}>
          <RotateCcw size={16} /> Neue Probeklausur
        </button>
        <a href="#/" className="btn">
          Zur Übersicht
        </a>
      </div>
    </div>
  );
}
