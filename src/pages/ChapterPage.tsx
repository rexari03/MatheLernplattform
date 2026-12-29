import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronsUpDown,
  Clock,
  FlaskConical,
  HelpCircle,
  Layers,
  Sigma,
  Star,
} from 'lucide-react';
import type { Chapter, LabId, ScriptBlockType, SectionStatus } from '../types';
import type { LearningStore } from '../store/useLearningStore';
import { labRegistry } from '../components/labs';
import { MathText } from '../components/math/MathText';
import { ScriptBlockCard } from '../components/math/ScriptBlockCard';
import './ChapterPage.css';

interface ChapterPageProps {
  chapters: Chapter[];
  chapterId: number;
  sectionId?: string;
  store: LearningStore;
  onNotify?: (text: string, tone?: 'success' | 'info' | 'warn') => void;
}

type BlockFilter = 'all' | 'definition' | 'theorem' | 'example' | 'pitfall';

const STATUS_OPTIONS: { value: SectionStatus; label: string }[] = [
  { value: 'open', label: 'Offen' },
  { value: 'in_progress', label: 'In Arbeit' },
  { value: 'review', label: 'Wiederholen' },
  { value: 'mastered', label: 'Gemeistert' },
];

const BLOCK_FILTER_GROUPS: {
  id: BlockFilter;
  label: string;
  types?: ScriptBlockType[];
}[] = [
  { id: 'all', label: 'Alle' },
  { id: 'definition', label: 'Definitionen', types: ['definition'] },
  {
    id: 'theorem',
    label: 'Sätze',
    types: ['theorem', 'proposition', 'lemma', 'corollary'],
  },
  {
    id: 'example',
    label: 'Beispiele',
    types: ['example', 'remark', 'notation'],
  },
  { id: 'pitfall', label: 'Klausurfallen', types: ['pitfall'] },
];

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function ChapterPage({
  chapters,
  chapterId,
  sectionId,
  store,
  onNotify,
}: ChapterPageProps) {
  const [readPct, setReadPct] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [blockFilter, setBlockFilter] = useState<BlockFilter>('all');
  const [proofToggleSignal, setProofToggleSignal] = useState<
    { open: boolean; version: number } | undefined
  >(undefined);
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return window.matchMedia('(min-width: 1120px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(min-width: 1120px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrollTop = window.scrollY || el.scrollTop;
      const scrollable = Math.max(1, el.scrollHeight - window.innerHeight);
      setReadPct(
        Math.min(100, Math.max(0, Math.round((scrollTop / scrollable) * 100))),
      );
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

  const activeSection = chapter
    ? (chapter.sections.find((s) => s.id === sectionId) ?? chapter.sections[0])
    : undefined;
  const activeSectionId = activeSection?.id;

  useEffect(() => {
    setBlockFilter('all');
    setProofToggleSignal(undefined);
    setActiveBlockId(null);
  }, [activeSectionId]);

  const filterCounts = useMemo(() => {
    const blocks = activeSection?.blocks ?? [];
    const counts: Record<BlockFilter, number> = {
      all: blocks.length,
      definition: 0,
      theorem: 0,
      example: 0,
      pitfall: 0,
    };
    for (const block of blocks) {
      if (block.type === 'definition') counts.definition += 1;
      else if (
        block.type === 'theorem' ||
        block.type === 'proposition' ||
        block.type === 'lemma' ||
        block.type === 'corollary'
      ) {
        counts.theorem += 1;
      } else if (
        block.type === 'example' ||
        block.type === 'remark' ||
        block.type === 'notation'
      ) {
        counts.example += 1;
      } else if (block.type === 'pitfall') {
        counts.pitfall += 1;
      }
    }
    return counts;
  }, [activeSection]);

  const visibleFilterGroups = useMemo(
    () =>
      BLOCK_FILTER_GROUPS.filter(
        (group) => group.id === 'all' || filterCounts[group.id] > 0,
      ),
    [filterCounts],
  );

  const filteredBlocks = useMemo(() => {
    const blocks = activeSection?.blocks ?? [];
    if (blockFilter === 'all') return blocks;
    const group = BLOCK_FILTER_GROUPS.find((g) => g.id === blockFilter);
    if (!group?.types) return blocks;
    return blocks.filter((block) => group.types!.includes(block.type));
  }, [activeSection, blockFilter]);

  const hasProofsInFiltered = useMemo(
    () => filteredBlocks.some((block) => Boolean(block.proof)),
    [filteredBlocks],
  );

  useEffect(() => {
    if (filteredBlocks.length === 0) {
      setActiveBlockId(null);
      return;
    }
    setActiveBlockId((prev) =>
      prev && filteredBlocks.some((b) => b.id === prev)
        ? prev
        : filteredBlocks[0].id,
    );

    if (typeof IntersectionObserver === 'undefined') return;
    const elements = filteredBlocks
      .map((b) => document.getElementById(`block-${b.id}`))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id.replace(/^block-/, '');
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        }
        if (visibleRatios.size > 0) {
          for (const block of filteredBlocks) {
            if (visibleRatios.has(block.id)) {
              setActiveBlockId(block.id);
              break;
            }
          }
        }
      },
      {
        rootMargin: '-12% 0px -65% 0px',
        threshold: [0, 0.25, 0.6],
      },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [filteredBlocks]);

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

  const handleToggleAllProofs = () => {
    const currentlyOpen = proofToggleSignal?.open ?? false;
    setProofToggleSignal((prev) => ({
      open: !currentlyOpen,
      version: (prev?.version ?? 0) + 1,
    }));
  };

  const handleJumpToBlock = (blockId: string) => {
    const target = document.getElementById(`block-${blockId}`);
    if (!target) return;
    setActiveBlockId(blockId);
    target.scrollIntoView({
      behavior: getPrefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const allProofsOpen = proofToggleSignal?.open ?? false;
  const statusLabel = progress
    ? STATUS_OPTIONS.find((opt) => opt.value === progress.status)?.label ??
      'Offen'
    : 'Offen';

  const inspectorBody =
    activeSection && progress ? (
      <div className="chapter-inspector-inner">
        {filteredBlocks.length > 0 && (
          <section className="inspector-section" aria-label="Auf dieser Seite">
            <h3 className="inspector-title">Auf dieser Seite</h3>
            <ul className="inspector-toc">
              {filteredBlocks.map((block) => {
                const isActive = activeBlockId === block.id;
                return (
                  <li key={block.id}>
                    <a
                      href={`#block-${block.id}`}
                      className={`inspector-toc-link${isActive ? ' active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleJumpToBlock(block.id);
                      }}
                    >
                      <span
                        className={`inspector-toc-dot type-${block.type}`}
                        aria-hidden="true"
                      />
                      <span className="inspector-toc-text">
                        {block.number && (
                          <span className="inspector-toc-num">
                            {block.number}
                          </span>
                        )}
                        <MathText text={block.title} inline />
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <section
          className="inspector-section"
          aria-label="Lernstatus und Sicherheit"
        >
          <h3 className="inspector-title">Lernstatus &amp; Sicherheit</h3>
          <div
            className="inspector-status-grid"
            role="group"
            aria-label="Abschnittsstatus"
          >
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`inspector-status-btn ${opt.value}${progress.status === opt.value ? ' active' : ''}`}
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

          <div className="inspector-confidence-row">
            <span className="inspector-field-label tabular-nums">
              Sicherheit ({progress.confidence}/5)
            </span>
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
                    <Star size={17} fill={filled ? 'currentColor' : 'none'} />
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {activeSection.keyConcepts.length > 0 && (
          <section className="inspector-section" aria-label="Kernbegriffe">
            <div className="inspector-heading-row">
              <h3 className="inspector-title">Kernbegriffe</h3>
              <span className="inspector-count">
                {progress.checkedConcepts.length}/
                {activeSection.keyConcepts.length}
              </span>
            </div>
            <div className="inspector-checklist">
              {activeSection.keyConcepts.map((concept) => {
                const checked = progress.checkedConcepts.includes(concept.id);
                return (
                  <label
                    key={concept.id}
                    className={`inspector-check-item${checked ? ' checked' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        store.actions.toggleConcept(
                          activeSection.id,
                          concept.id,
                        )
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

        <section className="inspector-section" aria-label="Eigene Notizen">
          <div className="inspector-heading-row">
            <label
              htmlFor={`notes-${activeSection.id}`}
              className="inspector-title"
            >
              Eigene Notizen
            </label>
            <span className="inspector-notes-hint">Lokal gespeichert</span>
          </div>
          <textarea
            id={`notes-${activeSection.id}`}
            className="textarea inspector-notes-area"
            placeholder="Beweisideen, Klausurhinweise oder offene Fragen ..."
            value={progress.notes}
            onChange={(e) =>
              store.actions.setSectionNotes(activeSection.id, e.target.value)
            }
          />
        </section>
      </div>
    ) : null;

  return (
    <div className="chapter-page">
      <div className="reading-progress-bar no-print" aria-hidden="true">
        <span style={{ transform: `scaleX(${readPct / 100})` }} />
      </div>

      <div className="chapter-workspace">
        <div className="chapter-main">
          {/* Compact Chapter Header */}
          <header className="chapter-header">
            <h1 className="chapter-title">
              Kapitel {chapter.id}: {chapter.title}
            </h1>
            <p className="chapter-subtitle">
              Skriptseiten {chapter.pageRange}
              {chapter.subtitle ? `, ${chapter.subtitle}` : ''}
            </p>

            <div className="chapter-header-meta">
              <div className="chapter-progress-inline">
                <div className="chapter-progress-row">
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

              <div className="chapter-quick-links no-print">
                <a href={`#/quiz/${chapter.id}`} className="btn btn-sm">
                  <HelpCircle size={14} aria-hidden="true" /> Quiz
                </a>
                <a href={`#/karten/${chapter.id}`} className="btn btn-sm">
                  <Layers size={14} aria-hidden="true" /> Karteikarten
                </a>
                <a href={`#/formeln/${chapter.id}`} className="btn btn-sm">
                  <Sigma size={14} aria-hidden="true" /> Formeln
                </a>
              </div>
            </div>
          </header>

          {/* Guiding Ideas (Collapsed by default) */}
          {chapter.guidingIdeas.length > 0 && (
            <details className="chapter-disclosure">
              <summary>
                <span>Leitideen des Kapitels anzeigen</span>
                <ChevronDown
                  size={16}
                  className="chapter-disclosure-chevron"
                  aria-hidden="true"
                />
              </summary>
              <div className="chapter-disclosure-body">
                <ul className="chapter-quiet-list">
                  {chapter.guidingIdeas.map((idea, idx) => (
                    <li key={idx}>
                      <MathText text={idea} inline />
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          )}

          {/* Section Tabs */}
          <nav
            className="chapter-section-tabs no-print"
            aria-label="Abschnitte in diesem Kapitel"
          >
            {chapter.sections.map((sec) => {
              const secStatus = store.helpers.getSectionProgress(sec.id).status;
              const active = activeSection?.id === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#/kapitel/${chapter.id}/${sec.id}`}
                  className={`chapter-section-tab${active ? ' active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                >
                  <span
                    className={`status-dot ${secStatus}`}
                    aria-hidden="true"
                  />
                  <span className="chapter-section-tab-id">{sec.id}</span>
                  <span>{sec.title}</span>
                </a>
              );
            })}
          </nav>

          {/* Active Section */}
          {activeSection && progress && (
            <article>
              <header className="chapter-section-header">
                <h2 className="chapter-section-title">
                  {activeSection.title}
                </h2>
                <div className="chapter-section-meta">
                  <span className="chapter-meta-item">
                    Abschnitt {activeSection.id}
                  </span>
                  <span className="chapter-meta-item">
                    S. {activeSection.pageRange}
                  </span>
                  <span className="chapter-meta-item">
                    <Clock size={13} aria-hidden="true" />
                    ca. {activeSection.estimatedMinutes} Min
                  </span>
                  {labMeta && (
                    <button
                      type="button"
                      className="chapter-meta-lab-link no-print"
                      onClick={() => handleOpenLab(labMeta.id)}
                    >
                      <FlaskConical size={13} aria-hidden="true" />
                      {labMeta.title}
                    </button>
                  )}
                </div>
                <div className="chapter-section-summary">
                  <MathText text={activeSection.summary} />
                </div>

                {activeSection.learningGoals.length > 0 && (
                  <details className="chapter-disclosure chapter-goals">
                    <summary>
                      <span>
                        Lernziele ({activeSection.learningGoals.length})
                      </span>
                      <ChevronDown
                        size={16}
                        className="chapter-disclosure-chevron"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="chapter-disclosure-body">
                      <ul className="chapter-quiet-list">
                        {activeSection.learningGoals.map((goal, idx) => (
                          <li key={idx}>
                            <MathText text={goal} inline />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </details>
                )}
              </header>

              {/* Filter & Proof Toggle Toolbar */}
              {activeSection.blocks.length > 0 && (
                <div
                  className="chapter-toolbar no-print"
                  role="region"
                  aria-label="Inhalte filtern"
                >
                  <div
                    className="chapter-filter-group"
                    role="group"
                    aria-label="Blocktyp filtern"
                  >
                    {visibleFilterGroups.map((group) => {
                      const active = blockFilter === group.id;
                      return (
                        <button
                          key={group.id}
                          type="button"
                          className={`chapter-filter-btn${active ? ' active' : ''}`}
                          aria-pressed={active}
                          onClick={() => setBlockFilter(group.id)}
                        >
                          <span>{group.label}</span>
                          <span className="chapter-filter-count">
                            {filterCounts[group.id]}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {hasProofsInFiltered && (
                    <button
                      type="button"
                      className="chapter-proof-toggle"
                      aria-pressed={allProofsOpen}
                      onClick={handleToggleAllProofs}
                    >
                      <ChevronsUpDown size={14} aria-hidden="true" />
                      {allProofsOpen
                        ? 'Alle Beweise schließen'
                        : 'Alle Beweise öffnen'}
                    </button>
                  )}
                </div>
              )}

              {/* Script Blocks */}
              <section
                className="chapter-blocks"
                aria-label="Skriptinhalte"
              >
                {filteredBlocks.length > 0 ? (
                  filteredBlocks.map((block) => (
                    <ScriptBlockCard
                      key={block.id}
                      block={block}
                      onOpenLab={handleOpenLab}
                      proofToggleSignal={proofToggleSignal}
                    />
                  ))
                ) : (
                  <div className="chapter-empty-filter">
                    <p>
                      Für diesen Filter sind in Abschnitt {activeSection.id}{' '}
                      keine Einträge vorhanden.
                    </p>
                    <button
                      type="button"
                      className="btn btn-sm"
                      style={{ marginTop: 10 }}
                      onClick={() => setBlockFilter('all')}
                    >
                      Alle Blöcke anzeigen
                    </button>
                  </div>
                )}
              </section>

              {/* Inline Embedded Interactive Lab */}
              {labMeta && (
                <section
                  className="chapter-lab-section"
                  aria-label={`Interaktives Labor: ${labMeta.title}`}
                >
                  <div className="chapter-lab-header">
                    <h3 className="chapter-lab-title">
                      <FlaskConical
                        size={18}
                        color="var(--accent)"
                        aria-hidden="true"
                      />
                      Interaktives Labor: {labMeta.title}
                    </h3>
                    <a
                      href={`#/labs/${labMeta.id}`}
                      className="btn btn-sm btn-ghost no-print"
                    >
                      Im Vollbild öffnen
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                  {LabComponent ? (
                    <LabComponent />
                  ) : (
                    <div className="chapter-lab-placeholder">
                      Das Labor „{labMeta.title}“ wird geladen ...
                    </div>
                  )}
                </section>
              )}

              {/* Prev / Next Navigation */}
              <nav
                className="section-nav-footer no-print"
                aria-label="Abschnittsnavigation"
              >
                {prevSection ? (
                  <a
                    href={`#/kapitel/${prevSection.chapterId}/${prevSection.id}`}
                    className="btn"
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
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
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <a href="#/klausur" className="btn btn-primary">
                    Zur Probeklausur
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                )}
              </nav>
            </article>
          )}
        </div>

        {/* Sticky Inspector Rail (desktop) / Collapsible Drawer (mobile/tablet) */}
        {activeSection && progress && (
          <aside
            className="chapter-inspector no-print"
            aria-label="Seitenwerkzeuge"
          >
            {isDesktop ? (
              inspectorBody
            ) : (
              <details className="chapter-mobile-tools">
                <summary>
                  <span>Lernstatus, Kernbegriffe &amp; Notizen</span>
                  <span className="chapter-mobile-tools-summary-meta">
                    <span
                      className={`status-dot ${progress.status}`}
                      aria-hidden="true"
                    />
                    <span>{statusLabel}</span>
                    {activeSection.keyConcepts.length > 0 && (
                      <span>
                        {progress.checkedConcepts.length}/
                        {activeSection.keyConcepts.length}
                      </span>
                    )}
                    <ChevronDown
                      size={16}
                      className="chapter-disclosure-chevron"
                      aria-hidden="true"
                    />
                  </span>
                </summary>
                {inspectorBody}
              </details>
            )}
          </aside>
        )}
      </div>

      {showTop && (
        <button
          type="button"
          className="back-to-top-btn no-print"
          aria-label="Nach oben scrollen"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: getPrefersReducedMotion() ? 'auto' : 'smooth',
            })
          }
        >
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
