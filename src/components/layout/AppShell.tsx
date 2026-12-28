import { useEffect, useState, type ReactNode } from 'react';
import { Menu } from 'lucide-react';
import type { Chapter } from '../../types';
import type { LearningStore } from '../../store/useLearningStore';
import { Sidebar, type Route } from './Sidebar';

interface AppShellProps {
  route: Route;
  chapters: Chapter[];
  store: LearningStore;
  children: ReactNode;
}

export function AppShell({ route, chapters, store, children }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile drawer on route change or Escape
  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <div className="app-shell">
      <header className="mobile-topbar no-print">
        <button
          type="button"
          className="btn btn-ghost btn-icon"
          aria-label="Navigation öffnen"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={20} />
        </button>
        <a
          href="#/"
          className="serif"
          style={{
            fontWeight: 700,
            fontSize: '0.98rem',
            color: 'var(--text)',
            textDecoration: 'none',
          }}
        >
          Mathematik 3 · Analysis
        </a>
        <span className="badge badge-accent tabular-nums">
          {store.helpers.daysUntilExam > 0
            ? `${store.helpers.daysUntilExam}d`
            : 'Klausur'}
        </span>
      </header>

      <div
        className={`sidebar-backdrop no-print${mobileOpen ? ' open' : ''}`}
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
      />

      <Sidebar
        route={route}
        chapters={chapters}
        store={store}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <main className="app-main" id="main-content">
        <div className="page-container">{children}</div>
      </main>
    </div>
  );
}
