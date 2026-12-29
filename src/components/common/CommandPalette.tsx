import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  FileText,
  FlaskConical,
  Search,
  Sigma,
  X,
} from 'lucide-react';
import type { Chapter, FormulaEntry } from '../../types';
import { labList } from '../labs';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  chapters: Chapter[];
  formulas: FormulaEntry[];
  onNavigate: (hash: string) => void;
}

interface SearchItem {
  id: string;
  group: 'Kapitel' | 'Abschnitt' | 'Formel' | 'Labor';
  title: string;
  subtitle: string;
  hash: string;
  keywords: string;
}

function stripLatex(s: string): string {
  return s
    .replace(/\$/g, '')
    .replace(/\\mathbb\{([A-Za-z])\}/g, '$1')
    .replace(/\\varepsilon/g, 'ε')
    .replace(/\\delta/g, 'δ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function CommandPalette({
  open,
  onClose,
  chapters,
  formulas,
  onNavigate,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pointerStartedOutside = useRef(false);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  const allItems = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = [];

    for (const ch of chapters) {
      items.push({
        id: `ch-${ch.id}`,
        group: 'Kapitel',
        title: `Kapitel ${ch.id}: ${ch.title}`,
        subtitle: `Seiten ${ch.pageRange} · ${ch.sections.length} Abschnitte`,
        hash: `#/kapitel/${ch.id}`,
        keywords: `${ch.id} ${ch.title} ${ch.subtitle ?? ''}`.toLowerCase(),
      });
      for (const sec of ch.sections) {
        items.push({
          id: `sec-${sec.id}`,
          group: 'Abschnitt',
          title: `${sec.id} ${sec.title}`,
          subtitle: `Kapitel ${ch.id} · S. ${sec.pageRange}`,
          hash: `#/kapitel/${ch.id}/${encodeURIComponent(sec.id)}`,
          keywords: `${sec.id} ${sec.title} ${sec.summary} ${ch.title}`.toLowerCase(),
        });
      }
    }

    for (const lab of labList) {
      items.push({
        id: `lab-${lab.id}`,
        group: 'Labor',
        title: lab.title,
        subtitle: `${lab.subtitle} · Kap. ${lab.chapterIds.join(', ')}`,
        hash: `#/labs/${lab.id}`,
        keywords: `${lab.title} ${lab.subtitle} ${lab.description} labor visualisierung`.toLowerCase(),
      });
    }

    for (const f of formulas) {
      items.push({
        id: `form-${f.id}`,
        group: 'Formel',
        title: stripLatex(f.title),
        subtitle: `Kapitel ${f.chapterId}${f.description ? ` · ${stripLatex(f.description)}` : ''}`,
        hash: `#/formeln/${f.chapterId}`,
        keywords: `${f.title} ${f.latex} ${f.description ?? ''} ${(f.tags ?? []).join(' ')} formel`.toLowerCase(),
      });
    }

    return items;
  }, [chapters, formulas]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      const quickLabs = allItems.filter((i) => i.group === 'Labor').slice(0, 3);
      const quickChapters = allItems.filter((i) => i.group === 'Kapitel').slice(0, 6);
      const quickFormulas = allItems.filter((i) => i.group === 'Formel').slice(0, 3);
      return [...quickChapters, ...quickLabs, ...quickFormulas];
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    return allItems
      .filter((item) => tokens.every((tok) => item.keywords.includes(tok)))
      .slice(0, 18);
  }, [allItems, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setQuery('');
      setActiveIdx(0);
      dialog.showModal();
      window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const selectItem = (item: SearchItem) => {
    onClose();
    onNavigate(item.hash);
  };

  const renderIcon = (group: SearchItem['group']) => {
    switch (group) {
      case 'Kapitel':
        return <BookOpen size={15} aria-hidden="true" />;
      case 'Abschnitt':
        return <FileText size={15} aria-hidden="true" />;
      case 'Labor':
        return <FlaskConical size={15} aria-hidden="true" />;
      case 'Formel':
        return <Sigma size={15} aria-hidden="true" />;
    }
  };

  const isOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      className="command-dialog"
      aria-label="Schnellsuche"
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      onPointerDown={(e) => {
        if (e.target === dialogRef.current && isOutside(e)) {
          pointerStartedOutside.current = true;
        }
      }}
      onPointerUp={(e) => {
        if (
          pointerStartedOutside.current &&
          e.target === dialogRef.current &&
          isOutside(e)
        ) {
          dialogRef.current?.close();
        }
        pointerStartedOutside.current = false;
      }}
    >
      <div className="command-shell">
        <div className="command-input-row">
          <Search size={17} color="var(--text-muted)" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="command-input"
            placeholder="Kapitel, Abschnitt, Formel oder Labor suchen ..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIdx((i) => Math.min(Math.max(results.length - 1, 0), i + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIdx((i) => Math.max(0, i - 1));
              } else if (e.key === 'Enter' && results[activeIdx]) {
                e.preventDefault();
                selectItem(results[activeIdx]);
              }
            }}
            aria-label="Suchbegriff"
          />
          <button
            type="button"
            className="btn btn-ghost btn-icon btn-sm"
            aria-label="Suche schließen"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="command-results" role="listbox" aria-label="Suchergebnisse">
          {results.length === 0 ? (
            <div className="command-empty">
              Keine Treffer für „{query.trim()}“.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIdx}
                className={`command-item${idx === activeIdx ? ' active' : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => selectItem(item)}
              >
                <span className="command-item-icon">{renderIcon(item.group)}</span>
                <span className="command-item-body">
                  <span className="command-item-title">{item.title}</span>
                  <span className="command-item-sub">{item.subtitle}</span>
                </span>
                <span className="command-item-group">{item.group}</span>
              </button>
            ))
          )}
        </div>

        <footer className="command-footer">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> navigieren
          </span>
          <span>
            <kbd>Enter</kbd> öffnen
          </span>
          <span>
            <kbd>Esc</kbd> schließen
          </span>
        </footer>
      </div>
    </dialog>
  );
}
