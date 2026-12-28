import { Fragment, useMemo, type ReactNode } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
  inline?: boolean;
}

type Segment =
  | { type: 'text'; value: string }
  | { type: 'inline'; value: string }
  | { type: 'display'; value: string };

/**
 * Splits text into plain text, inline `$...$`, and display `$$...$$` segments.
 * Preserves escaped `\$` as a literal dollar sign.
 */
function tokenizeMath(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  let buffer = '';

  const flushText = () => {
    if (buffer.length > 0) {
      segments.push({ type: 'text', value: buffer });
      buffer = '';
    }
  };

  while (i < input.length) {
    const ch = input[i];

    // Escaped dollar sign
    if (ch === '\\' && input[i + 1] === '$') {
      buffer += '$';
      i += 2;
      continue;
    }

    // Display math $$...$$ (supports multiline)
    if (ch === '$' && input[i + 1] === '$') {
      const end = findClosingDelimiter(input, i + 2, '$$');
      if (end !== -1) {
        flushText();
        segments.push({ type: 'display', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    // Inline math $...$
    if (ch === '$') {
      const end = findClosingDelimiter(input, i + 1, '$');
      if (end !== -1) {
        const inner = input.slice(i + 1, end);
        if (inner.length > 0 && !/^\s+$/.test(inner)) {
          flushText();
          segments.push({ type: 'inline', value: inner });
          i = end + 1;
          continue;
        }
      }
    }

    buffer += ch;
    i += 1;
  }

  flushText();
  return segments;
}

function findClosingDelimiter(input: string, start: number, delim: '$' | '$$'): number {
  let i = start;
  while (i < input.length) {
    if (input[i] === '\\' && i + 1 < input.length) {
      i += 2;
      continue;
    }
    if (delim === '$$') {
      if (input[i] === '$' && input[i + 1] === '$') return i;
    } else if (input[i] === '$') {
      return i;
    }
    i += 1;
  }
  return -1;
}

function renderKatex(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex, {
    displayMode,
    throwOnError: false,
    strict: false,
    trust: false,
    output: 'htmlAndMathml',
  });
}

type InlineToken =
  | { type: 'text'; value: string }
  | { type: 'math'; value: string }
  | { type: 'code'; value: string }
  | { type: 'br' }
  | { type: 'strong-delim' }
  | { type: 'em-delim'; canOpen: boolean; canClose: boolean };

function tokenizeInlineRun(segments: Segment[]): InlineToken[] {
  const tokens: InlineToken[] = [];
  for (const seg of segments) {
    if (seg.type === 'inline') {
      tokens.push({ type: 'math', value: seg.value });
      continue;
    }
    if (seg.type !== 'text') continue;

    const s = seg.value;
    let i = 0;
    let buf = '';
    const flush = () => {
      if (buf.length > 0) {
        tokens.push({ type: 'text', value: buf });
        buf = '';
      }
    };

    while (i < s.length) {
      if (s[i] === '\n') {
        flush();
        tokens.push({ type: 'br' });
        i += 1;
        continue;
      }
      if (s[i] === '`') {
        const end = s.indexOf('`', i + 1);
        if (end !== -1 && end > i + 1) {
          flush();
          tokens.push({ type: 'code', value: s.slice(i + 1, end) });
          i = end + 1;
          continue;
        }
      }
      if (s[i] === '*' && s[i + 1] === '*') {
        flush();
        tokens.push({ type: 'strong-delim' });
        i += 2;
        continue;
      }
      if (s[i] === '*') {
        flush();
        const prev = i > 0 ? s[i - 1] : '';
        const next = i + 1 < s.length ? s[i + 1] : '';
        const canOpen = next === '' ? false : !/\s/.test(next);
        const canClose = prev === '' ? false : !/\s/.test(prev);
        tokens.push({ type: 'em-delim', canOpen, canClose });
        i += 1;
        continue;
      }
      buf += s[i];
      i += 1;
    }
    flush();
  }
  return tokens;
}

function renderInlineTokens(tokens: InlineToken[], keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  let i = 0;
  let k = 0;

  while (i < tokens.length) {
    const tok = tokens[i];
    if (tok.type === 'text') {
      out.push(<Fragment key={`${keyPrefix}-t-${k++}`}>{tok.value}</Fragment>);
      i += 1;
      continue;
    }
    if (tok.type === 'br') {
      out.push(<br key={`${keyPrefix}-br-${k++}`} />);
      i += 1;
      continue;
    }
    if (tok.type === 'code') {
      out.push(
        <code key={`${keyPrefix}-c-${k++}`} className="math-inline-code">
          {tok.value}
        </code>,
      );
      i += 1;
      continue;
    }
    if (tok.type === 'math') {
      out.push(
        <span
          key={`${keyPrefix}-m-${k++}`}
          dangerouslySetInnerHTML={{ __html: renderKatex(tok.value, false) }}
        />,
      );
      i += 1;
      continue;
    }
    if (tok.type === 'strong-delim') {
      let closeIdx = -1;
      for (let j = i + 1; j < tokens.length; j += 1) {
        if (tokens[j].type === 'strong-delim') {
          closeIdx = j;
          break;
        }
      }
      if (closeIdx !== -1 && closeIdx > i + 1) {
        out.push(
          <strong key={`${keyPrefix}-b-${k++}`}>
            {renderInlineTokens(tokens.slice(i + 1, closeIdx), `${keyPrefix}-bi-${k}`)}
          </strong>,
        );
        i = closeIdx + 1;
        continue;
      }
      out.push(<Fragment key={`${keyPrefix}-lit-${k++}`}>**</Fragment>);
      i += 1;
      continue;
    }
    if (tok.type === 'em-delim') {
      const nextTok = tokens[i + 1];
      const nextIsNonSpace =
        tok.canOpen || (nextTok !== undefined && nextTok.type === 'math');
      let closeIdx = -1;
      if (nextIsNonSpace) {
        for (let j = i + 1; j < tokens.length; j += 1) {
          const cand = tokens[j];
          const prevTok = tokens[j - 1];
          if (
            cand.type === 'em-delim' &&
            (cand.canClose || (prevTok !== undefined && prevTok.type === 'math'))
          ) {
            closeIdx = j;
            break;
          }
        }
      }
      if (closeIdx !== -1 && closeIdx > i + 1) {
        out.push(
          <em key={`${keyPrefix}-em-${k++}`}>
            {renderInlineTokens(tokens.slice(i + 1, closeIdx), `${keyPrefix}-ei-${k}`)}
          </em>,
        );
        i = closeIdx + 1;
        continue;
      }
      out.push(<Fragment key={`${keyPrefix}-lit-${k++}`}>*</Fragment>);
      i += 1;
    }
  }
  return out;
}

function renderInlineSegments(text: string, keyPrefix: string): ReactNode[] {
  const segments = tokenizeMath(text);
  const out: ReactNode[] = [];
  let run: Segment[] = [];
  let idx = 0;

  const flushRun = () => {
    if (run.length === 0) return;
    out.push(
      <Fragment key={`${keyPrefix}-r-${idx++}`}>
        {renderInlineTokens(tokenizeInlineRun(run), `${keyPrefix}-r-${idx}`)}
      </Fragment>,
    );
    run = [];
  };

  for (const seg of segments) {
    if (seg.type === 'display') {
      flushRun();
      out.push(
        <div
          key={`${keyPrefix}-d-${idx++}`}
          className="math-display-wrap"
          dangerouslySetInnerHTML={{ __html: renderKatex(seg.value, true) }}
        />,
      );
    } else {
      run.push(seg);
    }
  }
  flushRun();
  return out;
}

function renderBlockContent(text: string): ReactNode[] {
  // Split first by display math blocks so multiline $$...$$ stays intact across blank lines
  const segments = tokenizeMath(text);
  const nodes: ReactNode[] = [];
  let textRun = '';
  let blockKey = 0;

  const flushTextRun = () => {
    if (!textRun.trim()) {
      textRun = '';
      return;
    }
    const paragraphs = textRun.split(/\n{2,}/);
    for (const para of paragraphs) {
      const trimmed = para.trim();
      if (!trimmed) continue;

      const lines = trimmed.split('\n');
      const allBullets = lines.every((l) => /^\s*[-•*]\s+/.test(l));
      const allOrdered = lines.every((l) => /^\s*\d+[.)]\s+/.test(l));

      if (allBullets) {
        nodes.push(
          <ul key={`ul-${blockKey++}`}>
            {lines.map((line, li) => (
              <li key={li}>
                {renderInlineSegments(line.replace(/^\s*[-•*]\s+/, ''), `li-${blockKey}-${li}`)}
              </li>
            ))}
          </ul>,
        );
      } else if (allOrdered) {
        nodes.push(
          <ol key={`ol-${blockKey++}`}>
            {lines.map((line, li) => (
              <li key={li}>
                {renderInlineSegments(
                  line.replace(/^\s*\d+[.)]\s+/, ''),
                  `oli-${blockKey}-${li}`,
                )}
              </li>
            ))}
          </ol>,
        );
      } else {
        // Mixed paragraph + list items inside a single chunk
        const hasBulletLine = lines.some((l) => /^\s*[-•*]\s+/.test(l));
        if (hasBulletLine) {
          let pBuf: string[] = [];
          let lBuf: string[] = [];
          const flushP = () => {
            if (pBuf.length > 0) {
              nodes.push(
                <p key={`p-${blockKey++}`}>
                  {renderInlineSegments(pBuf.join('\n'), `p-${blockKey}`)}
                </p>,
              );
              pBuf = [];
            }
          };
          const flushL = () => {
            if (lBuf.length > 0) {
              nodes.push(
                <ul key={`ul-${blockKey++}`}>
                  {lBuf.map((item, li) => (
                    <li key={li}>{renderInlineSegments(item, `mli-${blockKey}-${li}`)}</li>
                  ))}
                </ul>,
              );
              lBuf = [];
            }
          };
          for (const line of lines) {
            if (/^\s*[-•*]\s+/.test(line)) {
              flushP();
              lBuf.push(line.replace(/^\s*[-•*]\s+/, ''));
            } else {
              flushL();
              pBuf.push(line);
            }
          }
          flushP();
          flushL();
        } else {
          nodes.push(
            <p key={`p-${blockKey++}`}>
              {renderInlineSegments(trimmed, `p-${blockKey}`)}
            </p>,
          );
        }
      }
    }
    textRun = '';
  };

  for (const seg of segments) {
    if (seg.type === 'display') {
      flushTextRun();
      nodes.push(
        <div
          key={`disp-${blockKey++}`}
          className="math-display-wrap"
          dangerouslySetInnerHTML={{ __html: renderKatex(seg.value, true) }}
        />,
      );
    } else if (seg.type === 'inline') {
      textRun += `$${seg.value}$`;
    } else {
      textRun += seg.value;
    }
  }
  flushTextRun();
  return nodes;
}

export function MathText({ text, className, inline = false }: MathTextProps) {
  const rendered = useMemo(() => {
    if (!text) return null;
    return inline ? renderInlineSegments(text, 'in') : renderBlockContent(text);
  }, [text, inline]);

  if (inline) {
    return <span className={className}>{rendered}</span>;
  }

  return <div className={className ? `math-text ${className}` : 'math-text'}>{rendered}</div>;
}

interface MathFormulaProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export function MathFormula({
  latex,
  displayMode = true,
  className,
}: MathFormulaProps) {
  const html = useMemo(() => renderKatex(latex, displayMode), [latex, displayMode]);
  if (displayMode) {
    return (
      <div
        className={className ? `math-display-wrap ${className}` : 'math-display-wrap'}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
