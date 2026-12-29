import { useEffect, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  BookOpen,
  CalendarClock,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  FlaskConical,
  HelpCircle,
  Layers,
  LayoutDashboard,
  Monitor,
  Moon,
  Search,
  Sigma,
  Sun,
  X,
} from 'lucide-react';
import type { Chapter, ThemePreference } from '../../types';
import type { LearningStore } from '../../store/useLearningStore';

export type Route =
  | { page: 'dashboard' }
  | { page: 'chapter'; chapterId: number; sectionId?: string }
  | { page: 'quiz'; chapterId?: number }
  | { page: 'flashcards'; chapterId?: number }
  | { page: 'exam' }
  | { page: 'labs'; labId?: string }
  | { page: 'formulas'; chapterId?: number };

interface SidebarProps {
  route: Route;
  chapters: Chapter[];
  store: LearningStore;
  mobileOpen: boolean;
  desktopCollapsed: boolean;
  sidebarWidth: number;
  minWidth: number;
  maxWidth: number;
  isResizing: boolean;
  onCloseMobile: () => void;
  onToggleDesktopCollapse: () => void;
  onStartResize: (e: ReactPointerEvent<HTMLDivElement>) => void;
  onAdjustWidth: (width: number) => void;
  onResetWidth: () => void;
  onOpenSearch: () => void;
}

