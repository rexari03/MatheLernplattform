import { useEffect, useState, type ReactNode } from 'react';
import { Menu, Search } from 'lucide-react';
import type { Chapter, FormulaEntry } from '../../types';
import type { LearningStore } from '../../store/useLearningStore';
import { Sidebar, type Route } from './Sidebar';
import { CommandPalette } from '../common/CommandPalette';
import { ToastViewport, type ToastMessage } from '../common/Toast';

interface AppShellProps {
  route: Route;
  routeKey: string;
  chapters: Chapter[];
  formulas: FormulaEntry[];
  store: LearningStore;
  toasts: ToastMessage[];
  onDismissToast: (id: number) => void;
  children: ReactNode;
}

export function AppShell({
  route,
  routeKey,
  chapters,
  formulas,
  store,
  toasts,
  onDismissToast,
  children,
}: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Close mobile drawer on route change or Escape
  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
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
          style={{
            fontWeight: 700,
            fontSize: '0.96rem',
            letterSpacing: '-0.02em',
            color: 'var(--text)',
            textDecoration: 'none',
          }}
        >
          Mathematik 3 · Analysis
        </a>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <button
            type="button"
            className="btn btn-ghost btn-icon btn-sm"
            aria-label="Schnellsuche öffnen"
            onClick={() => setSearchOpen(true)}
          >
            <Search size={17} />
          </button>
          <span className="badge badge-accent tabular-nums">
            {store.helpers.daysUntilExam > 0
              ? `${store.helpers.daysUntilExam}d`
              : 'Klausur'}
          </span>
        </div>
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
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="app-main" id="main-content">
        <div key={routeKey} className="page-container page-enter">
          {children}
        </div>
      </main>

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        chapters={chapters}
        formulas={formulas}
        onNavigate={(hash) => {
          window.location.hash = hash;
        }}
      />

      <ToastViewport toasts={toasts} onDismiss={onDismissToast} />
    </div>
  );
}
