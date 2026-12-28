import type { ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';
import './labs.css';

export interface LabTabItem {
  id: string;
  label: ReactNode;
}

export interface LabContainerProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  tabs?: LabTabItem[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  onReset?: () => void;
  headerActions?: ReactNode;
  children: ReactNode;
}

export function LabContainer({
  eyebrow = 'Interaktives Labor',
  title,
  subtitle,
  tabs,
  activeTab,
  onTabChange,
  onReset,
  headerActions,
  children,
}: LabContainerProps) {
  return (
    <section className="math-lab-card" aria-label={typeof title === 'string' ? title : eyebrow}>
      <header className="math-lab-header">
        <div className="math-lab-title-group">
          <span className="math-lab-eyebrow">{eyebrow}</span>
          <h3 className="math-lab-title">{title}</h3>
          {subtitle ? <p className="math-lab-subtitle">{subtitle}</p> : null}
        </div>
        <div className="math-lab-header-actions">
          {headerActions}
          {onReset ? (
            <button type="button" className="math-lab-btn" onClick={onReset}>
              <RotateCcw size={14} aria-hidden="true" />
              Zurücksetzen
            </button>
          ) : null}
        </div>
      </header>

      {tabs && tabs.length > 0 && onTabChange ? (
        <div role="tablist" className="math-lab-tabs" aria-label="Labormodus">
          {tabs.map((tab) => {
            const selected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className="math-lab-tab"
                onClick={() => onTabChange(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      ) : null}

      {children}
    </section>
  );
}