export function Sidebar({
  route,
  chapters,
  store,
  mobileOpen,
  desktopCollapsed,
  sidebarWidth,
  minWidth,
  maxWidth,
  isResizing,
  onCloseMobile,
  onToggleDesktopCollapse,
  onStartResize,
  onAdjustWidth,
  onResetWidth,
  onOpenSearch,
}: SidebarProps) {
  const [expandedChapterIds, setExpandedChapterIds] = useState<number[]>(() =>
    route.page === 'chapter' ? [route.chapterId] : [1],
  );

  // Auto-expand active chapter when navigating
  useEffect(() => {
    if (route.page === 'chapter') {
      setExpandedChapterIds((prev) =>
        prev.includes(route.chapterId) ? prev : [...prev, route.chapterId],
      );
    }
  }, [route]);

  const toggleExpand = (chapterId: number) => {
    setExpandedChapterIds((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId],
    );
  };

  const { overallStats, daysUntilExam, getChapterStats, getSectionProgress } =
    store.helpers;

  const themeOptions: { value: ThemePreference; label: string; icon: typeof Sun }[] = [
    { value: 'light', label: 'Hell', icon: Sun },
    { value: 'dark', label: 'Dunkel', icon: Moon },
    { value: 'system', label: 'System', icon: Monitor },
  ];

  const handleNavClick = () => {
    onCloseMobile();
  };

  const handleCloseClick = () => {
    if (mobileOpen || window.matchMedia('(max-width: 860px)').matches) {
      onCloseMobile();
    } else {
      onToggleDesktopCollapse();
    }
  };

  return (
    <aside
      className={`sidebar no-print${mobileOpen ? ' open' : ''}`}
      aria-label="Hauptnavigation"
      aria-hidden={desktopCollapsed && !mobileOpen ? true : undefined}
    >
      <div className="sidebar-header">
        <a href="#/" className="brand-link" onClick={handleNavClick}>
          <div className="brand-mark" aria-hidden="true">
            ∫
          </div>
          <div>
            <div className="brand-title">Mathematik 3 · Analysis</div>
            <div className="brand-subtitle">HsH · Winter 2026/27</div>
          </div>
        </a>
        <button
          type="button"
          className="btn btn-ghost btn-icon sidebar-close-btn"
          aria-label="Seitenleiste ausblenden"
          title="Seitenleiste ausblenden (⌘B / Strg+B)"
          onClick={handleCloseClick}
        >
          <X size={18} />
        </button>
      </div>

      <div className="sidebar-countdown" title={`Klausurdatum: ${store.state.examDate}`}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <CalendarClock size={14} color="var(--accent)" />
          Klausur in
        </span>
        <strong>
          {daysUntilExam > 0
            ? `${daysUntilExam} ${daysUntilExam === 1 ? 'Tag' : 'Tagen'}`
            : daysUntilExam === 0
              ? 'Heute'
              : 'Vorbei'}
        </strong>
      </div>

      <button
        type="button"
        className="sidebar-search-btn"
        onClick={() => {
          onCloseMobile();
          onOpenSearch();
        }}
        aria-label="Schnellsuche öffnen (Befehl+K oder Strg+K)"
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <Search size={14} aria-hidden="true" />
          Schnellsuche
        </span>
        <kbd className="sidebar-kbd">⌘K</kbd>
      </button>

      <div className="sidebar-scroll">
        <div className="nav-section-label">Lernbereiche</div>
        <nav className="nav-list" aria-label="Bereiche">
          <a
            href="#/"
            className={`nav-item${route.page === 'dashboard' ? ' active' : ''}`}
            onClick={handleNavClick}
          >
            <LayoutDashboard size={17} />
            <span>Übersicht</span>
          </a>
          <a
            href={
              chapters.length > 0
                ? `#/kapitel/${route.page === 'chapter' ? route.chapterId : chapters[0].id}`
                : '#/kapitel/1'
            }
            className={`nav-item${route.page === 'chapter' ? ' active' : ''}`}
            onClick={handleNavClick}
          >
            <BookOpen size={17} />
            <span>Kapitel</span>
            <span className="badge" style={{ marginLeft: 'auto' }}>
              {overallStats.mastered}/{overallStats.totalSections}
            </span>
          </a>
          <a
            href="#/quiz"
            className={`nav-item${route.page === 'quiz' ? ' active' : ''}`}
            onClick={handleNavClick}
          >
            <HelpCircle size={17} />
            <span>Quiz-Trainer</span>
          </a>
          <a
            href="#/karten"
            className={`nav-item${route.page === 'flashcards' ? ' active' : ''}`}
            onClick={handleNavClick}
          >
            <Layers size={17} />
            <span>Karteikarten</span>
            {overallStats.dueFlashcardsCount > 0 && (
              <span className="nav-badge" title="Fällige Karten">
                {overallStats.dueFlashcardsCount}
              </span>
            )}
          </a>
          <a
            href="#/klausur"
            className={`nav-item${route.page === 'exam' ? ' active' : ''}`}
            onClick={handleNavClick}
          >
            <ClipboardCheck size={17} />
            <span>Probeklausur</span>
          </a>
          <a
            href="#/labs"
            className={`nav-item${route.page === 'labs' ? ' active' : ''}`}
            onClick={handleNavClick}
          >
            <FlaskConical size={17} />
            <span>Interaktive Labs</span>
          </a>
          <a
            href="#/formeln"
            className={`nav-item${route.page === 'formulas' ? ' active' : ''}`}
            onClick={handleNavClick}
          >
            <Sigma size={17} />
            <span>Formelsammlung</span>
          </a>
        </nav>

        <div className="nav-section-label" style={{ marginTop: '0.65rem' }}>
          Skript-Kapitel ({chapters.length})
        </div>

        {chapters.length === 0 ? (
          <p
            style={{
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              padding: '0.25rem 0.65rem',
            }}
          >
            Kapitel werden geladen …
          </p>
        ) : (
          <div>
            {chapters.map((chapter) => {
              const expanded = expandedChapterIds.includes(chapter.id);
              const stats = getChapterStats(chapter.id);
              const isChapterActive =
                route.page === 'chapter' && route.chapterId === chapter.id;

              return (
                <div key={chapter.id} className="chapter-nav-group">
                  <div className="chapter-nav-row">
                    <button
                      type="button"
                      className="chapter-expand-btn"
                      aria-expanded={expanded}
                      aria-label={`Abschnitte von Kapitel ${chapter.id} ${expanded ? 'zuklappen' : 'aufklappen'}`}
                      onClick={() => toggleExpand(chapter.id)}
                    >
                      {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </button>
                    <a
                      href={`#/kapitel/${chapter.id}`}
                      className={`chapter-nav-link${isChapterActive ? ' active' : ''}`}
                      onClick={handleNavClick}
                    >
                      <div className="chapter-nav-title-row">
                        <span className="chapter-num">
                          {chapter.id}
                        </span>
                        <span className="chapter-nav-name" title={chapter.title}>
                          {chapter.title}
                        </span>
                        <span className="chapter-nav-pct">{stats.completionPct}%</span>
                      </div>
                      <div className="chapter-mini-bar" aria-hidden="true">
                        <span style={{ width: `${stats.completionPct}%` }} />
                      </div>
                    </a>
                  </div>

                  {expanded && chapter.sections.length > 0 && (
                    <div className="chapter-sublist">
                      {chapter.sections.map((section) => {
                        const secStatus = getSectionProgress(section.id).status;
                        const isSecActive =
                          isChapterActive && route.sectionId === section.id;
                        return (
                          <a
                            key={section.id}
                            href={`#/kapitel/${chapter.id}/${section.id}`}
                            className={`section-nav-link${isSecActive ? ' active' : ''}`}
                            onClick={handleNavClick}
                            title={`${section.id} ${section.title}`}
                          >
                            <span
                              className={`status-dot ${secStatus}`}
                              aria-hidden="true"
                            />
                            <span className="section-nav-label">
                              {section.id} {section.title}
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="sidebar-footer">
        <div className="theme-toggle-label">
          <span>Darstellung</span>
          <span className="mono" style={{ fontSize: '0.68rem' }}>
            {store.state.theme === 'system'
              ? 'Auto'
              : store.state.theme === 'dark'
                ? 'Dunkel'
                : 'Hell'}
          </span>
        </div>
        <div className="theme-segmented" role="group" aria-label="Farbschema wählen">
          {themeOptions.map((opt) => {
            const Icon = opt.icon;
            const active = store.state.theme === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                className={active ? 'active' : ''}
                aria-pressed={active}
                onClick={() => store.actions.setTheme(opt.value)}
              >
                <Icon size={13} aria-hidden="true" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {!desktopCollapsed && (
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Breite der Seitenleiste anpassen"
          aria-valuemin={minWidth}
          aria-valuemax={maxWidth}
          aria-valuenow={sidebarWidth}
          tabIndex={0}
          title="Ziehen zum Anpassen · Doppelklick zum Zurücksetzen"
          className={`sidebar-resize-handle${isResizing ? ' active' : ''}`}
          onPointerDown={onStartResize}
          onDoubleClick={onResetWidth}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              onAdjustWidth(sidebarWidth - 16);
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              onAdjustWidth(sidebarWidth + 16);
            } else if (e.key === 'Home') {
              e.preventDefault();
              onResetWidth();
            }
          }}
        />
      )}
    </aside>
  );
}
