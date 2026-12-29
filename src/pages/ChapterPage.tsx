import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Clock,
  FlaskConical,
  HelpCircle,
  Layers,
  Sigma,
  Star,
} from 'lucide-react';
import type { Chapter, LabId, SectionStatus } from '../types';
import type { LearningStore } from '../store/useLearningStore';
import { labRegistry } from '../components/labs';
import { MathText } from '../components/math/MathText';
import { ScriptBlockCard } from '../components/math/ScriptBlockCard';

interface ChapterPageProps {
  chapters: Chapter[];
  chapterId: number;
  sectionId?: string;
  store: LearningStore;
  onNotify?: (text: string, tone?: 'success' | 'info' | 'warn') => void;
}

const STATUS_OPTIONS: { value: SectionStatus; label: string }[] = [
  { value: 'open', label: 'Offen' },
  { value: 'in_progress', label: 'In Arbeit' },
  { value: 'review', label: 'Wiederholen' },
  { value: 'mastered', label: 'Gemeistert' },
];

export function ChapterPage({
  chapters,
  chapterId,
  sectionId,
  store,
  onNotify,
}: ChapterPageProps) {
  const [readPct, setReadPct] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrollTop = window.scrollY || el.scrollTop;
      const scrollable = Math.max(1, el.scrollHeight - window.innerHeight);
      setReadPct(Math.min(100, Math.max(0, Math.round((scrollTop / scrollable) * 100))));
      setShowTop(scrollTop > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [chapterId, sectionId]);

  const chapter = chapters.find((c) => c.id === chapterId) ?? chapters[0];
  const allSections = useMemo(
    () => chapters.flatMap((c) => c.sections),
    [chapters],
  );

  if (!chapter) {
    return (
      <div className="empty-state">
        <h3>Kapitel {chapterId} ist noch nicht verfügbar</h3>
        <p>Die Skriptdaten werden gerade geladen oder eingebunden.</p>
        <a href="#/" className="btn btn-primary" style={{ marginTop: 12 }}>
          Zur Übersicht
        </a>
      </div>
    );
  }

  const activeSection =
    chapter.sections.find((s) => s.id === sectionId) ?? chapter.sections[0];

  const stats = store.helpers.getChapterStats(chapter.id);
  const progress = activeSection
    ? store.helpers.getSectionProgress(activeSection.id)
    : undefined;

  const currentGlobalIndex = activeSection
    ? allSections.findIndex((s) => s.id === activeSection.id)
    : -1;
  const prevSection =
    currentGlobalIndex > 0 ? allSections[currentGlobalIndex - 1] : undefined;
  const nextSection =
    currentGlobalIndex >= 0 && currentGlobalIndex < allSections.length - 1
      ? allSections[currentGlobalIndex + 1]
      : undefined;

  const labMeta = activeSection?.labId
    ? labRegistry[activeSection.labId]
    : undefined;
  const LabComponent = labMeta?.component ?? null;

  const handleOpenLab = (labId: LabId) => {
    window.location.hash = `#/labs/${labId}`;
  };

  return (
    <div>
      <div className="reading-progress-bar no-print" aria-hidden="true">
        <span style={{ transform: `scaleX(${readPct / 100})` }} />
      </div>

      {/* Chapter Header */}
      <header className="page-header" style={{ marginBottom: '1.1rem' }}>
        <h1 className="page-title">
          Kapitel {chapter.id}: {chapter.title}
        </h1>
        <p className="page-subtitle">
          Skriptseiten {chapter.pageRange}
          {chapter.subtitle ? `, ${chapter.subtitle}` : ''}
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.8rem 1.2rem',
            marginTop: '0.9rem',
          }}
        >
          <div style={{ flex: '1 1 220px', maxWidth: 340 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
                marginBottom: 4,
              }}
            >
              <span>Kapitelfortschritt</span>
              <span className="tabular-nums">
                {stats.mastered}/{stats.total} ({stats.completionPct}%)
              </span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${stats.completionPct}%` }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            <a href={`#/quiz/${chapter.id}`} className="btn btn-sm">
              <HelpCircle size={15} /> Kapitel-Quiz
            </a>
            <a href={`#/karten/${chapter.id}`} className="btn btn-sm">
              <Layers size={15} /> Karteikarten
            </a>
            <a href={`#/formeln/${chapter.id}`} className="btn btn-sm">
              <Sigma size={15} /> Formeln
            </a>
          </div>
        </div>
      </header>

      {/* Guiding Ideas */}
      {chapter.guidingIdeas.length > 0 && (
        <section
          className="card-muted"
          aria-label="Leitideen des Kapitels"
          style={{ marginBottom: '1rem' }}
        >
          <div
            style={{
              fontSize: '0.82rem',
              fontWeight: 700,
              color: 'var(--accent)',
              marginBottom: '0.35rem',
            }}
          >
            Leitideen
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.92rem' }}>
            {chapter.guidingIdeas.map((idea, idx) => (
              <li key={idx} style={{ marginBottom: '0.25rem' }}>
                <MathText text={idea} inline />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Section Tabs / Pills */}
      <nav className="section-tabs" aria-label="Abschnitte in diesem Kapitel">
        {chapter.sections.map((sec) => {
          const secStatus = store.helpers.getSectionProgress(sec.id).status;
          const active = activeSection?.id === sec.id;
          return (
            <a
              key={sec.id}
              href={`#/kapitel/${chapter.id}/${sec.id}`}
              className={`section-pill${active ? ' active' : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              <span className={`status-dot ${secStatus}`} aria-hidden="true" />
              <span>
                {sec.id} {sec.title}
              </span>
            </a>
          );
        })}
      </nav>

      {/* Active Section */}
      {activeSection && progress && (
        <article>
          <header style={{ marginBottom: '0.75rem' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '0.35rem',
              }}
            >
              <span className="badge badge-def">Abschnitt {activeSection.id}</span>
              <span className="badge">S. {activeSection.pageRange}</span>
              <span className="badge">
                <Clock size={12} /> ca. {activeSection.estimatedMinutes} Min
              </span>
              {labMeta && (
                <button
                  type="button"
                  className="badge badge-accent"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleOpenLab(labMeta.id)}
                >
                  <FlaskConical size={12} /> {labMeta.title}
                </button>
              )}
            </div>
            <h2 className="serif" style={{ fontSize: '1.55rem' }}>
              {activeSection.title}
            </h2>
            <div style={{ marginTop: '0.45rem', color: 'var(--text-muted)', fontSize: '0.96rem' }}>
              <MathText text={activeSection.summary} />
            </div>
          </header>

          {/* Status & Confidence Controls */}
          <div className="section-controls-bar">
            <div>
              <div
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  marginBottom: 4,
                }}
              >
                Lernstatus
              </div>
              <div className="status-segmented" role="group" aria-label="Abschnittsstatus">
                {STATUS_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className={`status-btn ${opt.value}${progress.status === opt.value ? ' active' : ''}`}
                    aria-pressed={progress.status === opt.value}
                    onClick={() => {
                      store.actions.setSectionStatus(activeSection.id, opt.value);
                      if (opt.value === 'mastered') {
                        onNotify?.(`${activeSection.id} als gemeistert markiert.`);
                      }
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  marginBottom: 4,
                }}
              >
                Sicherheit ({progress.confidence}/5)
              </div>
              <div
                className="confidence-stars"
                role="group"
                aria-label="Selbsteinschätzung von 1 bis 5"
              >
                {[1, 2, 3, 4, 5].map((star) => {
                  const filled = star <= progress.confidence;
                  return (
                    <button
                      key={star}
                      type="button"
                      className={`star-btn${filled ? ' filled' : ''}`}
                      aria-label={`${star} von 5 Sternen`}
                      aria-pressed={filled}
                      onClick={() =>
                        store.actions.setSectionConfidence(
                          activeSection.id,
                          progress.confidence === star ? 0 : star,
                        )
                      }
                    >
                      <Star
                        size={19}
                        fill={filled ? 'currentColor' : 'none'}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Learning Goals & Key Concepts Checklist */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '0.9rem',
              marginBottom: '1.35rem',
            }}
          >
            {activeSection.learningGoals.length > 0 && (
              <section className="card">
                <h3 className="serif" style={{ fontSize: '1.02rem', marginBottom: '0.5rem' }}>
                  Lernziele
                </h3>
                <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.9rem' }}>
                  {activeSection.learningGoals.map((goal, idx) => (
                    <li key={idx} style={{ marginBottom: '0.3rem' }}>
                      <MathText text={goal} inline />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {activeSection.keyConcepts.length > 0 && (
              <section className="card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.3rem',
                  }}
                >
                  <h3 className="serif" style={{ fontSize: '1.02rem' }}>
                    Kernbegriffe-Checkliste
                  </h3>
                  <span className="badge tabular-nums">
                    {progress.checkedConcepts.length}/{activeSection.keyConcepts.length}
                  </span>
                </div>
                <div className="checklist-grid">
                  {activeSection.keyConcepts.map((concept) => {
                    const checked = progress.checkedConcepts.includes(concept.id);
                    return (
                      <label
                        key={concept.id}
                        className={`checklist-item${checked ? ' checked' : ''}`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            store.actions.toggleConcept(activeSection.id, concept.id)
                          }
                        />
                        <span>
                          <MathText text={concept.label} inline />
                        </span>
                      </label>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          {/* Script Blocks */}
          <section aria-label="Skriptinhalte">
            {activeSection.blocks.map((block) => (
              <ScriptBlockCard
                key={block.id}
                block={block}
                onOpenLab={handleOpenLab}
              />
            ))}
          </section>

          {/* Inline Embedded Interactive Lab */}
          {labMeta && (
            <section
              aria-label={`Interaktives Labor: ${labMeta.title}`}
              style={{ margin: '1.5rem 0' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginBottom: '0.6rem',
                }}
              >
                <h3
                  className="serif"
                  style={{
                    fontSize: '1.2rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <FlaskConical size={18} color="var(--accent)" />
                  Interaktives Labor: {labMeta.title}
                </h3>
                <a href={`#/labs/${labMeta.id}`} className="btn btn-sm btn-ghost">
                  Im Vollbild öffnen →
                </a>
              </div>
              {LabComponent ? (
                <LabComponent />
              ) : (
                <div className="card-muted" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Das Labor „{labMeta.title}“ wird geladen …
                </div>
              )}
            </section>
          )}

          {/* Personal Notes */}
          <section className="card" style={{ marginTop: '1.4rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: '0.45rem',
              }}
            >
              <label
                htmlFor={`notes-${activeSection.id}`}
                className="serif"
                style={{ fontSize: '1.05rem', fontWeight: 700 }}
              >
                Eigene Notizen & Merkhilfen
              </label>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Wird automatisch lokal gespeichert
              </span>
            </div>
            <textarea
              id={`notes-${activeSection.id}`}
              className="textarea"
              placeholder="Schreibe hier eigene Beweisideen, Klausurhinweise oder offene Fragen auf …"
              value={progress.notes}
              onChange={(e) =>
                store.actions.setSectionNotes(activeSection.id, e.target.value)
              }
            />
          </section>

          {/* Prev / Next Navigation */}
          <nav className="section-nav-footer" aria-label="Abschnittsnavigation">
            {prevSection ? (
              <a
                href={`#/kapitel/${prevSection.chapterId}/${prevSection.id}`}
                className="btn"
              >
                <ArrowLeft size={16} />
                {prevSection.id} {prevSection.title}
              </a>
            ) : (
              <span />
            )}
            {nextSection ? (
              <a
                href={`#/kapitel/${nextSection.chapterId}/${nextSection.id}`}
                className="btn btn-primary"
              >
                {nextSection.id} {nextSection.title}
                <ArrowRight size={16} />
              </a>
            ) : (
              <a href="#/klausur" className="btn btn-primary">
                Zur Probeklausur <ArrowRight size={16} />
              </a>
            )}
          </nav>
        </article>
      )}

      {showTop && (
        <button
          type="button"
          className="back-to-top-btn no-print"
          aria-label="Nach oben scrollen"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
