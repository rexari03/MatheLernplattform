import { useEffect, useRef } from 'react';
import { AlertTriangle, FlaskConical } from 'lucide-react';
import type { ScriptBlock, ScriptBlockType } from '../../types';
import { labRegistry } from '../labs';
import { MathText } from './MathText';
import './ScriptBlockCard.css';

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
  proofToggleSignal?: { open: boolean; version: number };
}

export function ScriptBlockCard({
  block,
  onOpenLab,
  proofToggleSignal,
}: ScriptBlockCardProps) {
  const label = BLOCK_LABELS[block.type];
  const labMeta = block.labId ? labRegistry[block.labId] : undefined;
  const detailsRef = useRef<HTMLDetailsElement | null>(null);

  useEffect(() => {
    if (!proofToggleSignal || proofToggleSignal.version === 0) return;
    if (detailsRef.current) {
      detailsRef.current.open = proofToggleSignal.open;
    }
  }, [proofToggleSignal?.open, proofToggleSignal?.version]);

  return (
    <article
      id={`block-${block.id}`}
      className={`script-block script-block--${block.type}`}
    >
      <header className="script-block-header">
        <span className="script-block-kind">
          {block.type === 'pitfall' && (
            <AlertTriangle
              size={14}
              aria-hidden="true"
              className="script-block-kind-icon"
            />
          )}
          {label}
          {block.number ? ` ${block.number}` : ''}
        </span>
        <h3 className="script-block-title">
          <MathText text={block.title} inline />
        </h3>
        <div className="script-block-meta">
          <span className="script-block-page" title="Skriptseite">
            S. {block.scriptPage}
          </span>
        </div>
      </header>

      <div className="script-block-body">
        <MathText text={block.content} />
      </div>

      {block.proof && (
        <details ref={detailsRef} className="script-proof">
          <summary>Beweis / Beweisidee anzeigen</summary>
          <div className="script-proof-content">
            <MathText text={block.proof} />
          </div>
        </details>
      )}

      {block.labId && labMeta && (
        <footer className="script-block-footer no-print">
          <button
            type="button"
            className="script-block-lab-btn"
            onClick={() => {
              if (onOpenLab && block.labId) {
                onOpenLab(block.labId);
              } else if (block.labId) {
                window.location.hash = `#/labs/${block.labId}`;
              }
            }}
          >
            <FlaskConical size={14} aria-hidden="true" />
            Labor: {labMeta.title}
          </button>
        </footer>
      )}
    </article>
  );
}
