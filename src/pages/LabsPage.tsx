import { ArrowLeft, ArrowRight, FlaskConical } from 'lucide-react';
import { labList, labRegistry } from '../components/labs';
import { LabHeadingContext } from '../components/labs/LabContainer';
import { LabPreviewThumb } from '../components/labs/LabPreviewThumb';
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
          <h1 className="page-title">{activeMeta.title}</h1>
          <p className="page-subtitle">
            Kapitel {activeMeta.chapterIds.join(' und ')}: {activeMeta.description}
          </p>
        </header>

        {LabComponent ? (
          <LabHeadingContext.Provider value="h2">
            <LabComponent />
          </LabHeadingContext.Provider>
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

  const featured = labList[0];
  const restLabs = labList.slice(1);

  return (
    <div>
      <header className="page-header">
        <h1 className="page-title">Interaktive Analysis-Labore</h1>
        <p className="page-subtitle">
          Erkunde zentrale Sätze und Verfahren der Vorlesung direkt im Diagramm: von
          ε-N-Folgenkonvergenz bis zum mehrdimensionalen Gradientenabstieg.
        </p>
      </header>

      {featured && (
        <article className="lab-featured">
          <a href={`#/labs/${featured.id}`} className="lab-featured-media" tabIndex={-1}>
            <LabPreviewThumb labId={featured.id} large />
          </a>
          <div className="lab-featured-body">
            <div className="lab-meta-line">
              <span>Kapitel {featured.chapterIds.join(', ')}</span>
              <span>·</span>
              <span>{featured.subtitle}</span>
            </div>
            <h2 className="lab-featured-title">{featured.title}</h2>
            <p className="lab-featured-desc">{featured.description}</p>
            <div>
              <a href={`#/labs/${featured.id}`} className="btn btn-primary">
                Labor öffnen <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      )}

      <div className="labs-catalog">
        {restLabs.map((lab) => (
          <a key={lab.id} href={`#/labs/${lab.id}`} className="lab-row-card">
            <LabPreviewThumb labId={lab.id} />
            <div className="lab-row-body">
              <div className="lab-meta-line">
                <span>Kapitel {lab.chapterIds.join(', ')}</span>
                <span>·</span>
                <span>{lab.subtitle}</span>
              </div>
              <h2 className="lab-row-title">{lab.title}</h2>
              <p className="lab-row-desc">{lab.description}</p>
              <span className="lab-row-cta">
                Öffnen <ArrowRight size={14} aria-hidden="true" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
