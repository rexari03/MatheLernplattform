import { AlertTriangle, FlaskConical } from 'lucide-react';
import type { ScriptBlock, ScriptBlockType } from '../../types';
import { labRegistry } from '../labs';
import { MathText } from './MathText';

const BLOCK_LABELS: Record<ScriptBlockType, string> = {
  definition: 'Definition',
  theorem: 'Satz',
  proposition: 'Proposition',
  lemma: 'Lemma',
  corollary: 'Folgerung',
  example: 'Beispiel',
  remark: 'Bemerkung',
  notation: 'Notation',
  pitfall: 'Klausurfalle',
};

interface ScriptBlockCardProps {
  block: ScriptBlock;
  onOpenLab?: (labId: NonNullable<ScriptBlock['labId']>) => void;
}

export function ScriptBlockCard({ block, onOpenLab }: ScriptBlockCardProps) {
  const label = BLOCK_LABELS[block.type];
  const labMeta = block.labId ? labRegistry[block.labId] : undefined;

  return (
    <article
      id={`block-${block.id}`}
      className={`script-block script-block--${block.type}`}
    >
      <header className="script-block-header">
        <span className="script-block-kind">
          {block.type === 'pitfall' && (
            <AlertTriangle size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} />
          )}
          {label}
          {block.number ? ` ${block.number}` : ''}
        </span>
        <h3 className="script-block-title">
          <MathText text={block.title} inline />
        </h3>
        <div className="script-block-meta">
          <span className="script-page-pill" title="Skriptseite">
            S. {block.scriptPage}
          </span>
        </div>
      </header>

      <div className="script-block-body">
        <MathText text={block.content} />
      </div>

      {block.proof && (
        <details className="script-proof">
          <summary>Beweis / Beweisidee anzeigen</summary>
          <div className="script-proof-content">
            <MathText text={block.proof} />
          </div>
        </details>
      )}

      {(block.labId || (block.tags && block.tags.length > 0)) && (
        <footer className="script-block-footer">
          {block.labId && labMeta && (
            <button
              type="button"
              className="btn btn-sm btn-def no-print"
              onClick={() => {
                if (onOpenLab && block.labId) {
                  onOpenLab(block.labId);
                } else if (block.labId) {
                  window.location.hash = `#/labs/${block.labId}`;
                }
              }}
            >
              <FlaskConical size={14} />
              Labor: {labMeta.title}
            </button>
          )}
          {block.tags?.map((tag) => (
            <span key={tag} className="badge">
              {tag}
            </span>
          ))}
        </footer>
      )}
    </article>
  );
}
