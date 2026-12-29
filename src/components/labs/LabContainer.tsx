import { createContext, useContext, type ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';
import './labs.css';

export const LabHeadingContext = createContext<'h2' | 'h3'>('h3');

export interface LabTabItem {
  id: string;
  label: ReactNode;
}

export interface LabContainerProps {
  title: ReactNode;
  subtitle?: ReactNode;
  headingLevel?: 'h2' | 'h3';
  tabs?: LabTabItem[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  onReset?: () => void;
  headerActions?: ReactNode;
  children: ReactNode;
}

export function LabContainer({
  title,
  subtitle,
  headingLevel,
  tabs,
  activeTab,
  onTabChange,
  onReset,
  headerActions,
  children,
}: LabContainerProps) {
  const ctxLevel = useContext(LabHeadingContext);
  const Heading = headingLevel ?? ctxLevel;
  return (
    <section className="math-lab-card" aria-label={typeof title === 'string' ? title : 'Interaktives Labor'}>
      <header className="math-lab-header">
        <div className="math-lab-title-group">
          <Heading className="math-lab-title">{title}</Heading>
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
