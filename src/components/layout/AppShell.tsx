import {
  useCallback,
  useEffect,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { Menu, PanelLeftOpen, Search } from 'lucide-react';
import type { Chapter, FormulaEntry } from '../../types';
import type { LearningStore } from '../../store/useLearningStore';
import { Sidebar, type Route } from './Sidebar';
import { CommandPalette } from '../common/CommandPalette';
import { ToastViewport, type ToastMessage } from '../common/Toast';

export const SIDEBAR_DEFAULT_WIDTH = 284;
export const SIDEBAR_MIN_WIDTH = 220;
export const SIDEBAR_MAX_WIDTH = 460;

const STORAGE_COLLAPSED = 'mathe3_sidebar_collapsed';
const STORAGE_WIDTH = 'mathe3_sidebar_width';

function clampSidebarWidth(w: number): number {
  return Math.min(SIDEBAR_MAX_WIDTH, Math.max(SIDEBAR_MIN_WIDTH, Math.round(w)));
}

function readStoredCollapsed(): boolean {
  try {
    return localStorage.getItem(STORAGE_COLLAPSED) === '1';
  } catch {
    return false;
  }
}

function readStoredWidth(): number {
  try {
    const raw = Number(localStorage.getItem(STORAGE_WIDTH));
    if (Number.isFinite(raw) && raw > 0) {
      return clampSidebarWidth(raw);
    }
  } catch {
    // ignore storage errors
  }
  return SIDEBAR_DEFAULT_WIDTH;
}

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
  const [desktopCollapsed, setDesktopCollapsed] = useState<boolean>(readStoredCollapsed);
  const [sidebarWidth, setSidebarWidth] = useState<number>(readStoredWidth);
  const [isResizing, setIsResizing] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  // Persist sidebar preferences
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COLLAPSED, desktopCollapsed ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }, [desktopCollapsed]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WIDTH, String(sidebarWidth));
    } catch {
      // ignore storage errors
    }
  }, [sidebarWidth]);

  const toggleDesktopCollapse = useCallback(() => {
    setDesktopCollapsed((prev) => !prev);
  }, []);

  const adjustSidebarWidth = useCallback((nextWidth: number) => {
    setSidebarWidth(clampSidebarWidth(nextWidth));
  }, []);

  const resetSidebarWidth = useCallback(() => {
    setSidebarWidth(SIDEBAR_DEFAULT_WIDTH);
  }, []);

  const startResize = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (e.button !== 0 || desktopCollapsed) return;
      e.preventDefault();
      setIsResizing(true);
      const startX = e.clientX;
      const startWidth = sidebarWidth;

      const onPointerMove = (moveEvent: PointerEvent) => {
        const delta = moveEvent.clientX - startX;
        setSidebarWidth(clampSidebarWidth(startWidth + delta));
      };

      const onPointerUp = () => {
        setIsResizing(false);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
      };

      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
    },
    [desktopCollapsed, sidebarWidth],
  );

  // Keyboard shortcuts: Cmd/Ctrl+K (Search), Cmd/Ctrl+B (Toggle Sidebar), Esc (Mobile Drawer)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        const target = e.target as HTMLElement | null;
        const isEditable =
          target &&
          (target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.tagName === 'SELECT' ||
            target.isContentEditable);
        if (!isEditable) {
          e.preventDefault();
          toggleDesktopCollapse();
        }
        return;
      }
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, toggleDesktopCollapse]);

  const shellStyle = {
    '--sidebar-width': desktopCollapsed ? '0px' : `${sidebarWidth}px`,
  } as CSSProperties;

  const shellClassName = [
    'app-shell',
    desktopCollapsed ? 'sidebar-collapsed' : '',
    isResizing ? 'sidebar-resizing' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={shellClassName} style={shellStyle}>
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
        desktopCollapsed={desktopCollapsed}
        sidebarWidth={sidebarWidth}
        minWidth={SIDEBAR_MIN_WIDTH}
        maxWidth={SIDEBAR_MAX_WIDTH}
        isResizing={isResizing}
        onCloseMobile={() => setMobileOpen(false)}
        onToggleDesktopCollapse={toggleDesktopCollapse}
        onStartResize={startResize}
        onAdjustWidth={adjustSidebarWidth}
        onResetWidth={resetSidebarWidth}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="app-main" id="main-content">
        {desktopCollapsed && (
          <div className="sidebar-reopen-wrap no-print">
            <button
              type="button"
              className="btn btn-sm sidebar-reopen-btn"
              onClick={toggleDesktopCollapse}
              title="Seitenleiste öffnen (⌘B / Strg+B)"
              aria-label="Seitenleiste öffnen"
            >
              <PanelLeftOpen size={15} aria-hidden="true" />
              <span>Seitenleiste</span>
            </button>
          </div>
        )}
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
