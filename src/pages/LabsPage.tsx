import { ArrowLeft, FlaskConical } from 'lucide-react';
import { labList, labRegistry } from '../components/labs';
import type { LabId } from '../types';

interface LabsPageProps {
  selectedLabId?: string;
}

export function LabsPage({ selectedLabId }: LabsPageProps) {
  const activeMeta =
    selectedLabId && selectedLabId in labRegistry
      ? labRegistry[selectedLabId as LabId]
      : undefined;

  if (activeMeta) {
    const LabComponent = activeMeta.component;
    return (
      <div>
        <div style={{ marginBottom: '0.85rem' }}>
          <a href="#/labs" className="btn btn-sm btn-ghost">
            <ArrowLeft size={15} /> Alle Labore
          </a>
        </div>

        <header className="page-header" style={{ marginBottom: '1.15rem' }}>
          <div className="page-eyebrow">
            Interaktives Analysis-Labor · Kapitel {activeMeta.chapterIds.join(' & ')}
          </div>
          <h1 className="page-title">{activeMeta.title}</h1>
          <p className="page-subtitle">{activeMeta.description}</p>
        </header>

        {LabComponent ? (
          <LabComponent />
        ) : (
          <div className="empty-state">
            <FlaskConical size={28} />
            <h3>Labor wird geladen</h3>
            <p>Die Komponente für „{activeMeta.title}“ ist noch nicht registriert.</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <header className="page-header">
        <div className="page-eyebrow">Visualisierung & Experimentieren</div>
        <h1 className="page-title">Interaktive Analysis-Labore</h1>
        <p className="page-subtitle">
          Erkunde zentrale Sätze und Verfahren der Vorlesung direkt im Diagramm — von
          ε-N-Folgenkonvergenz bis zum mehrdimensionalen Gradientenabstieg.
        </p>
      </header>

      <div className="labs-grid">
        {labList.map((lab) => (
          <article key={lab.id} className="lab-tile">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge badge-def">
                Kapitel {lab.chapterIds.join(', ')}
              </span>
              <FlaskConical size={18} color="var(--accent)" aria-hidden="true" />
            </div>
            <h2 className="serif" style={{ fontSize: '1.16rem', marginTop: 4 }}>
              {lab.title}
            </h2>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent)' }}>
              {lab.subtitle}
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', flex: 1 }}>
              {lab.description}
            </p>
            <div style={{ marginTop: 4 }}>
              <a href={`#/labs/${lab.id}`} className="btn btn-primary btn-sm">
                Labor öffnen →
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
