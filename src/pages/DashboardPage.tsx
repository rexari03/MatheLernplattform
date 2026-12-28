import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Download,
  Flame,
  Layers,
  RotateCcw,
  Target,
  Upload,
} from 'lucide-react';
import type { Chapter, QuizQuestion } from '../types';
import type { LearningStore } from '../store/useLearningStore';
import { ModalDialog } from '../components/common/ModalDialog';

interface DashboardPageProps {
  chapters: Chapter[];
  quizQuestions: QuizQuestion[];
  store: LearningStore;
}

function formatDateDE(dateStr: string): string {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

export function DashboardPage({ chapters, quizQuestions, store }: DashboardPageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importFeedback, setImportFeedback] = useState<{
    type: 'ok' | 'error';
    message: string;
  } | null>(null);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  const { state, actions, helpers } = store;
  const { overallStats, recommendedNextSection, daysUntilExam, getChapterStats } =
    helpers;

  // Dynamic quiz accuracy per chapter
  const quizByChapter = useMemo(() => {
    const map: Record<number, { total: number; answered: number; correct: number }> = {};
    for (const q of quizQuestions) {
      if (!map[q.chapterId]) map[q.chapterId] = { total: 0, answered: 0, correct: 0 };
      map[q.chapterId].total += 1;
      const attempt = state.quizAttempts[q.id];
      if (attempt) {
        map[q.chapterId].answered += 1;
        if (attempt.selectedCorrect) map[q.chapterId].correct += 1;
      }
    }
    return map;
  }, [quizQuestions, state.quizAttempts]);

  // Lernplan-Generator bis zur Klausur
  const studyPlan = useMemo(() => {
    const remaining = chapters.flatMap((ch) =>
      ch.sections
        .filter((s) => (state.sections[s.id]?.status ?? 'open') !== 'mastered')
        .map((s) => ({
          ...s,
          chapterTitle: ch.title,
          status: state.sections[s.id]?.status ?? 'open',
        })),
    );

    const effectiveDays = Math.max(1, daysUntilExam);
    const totalMinutes = remaining.reduce((sum, s) => sum + s.estimatedMinutes, 0);
    const requiredPerDay = remaining.length > 0 ? Math.ceil(totalMinutes / effectiveDays) : 0;
    const overloaded =
      remaining.length > 0 && requiredPerDay > state.dailyGoalMinutes * 1.15;

    // Pack sections greedily into days respecting dailyGoalMinutes (or requiredPerDay when overloaded? Keep user goal so user sees realistic schedule)
    const buckets: {
      dayIndex: number;
      dateLabel: string;
      minutes: number;
      items: typeof remaining;
    }[] = [];

    const start = new Date();
    start.setHours(12, 0, 0, 0);

    let bucketIdx = 0;
    for (const sec of remaining) {
      if (
        buckets.length === 0 ||
        (buckets[bucketIdx].minutes + sec.estimatedMinutes > state.dailyGoalMinutes &&
          buckets[bucketIdx].items.length > 0)
      ) {
        const d = new Date(start.getTime());
        d.setDate(d.getDate() + buckets.length);
        const dateLabel = d.toLocaleDateString('de-DE', {
          weekday: 'short',
          day: '2-digit',
          month: '2-digit',
        });
        buckets.push({
          dayIndex: buckets.length + 1,
          dateLabel,
          minutes: 0,
          items: [],
        });
        bucketIdx = buckets.length - 1;
      }
      buckets[bucketIdx].items.push(sec);
      buckets[bucketIdx].minutes += sec.estimatedMinutes;
    }

    return {
      remainingCount: remaining.length,
      totalMinutes,
      requiredPerDay,
      overloaded,
      daysNeeded: buckets.length,
      buckets: buckets.slice(0, 8),
      hiddenDays: Math.max(0, buckets.length - 8),
    };
  }, [chapters, state.sections, state.dailyGoalMinutes, daysUntilExam]);

  const handleExport = () => {
    const json = actions.exportStateJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mathe3-fortschritt-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = actions.importStateJson(text);
      if (result.ok) {
        setImportFeedback({
          type: 'ok',
          message: 'Backup erfolgreich importiert.',
        });
      } else {
        setImportFeedback({ type: 'error', message: result.error });
      }
    } catch {
      setImportFeedback({
        type: 'error',
        message: 'Datei konnte nicht gelesen werden.',
      });
    } finally {
      e.target.value = '';
    }
  };

  // Progress ring geometry
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset =
    circumference - (overallStats.completionPct / 100) * circumference;

  return (
    <div>
      <header className="page-header">
        <div className="page-eyebrow">
          Hochschule Hannover · Prof. Dr. Adrian Pigors · Winter 2026/27
        </div>
        <h1 className="page-title">Mathematik 3 — Analysis</h1>
        <p className="page-subtitle">
          Dein strukturierter Begleiter durch alle 12 Kapitel des Skripts: Definitionen,
          Sätze, Beweise, interaktive Visualisierungen, Spaced-Repetition-Karteikarten und
          Probeklausuren.
        </p>
      </header>

      {/* Hero Summary */}
      <section className="hero-grid" aria-label="Lernübersicht">
        <div className="card hero-card">
          <div className="ring-wrap">
            <svg
              width="104"
              height="104"
              viewBox="0 0 104 104"
              role="img"
              aria-label={`Gesamtfortschritt: ${overallStats.completionPct} Prozent`}
              style={{ flexShrink: 0 }}
            >
              <circle
                cx="52"
                cy="52"
                r={radius}
                fill="none"
                stroke="var(--border)"
                strokeWidth="10"
              />
              <circle
                cx="52"
                cy="52"
                r={radius}
                fill="none"
                stroke="var(--success)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                transform="rotate(-90 52 52)"
                style={{ transition: 'stroke-dashoffset 0.35s ease' }}
              />
              <text
                x="52"
                y="50"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="21"
                fontWeight="800"
                fill="var(--text)"
                className="tabular-nums"
              >
                {overallStats.completionPct}%
              </text>
              <text
                x="52"
                y="68"
                textAnchor="middle"
                fontSize="10"
                fill="var(--text-muted)"
              >
                gemeistert
              </text>
            </svg>

            <div style={{ minWidth: 0 }}>
              <h2 className="serif" style={{ fontSize: '1.25rem', marginBottom: 4 }}>
                {overallStats.mastered} von {overallStats.totalSections} Abschnitten
                gemeistert
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                {overallStats.inProgress} in Arbeit · {overallStats.review} wiederholen ·{' '}
                {overallStats.open} offen
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <span className="badge badge-def">
                  <Clock size={12} /> Restzeit ca.{' '}
                  {Math.round((overallStats.remainingMinutes / 60) * 10) / 10} h
                </span>
                <span className="badge badge-success">
                  Heute: {overallStats.todayMinutes} / {state.dailyGoalMinutes} min
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.85rem',
              paddingTop: '0.85rem',
              borderTop: '1px solid var(--border)',
              alignItems: 'flex-end',
            }}
          >
            <div className="filter-field" style={{ minWidth: 165 }}>
              <label htmlFor="exam-date-input">
                <CalendarDays size={12} style={{ verticalAlign: '-1px', marginRight: 4 }} />
                Klausurdatum
              </label>
              <input
                id="exam-date-input"
                type="date"
                className="input tabular-nums"
                value={state.examDate}
                onChange={(e) => actions.setExamDate(e.target.value)}
              />
            </div>

            <div className="filter-field" style={{ minWidth: 155 }}>
              <label htmlFor="daily-goal-select">
                <Target size={12} style={{ verticalAlign: '-1px', marginRight: 4 }} />
                Tagesziel
              </label>
              <select
                id="daily-goal-select"
                className="select"
                value={state.dailyGoalMinutes}
                onChange={(e) => actions.setDailyGoalMinutes(Number(e.target.value))}
              >
                <option value={30}>30 Min / Tag</option>
                <option value={45}>45 Min / Tag</option>
                <option value={60}>60 Min / Tag</option>
                <option value={90}>90 Min / Tag</option>
                <option value={120}>120 Min / Tag</option>
                <option value={180}>180 Min / Tag</option>
              </select>
            </div>
          </div>
        </div>

        <div className="hero-stats-grid">
          <div className="stat-card">
            <span className="stat-label">
              <CalendarDays size={14} color="var(--accent)" />
              Countdown
            </span>
            <span className="stat-value" style={{ color: 'var(--accent)' }}>
              {daysUntilExam > 0 ? daysUntilExam : daysUntilExam === 0 ? 'Heute' : '0'}
            </span>
            <span className="stat-sub">
              {daysUntilExam > 0
                ? `Tage bis ${formatDateDE(state.examDate)}`
                : `Termin: ${formatDateDE(state.examDate)}`}
            </span>
          </div>

          <div className="stat-card">
            <span className="stat-label">
              <Flame size={14} color="var(--warn)" />
              Lern-Streak
            </span>
            <span className="stat-value">{state.streak.current}</span>
            <span className="stat-sub">Rekord: {state.streak.longest} Tage</span>
          </div>

          <div className="stat-card">
            <span className="stat-label">
              <CheckCircle2 size={14} color="var(--success)" />
              Quiz-Quote
            </span>
            <span className="stat-value">
              {overallStats.quizAccuracyPct === null
                ? '—'
                : `${overallStats.quizAccuracyPct}%`}
            </span>
            <span className="stat-sub">
              {overallStats.quizAnswered} von {quizQuestions.length} beantwortet
            </span>
          </div>

          <a
            href="#/karten"
            className="stat-card"
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <span className="stat-label">
              <Layers size={14} color="var(--def)" />
              Fällige Karten
            </span>
            <span className="stat-value" style={{ color: 'var(--def)' }}>
              {overallStats.dueFlashcardsCount}
            </span>
            <span className="stat-sub">Spaced Repetition starten →</span>
          </a>
        </div>
      </section>

      {/* Recommended Next Step */}
      {recommendedNextSection && (
        <section className="card recommended-banner" aria-label="Empfohlener nächster Schritt">
          <div>
            <div className="page-eyebrow" style={{ marginBottom: 2 }}>
              Nächster empfohlener Schritt
            </div>
            <h2 className="serif" style={{ fontSize: '1.18rem' }}>
              Abschnitt {recommendedNextSection.id}: {recommendedNextSection.title}
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: 3 }}>
              Kapitel {recommendedNextSection.chapterId} · S.{' '}
              {recommendedNextSection.pageRange} · ca.{' '}
              {recommendedNextSection.estimatedMinutes} Min
              {(state.sections[recommendedNextSection.id]?.status ?? 'open') === 'review'
                ? ' · Zum Wiederholen markiert'
                : (state.sections[recommendedNextSection.id]?.status ?? 'open') ===
                    'in_progress'
                  ? ' · Bereits begonnen'
                  : ''}
            </p>
          </div>
          <a
            href={`#/kapitel/${recommendedNextSection.chapterId}/${recommendedNextSection.id}`}
            className="btn btn-primary"
          >
            Weiterlernen <ArrowRight size={16} />
          </a>
        </section>
      )}

      {/* 12-Kapitel-Matrix */}
      <section aria-labelledby="matrix-heading" style={{ marginBottom: '2rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '0.85rem',
          }}
        >
          <h2 id="matrix-heading" className="serif" style={{ fontSize: '1.38rem' }}>
            12-Kapitel-Matrix
          </h2>
          <span style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
            Klicke ein Kapitel an, um Skriptblöcke, Checklisten & Labore zu öffnen.
          </span>
        </div>

        {chapters.length === 0 ? (
          <div className="empty-state">
            <h3>Kapitelinhalte noch nicht geladen</h3>
            <p>Sobald die Kapiteldateien in `src/data/chapters` eingebunden sind, erscheinen sie hier.</p>
          </div>
        ) : (
          <div className="chapter-matrix">
            {chapters.map((ch) => {
              const stats = getChapterStats(ch.id);
              const qInfo = quizByChapter[ch.id];
              const qPct =
                qInfo && qInfo.answered > 0
                  ? Math.round((qInfo.correct / qInfo.answered) * 100)
                  : null;

              return (
                <a
                  key={ch.id}
                  href={`#/kapitel/${ch.id}`}
                  className="chapter-tile"
                >
                  <div className="chapter-tile-top">
                    <span className="chapter-tile-num">
                      Kap. {String(ch.id).padStart(2, '0')}
                    </span>
                    <span
                      className="mono tabular-nums"
                      style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}
                    >
                      {stats.completionPct}%
                    </span>
                  </div>
                  <div>
                    <div className="chapter-tile-title">{ch.title}</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)', marginTop: 2 }}>
                      S. {ch.pageRange} · {stats.total} Abschnitte
                    </div>
                  </div>
                  <div className="progress-track" aria-hidden="true">
                    <div
                      className="progress-fill"
                      style={{ width: `${stats.completionPct}%` }}
                    />
                  </div>
                  <div className="chapter-tile-counts">
                    <span style={{ color: stats.mastered > 0 ? 'var(--success)' : undefined }}>
                      ✓ {stats.mastered}
                    </span>
                    <span style={{ color: stats.inProgress > 0 ? 'var(--def)' : undefined }}>
                      ● {stats.inProgress}
                    </span>
                    <span style={{ color: stats.review > 0 ? 'var(--warn)' : undefined }}>
                      ↺ {stats.review}
                    </span>
                    <span style={{ marginLeft: 'auto' }}>
                      Quiz: {qPct === null ? '—' : `${qPct}%`}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </section>

      {/* Lernplan-Generator */}
      <section className="card" aria-labelledby="plan-heading" style={{ marginBottom: '1.5rem' }}>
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
            <h2 id="plan-heading" className="serif" style={{ fontSize: '1.28rem' }}>
              Lernplan-Generator bis zur Klausur
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: 3 }}>
              Verteilt deine {studyPlan.remainingCount} offenen Abschnitte (ca.{' '}
              {studyPlan.totalMinutes} Min) auf Basis deines Tagesziels von{' '}
              {state.dailyGoalMinutes} Min/Tag.
            </p>
          </div>
          {studyPlan.remainingCount > 0 && (
            <span
              className={`badge ${studyPlan.overloaded ? 'badge-warn' : 'badge-success'}`}
            >
              Bedarf: ~{studyPlan.requiredPerDay} Min/Tag · Plan: {studyPlan.daysNeeded}{' '}
              Lerntage
            </span>
          )}
        </div>

        {studyPlan.overloaded && (
          <div
            className="feedback-box"
            style={{
              borderLeftColor: 'var(--warn)',
              background: 'var(--warn-soft)',
              marginTop: '0.85rem',
              display: 'flex',
              gap: '0.6rem',
              alignItems: 'flex-start',
            }}
          >
            <AlertTriangle size={18} color="var(--warn)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: '0.88rem' }}>
              <strong>Achtung — knappes Zeitfenster:</strong> Bis zum{' '}
              {formatDateDE(state.examDate)} bleiben{' '}
              {Math.max(1, daysUntilExam)} Tage. Um alle offenen Abschnitte zu schaffen,
              bräuchtest du rund <strong>{studyPlan.requiredPerDay} Min/Tag</strong> statt{' '}
              {state.dailyGoalMinutes} Min/Tag. Priorisiere Kapitel mit Klausurfokus oder
              erhöhe das Tagesziel.
            </div>
          </div>
        )}

        {studyPlan.remainingCount === 0 ? (
          <p style={{ marginTop: '0.85rem', color: 'var(--success)', fontWeight: 600 }}>
            Alle Abschnitte sind als „Gemeistert“ markiert! Nutze Probeklausur und
            Karteikarten zur Festigung.
          </p>
        ) : (
          <>
            <div className="plan-grid">
              {studyPlan.buckets.map((bucket) => (
                <div key={bucket.dayIndex} className="plan-day-card">
                  <div className="plan-day-header">
                    <span>
                      Tag {bucket.dayIndex} · {bucket.dateLabel}
                    </span>
                    <span className="mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      {bucket.minutes} min
                    </span>
                  </div>
                  <div className="plan-day-list">
                    {bucket.items.map((item) => (
                      <a
                        key={item.id}
                        href={`#/kapitel/${item.chapterId}/${item.id}`}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: 8,
                          color: 'var(--text)',
                        }}
                      >
                        <span
                          style={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          <span className={`status-dot ${item.status}`} style={{ display: 'inline-block', marginRight: 6 }} />
                          {item.id} {item.title}
                        </span>
                        <span className="tabular-nums" style={{ color: 'var(--text-muted)', flexShrink: 0 }}>
                          {item.estimatedMinutes}m
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {studyPlan.hiddenDays > 0 && (
              <p
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                  marginTop: '0.75rem',
                }}
              >
                + {studyPlan.hiddenDays} weitere geplante Lerntage folgen automatisch,
                sobald du Abschnitte abhakst.
              </p>
            )}
          </>
        )}
      </section>

      {/* Backup & Reset */}
      <section className="card-muted" aria-labelledby="backup-heading">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem',
          }}
        >
          <div>
            <h2 id="backup-heading" className="serif" style={{ fontSize: '1.08rem' }}>
              Backup & Datenverwaltung
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 2 }}>
              Dein Fortschritt wird lokal im Browser gespeichert (Schlüssel{' '}
              <code className="math-inline-code">mathe3_progress_v1</code>).
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <button type="button" className="btn btn-sm" onClick={handleExport}>
              <Download size={15} /> JSON exportieren
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={15} /> JSON importieren
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={handleImportFile}
            />
            <button
              type="button"
              className="btn btn-sm btn-ghost"
              style={{ color: 'var(--danger)' }}
              onClick={() => setResetDialogOpen(true)}
            >
              <RotateCcw size={15} /> Fortschritt zurücksetzen
            </button>
          </div>
        </div>

        {importFeedback && (
          <p
            role="status"
            style={{
              marginTop: '0.65rem',
              fontSize: '0.85rem',
              fontWeight: 600,
              color:
                importFeedback.type === 'ok' ? 'var(--success)' : 'var(--danger)',
            }}
          >
            {importFeedback.message}
          </p>
        )}
      </section>

      <ModalDialog
        open={resetDialogOpen}
        onClose={() => setResetDialogOpen(false)}
        title="Fortschritt wirklich zurücksetzen?"
      >
        <p>
          Alle gespeicherten Abschnittsstatus, Notizen, Konfidenzbewertungen,
          Karteikarten-Boxen, Quizversuche und Probeklausuren werden dauerhaft gelöscht.
          Exportiere vorher bei Bedarf ein JSON-Backup.
        </p>
        <div className="dialog-actions">
          <button
            type="button"
            className="btn"
            autoFocus
            onClick={() => setResetDialogOpen(false)}
          >
            Abbrechen
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => {
              actions.resetAllProgress();
              setResetDialogOpen(false);
              setImportFeedback({
                type: 'ok',
                message: 'Der gesamte Lernfortschritt wurde zurückgesetzt.',
              });
            }}
          >
            Alles löschen
          </button>
        </div>
      </ModalDialog>
    </div>
  );
}
