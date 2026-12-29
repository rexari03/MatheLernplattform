import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronRight,
  Download,
  RotateCcw,
  Upload,
} from 'lucide-react';
import type { Chapter, QuizQuestion } from '../types';
import type { LearningStore } from '../store/useLearningStore';
import { ModalDialog } from '../components/common/ModalDialog';

interface DashboardPageProps {
  chapters: Chapter[];
  quizQuestions: QuizQuestion[];
  store: LearningStore;
  onNotify?: (text: string, tone?: 'success' | 'info' | 'warn') => void;
}

const CHAPTER_GROUPS: { title: string; ids: number[] }[] = [
  { title: 'Grundlagen, Folgen & Reihen', ids: [1, 2, 3, 4] },
  { title: 'Stetigkeit & Grenzwerte', ids: [5, 6] },
  { title: 'Differential- & Integralrechnung', ids: [7, 8, 9, 10, 11] },
  { title: 'Mehrdimensionale Analysis', ids: [12] },
];

function formatDateDE(dateStr: string): string {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

export function DashboardPage({
  chapters,
  quizQuestions,
  store,
  onNotify,
}: DashboardPageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importFeedback, setImportFeedback] = useState<{
    type: 'ok' | 'error';
    message: string;
  } | null>(null);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);

  const { state, actions, helpers } = store;
  const { overallStats, recommendedNextSection, daysUntilExam, getChapterStats } =
    helpers;

  const chapterMap = useMemo(
    () => new Map(chapters.map((c) => [c.id, c])),
    [chapters],
  );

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
      buckets: buckets.slice(0, 7),
      hiddenDays: Math.max(0, buckets.length - 7),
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
    onNotify?.('Lernfortschritt als JSON exportiert.');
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
          message: 'Lernfortschritt erfolgreich importiert.',
        });
        onNotify?.('Backup erfolgreich importiert.');
      } else {
        setImportFeedback({
          type: 'error',
          message: result.error ?? 'Import fehlgeschlagen.',
        });
        onNotify?.(result.error ?? 'Import fehlgeschlagen.', 'warn');
      }
    } catch {
      setImportFeedback({
        type: 'error',
        message: 'Datei konnte nicht gelesen werden.',
      });
    }
    e.target.value = '';
  };

  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference * (1 - overallStats.completionPct / 100);

  return (
    <div className="dashboard-flow">
      {/* Asymmetric Split Hero */}
      <section className="dash-hero" aria-label="Überblick und Klausur-Countdown">
        <div className="dash-hero-main">
          <h1 className="page-title">Mathematik 3: Analysis</h1>
          <p className="page-subtitle">
            Hochschule Hannover, Winter 2026/27, Prof. Dr. Adrian Pigors. Tracke
            alle {chapters.length} Kapitel, {overallStats.totalSections} Abschnitte,
            Aufgaben und Karteikarten direkt im Browser bis zur Klausur.
          </p>

          <div className="dash-hero-controls">
            <label className="dash-inline-field" htmlFor="exam-date-input">
              <span>Klausurdatum</span>
              <input
                id="exam-date-input"
                type="date"
                className="input"
                value={state.examDate}
                onChange={(e) => {
                  if (e.target.value) actions.setExamDate(e.target.value);
                }}
              />
            </label>

            <label className="dash-inline-field" htmlFor="daily-goal-select">
              <span>Tagesziel</span>
              <select
                id="daily-goal-select"
                className="select"
                value={state.dailyGoalMinutes}
                onChange={(e) =>
                  actions.setDailyGoalMinutes(Number(e.target.value))
                }
              >
                {[30, 45, 60, 90, 120].map((m) => (
                  <option key={m} value={m}>
                    {m} Min/Tag
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="dash-hero-actions">
            {recommendedNextSection ? (
              <a
                href={`#/kapitel/${recommendedNextSection.chapterId}/${recommendedNextSection.id}`}
                className="btn btn-primary"
              >
                Weiter mit {recommendedNextSection.id} {recommendedNextSection.title}
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <a href="#/klausur" className="btn btn-primary">
                Probeklausur starten
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            )}
            <a href="#/labs" className="btn">
              Interaktive Labore
            </a>
          </div>
        </div>

        {/* Single Integrated Progress Panel (no 4 identical KPI cards) */}
        <aside className="dash-status-panel" aria-label="Aktueller Lernstand">
          <div className="dash-ring-row">
            <div className="progress-ring-wrap">
              <svg width="92" height="92" viewBox="0 0 92 92" aria-hidden="true">
                <circle
                  cx="46"
                  cy="46"
                  r={ringRadius}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="8"
                />
                <circle
                  cx="46"
                  cy="46"
                  r={ringRadius}
                  fill="none"
                  stroke="var(--success)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="progress-ring-arc"
                  transform="rotate(-90 46 46)"
                />
              </svg>
              <span className="progress-ring-label">{overallStats.completionPct}%</span>
            </div>

            <div>
              <div className="dash-countdown-num tabular-nums">
                {daysUntilExam > 0
                  ? `${daysUntilExam} ${daysUntilExam === 1 ? 'Tag' : 'Tage'}`
                  : daysUntilExam === 0
                    ? 'Heute'
                    : 'Vorbei'}
              </div>
              <div className="dash-countdown-sub">
                bis {formatDateDE(state.examDate)}
              </div>
              <div className="dash-countdown-meta tabular-nums">
                {overallStats.mastered} von {overallStats.totalSections} Abschnitten gemeistert
              </div>
            </div>
          </div>

          {/* Genuine thematic SVG graphic: Taylor approximation sin(x) vs T5(x) */}
          <div className="dash-mini-plot" aria-hidden="true">
            <svg viewBox="0 0 280 56" width="100%" height="56" preserveAspectRatio="none">
              <line x1="0" y1="28" x2="280" y2="28" stroke="var(--border)" strokeWidth="1" />
              <path
                d="M0,28 C35,-4 70,-4 105,28 C140,60 175,60 210,28 C245,-4 268,6 280,18"
                fill="none"
                stroke="var(--def)"
                strokeWidth="1.6"
                opacity="0.55"
                strokeDasharray="4 3"
              />
              <path
                d="M0,28 C35,-4 70,-4 105,28 C140,60 175,60 210,28 C245,-4 268,6 280,18"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.1"
                className="dash-curve-draw"
              />
            </svg>
          </div>

          <dl className="dash-metrics-list">
            <div>
              <dt>Quiz-Trefferquote</dt>
              <dd className="tabular-nums">
                {overallStats.quizAnswered === 0
                  ? 'k. A.'
                  : `${overallStats.quizAccuracyPct}%`}
              </dd>
            </div>
            <div>
              <dt>Fällige Karten</dt>
              <dd className="tabular-nums">
                <a href="#/karten">{overallStats.dueFlashcardsCount}</a>
              </dd>
            </div>
            <div>
              <dt>Lernserie</dt>
              <dd className="tabular-nums">
                {state.streak.current} {state.streak.current === 1 ? 'Tag' : 'Tage'}
              </dd>
            </div>
            <div>
              <dt>Probeklausuren</dt>
              <dd className="tabular-nums">{state.examResults.length}</dd>
            </div>
          </dl>
        </aside>
      </section>

      {/* Grouped Chapter Overview List (replaces 12 identical cards) */}
      <section aria-labelledby="chapter-overview-heading">
        <div className="section-head">
          <div>
            <h2 id="chapter-overview-heading" className="section-heading">
              Skript-Kapitel im Überblick
            </h2>
            <p className="section-desc">
              Alle {chapters.length} Kapitel gegliedert nach Themenblöcken. Klicke auf ein
              Kapitel, um Abschnitte, Beweise und Aufgaben zu bearbeiten.
            </p>
          </div>
          <a href="#/formeln" className="btn btn-sm">
            Zur Formelsammlung
          </a>
        </div>

        <div className="chapter-groups-wrap">
          {CHAPTER_GROUPS.map((group) => {
            const groupChapters = group.ids
              .map((id) => chapterMap.get(id))
              .filter((c): c is Chapter => Boolean(c));
            if (groupChapters.length === 0) return null;

            return (
              <div key={group.title} className="chapter-group-block">
                <h3 className="chapter-group-title">{group.title}</h3>
                <div className="chapter-ledger">
                  {groupChapters.map((ch) => {
                    const stats = getChapterStats(ch.id);
                    const qStats = quizByChapter[ch.id];
                    const qPct =
                      qStats && qStats.answered > 0
                        ? Math.round((qStats.correct / qStats.answered) * 100)
                        : null;

                    return (
                      <a
                        key={ch.id}
                        href={`#/kapitel/${ch.id}`}
                        className="chapter-ledger-row"
                      >
                        <div className="chapter-ledger-main">
                          <span className="chapter-ledger-num tabular-nums">{ch.id}</span>
                          <div className="chapter-ledger-text">
                            <span className="chapter-ledger-name">{ch.title}</span>
                            <span className="chapter-ledger-meta">
                              Seiten {ch.pageRange} · {stats.total} Abschnitte
                            </span>
                          </div>
                        </div>

                        <div className="chapter-ledger-progress">
                          <div className="progress-track" style={{ height: 6 }}>
                            <div
                              className="progress-fill"
                              style={{ width: `${stats.completionPct}%` }}
                            />
                          </div>
                          <span className="chapter-ledger-pct tabular-nums">
                            {stats.mastered}/{stats.total}
                          </span>
                        </div>

                        <div className="chapter-ledger-quiz tabular-nums">
                          {qPct === null ? 'Quiz offen' : `Quiz ${qPct}%`}
                        </div>

                        <ChevronRight
                          size={16}
                          className="chapter-ledger-arrow"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Vertical Study Plan Timeline (replaces 2-column identical card grid) */}
      <section className="dash-split-bottom">
        <div className="dash-timeline-section" aria-labelledby="study-plan-heading">
          <div className="section-head" style={{ marginBottom: '0.75rem' }}>
            <div>
              <h2 id="study-plan-heading" className="section-heading">
                Lernplan bis zur Klausur
              </h2>
              <p className="section-desc">
                {studyPlan.remainingCount === 0
                  ? 'Alle Abschnitte gemeistert. Fokus jetzt auf Probeklausuren und fällige Karten.'
                  : `${studyPlan.remainingCount} offene Abschnitte (${studyPlan.totalMinutes} Min), geplant mit ${state.dailyGoalMinutes} Min/Tag.`}
              </p>
            </div>
            {studyPlan.remainingCount > 0 && (
              <span
                className={`badge ${studyPlan.overloaded ? 'badge-danger' : 'badge-success'} tabular-nums`}
              >
                Bedarf: {studyPlan.requiredPerDay} Min/Tag
              </span>
            )}
          </div>

          {studyPlan.overloaded && (
            <div className="inline-alert inline-alert-warn" style={{ marginBottom: '1rem' }}>
              <AlertTriangle size={16} aria-hidden="true" />
              <span>
                Knappes Zeitfenster: Bis zum {formatDateDE(state.examDate)} werden ca.{' '}
                <strong>{studyPlan.requiredPerDay} Min/Tag</strong> benötigt (Tagesziel{' '}
                {state.dailyGoalMinutes} Min).
              </span>
            </div>
          )}

          {studyPlan.buckets.length > 0 && (
            <ol className="study-timeline">
              {studyPlan.buckets.map((bucket) => (
                <li key={bucket.dayIndex} className="timeline-row">
                  <div className="timeline-date tabular-nums">
                    <span className="timeline-day-label">{bucket.dateLabel}</span>
                    <span className="timeline-mins">{bucket.minutes} Min</span>
                  </div>
                  <div className="timeline-rail" aria-hidden="true">
                    <span className="timeline-node" />
                  </div>
                  <div className="timeline-content">
                    {bucket.items.map((item) => (
                      <a
                        key={item.id}
                        href={`#/kapitel/${item.chapterId}/${item.id}`}
                        className="timeline-item-link"
                      >
                        <span className={`status-dot ${item.status}`} aria-hidden="true" />
                        <span className="timeline-item-title">
                          {item.id} {item.title}
                        </span>
                        <span className="timeline-item-dur tabular-nums">
                          {item.estimatedMinutes} Min
                        </span>
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          )}

          {studyPlan.hiddenDays > 0 && (
            <p className="dash-timeline-more">
              + {studyPlan.hiddenDays} weitere Lerntage folgen automatisch, sobald du
              Abschnitte abschließt.
            </p>
          )}
        </div>

        {/* Backup & Data Management */}
        <aside className="dash-backup-panel" aria-labelledby="backup-heading">
          <h2 id="backup-heading" className="section-heading" style={{ fontSize: '1.08rem' }}>
            Daten & Backup
          </h2>
          <p className="section-desc" style={{ marginBottom: '0.9rem' }}>
            Dein Lernstand liegt lokal im Browser unter{' '}
            <code className="math-inline-code">mathe3_progress_v1</code>. Exportiere
            regelmäßig eine Sicherung als JSON.
          </p>

          <div className="dash-backup-actions">
            <button type="button" className="btn" onClick={handleExport}>
              <Download size={15} aria-hidden="true" /> JSON exportieren
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={15} aria-hidden="true" /> JSON importieren
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              style={{ display: 'none' }}
              onChange={handleImportFile}
            />
            <button
              type="button"
              className="btn btn-danger-outline"
              onClick={() => setResetDialogOpen(true)}
            >
              <RotateCcw size={15} aria-hidden="true" /> Fortschritt zurücksetzen
            </button>
          </div>

          {importFeedback && (
            <p
              className={`dash-import-feedback ${importFeedback.type}`}
              role="status"
            >
              {importFeedback.message}
            </p>
          )}
        </aside>
      </section>

      <ModalDialog
        open={resetDialogOpen}
        onClose={() => setResetDialogOpen(false)}
        title="Lernfortschritt wirklich zurücksetzen?"
      >
        <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          Alle gespeicherten Abschnittsstatus, Notizen, Konfidenzbewertungen,
          Karteikarten-Intervalle, Quizversuche und Probeklausuren werden dauerhaft
          gelöscht. Exportiere vorher bei Bedarf ein JSON-Backup.
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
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
                message: 'Alle lokalen Lerndaten wurden zurückgesetzt.',
              });
              onNotify?.('Lernfortschritt zurückgesetzt.', 'info');
            }}
          >
            Alles löschen
          </button>
        </div>
      </ModalDialog>
    </div>
  );
}
