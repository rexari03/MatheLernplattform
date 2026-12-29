import type { LabId } from '../../types';

interface LabPreviewThumbProps {
  labId: LabId;
  large?: boolean;
}

export function LabPreviewThumb({ labId, large = false }: LabPreviewThumbProps) {
  const height = large ? 190 : 120;

  return (
    <div className={`lab-thumb${large ? ' lab-thumb-large' : ''}`} aria-hidden="true">
      <svg
        viewBox="0 0 280 120"
        width="100%"
        height={height}
        preserveAspectRatio="xMidYMid meet"
        className="lab-thumb-svg"
      >
        {labId === 'sequence-epsilon' && (
          <g>
            <rect x="18" y="42" width="244" height="32" fill="var(--success-soft)" />
            <line x1="18" y1="58" x2="262" y2="58" stroke="var(--success)" strokeWidth="1.6" strokeDasharray="5 4" />
            <line x1="128" y1="14" x2="128" y2="104" stroke="var(--def)" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="18" y1="104" x2="262" y2="104" stroke="var(--border-strong)" strokeWidth="1.2" />
            {[
              [30, 18, false],
              [48, 92, false],
              [66, 29, false],
              [84, 80, false],
              [102, 36, false],
              [120, 72, false],
              [138, 46, true],
              [156, 66, true],
              [174, 51, true],
              [192, 63, true],
              [210, 54, true],
              [228, 60, true],
              [246, 56, true],
            ].map(([x, y, ok], i) => (
              <circle
                key={i}
                cx={Number(x)}
                cy={Number(y)}
                r="4"
                fill={ok ? 'var(--success)' : 'var(--accent)'}
              />
            ))}
            <text x="134" y="23" fontSize="10" fontWeight="700" fill="var(--def)">n₀</text>
            <text x="22" y="54" fontSize="9" fill="var(--success)">a ± ε</text>
          </g>
        )}

        {labId === 'series-partial-sums' && (
          <g>
            <line x1="20" y1="26" x2="260" y2="26" stroke="var(--success)" strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1="20" y1="104" x2="260" y2="104" stroke="var(--border-strong)" strokeWidth="1.2" />
            {[46, 28, 17, 10, 6, 4, 2.5, 1.5].map((h, i) => (
              <rect
                key={i}
                x={28 + i * 28}
                y={104 - h}
                width="14"
                height={h}
                rx="2"
                fill="var(--def)"
                opacity={0.78}
              />
            ))}
            <polyline
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.4"
              strokeLinejoin="round"
              points="35,72 63,50 91,39 119,33 147,30 175,28 203,27 231,26.5"
            />
            {[
              [35, 72],
              [63, 50],
              [91, 39],
              [119, 33],
              [147, 30],
              [175, 28],
              [203, 27],
              [231, 26.5],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="3.4" fill="var(--accent)" />
            ))}
            <text x="24" y="21" fontSize="9" fontWeight="600" fill="var(--success)">s = 1/(1-q)</text>
          </g>
        )}

        {labId === 'continuity-epsilon-delta' && (
          <g>
            <rect x="20" y="40" width="240" height="40" fill="var(--success-soft)" />
            <rect x="108" y="14" width="64" height="92" fill="var(--def-soft)" opacity="0.7" />
            <rect x="108" y="40" width="64" height="40" fill="none" stroke="var(--def)" strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1="20" y1="60" x2="260" y2="60" stroke="var(--border-strong)" strokeWidth="1" />
            <line x1="140" y1="12" x2="140" y2="108" stroke="var(--border-strong)" strokeWidth="1" />
            <path
              d="M 24 98 C 78 92, 108 72, 140 60 C 172 48, 204 28, 256 20"
              fill="none"
              stroke="var(--text)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="140" cy="60" r="4.5" fill="var(--accent)" />
            <text x="24" y="36" fontSize="9" fill="var(--success)">f(x₀)+ε</text>
            <text x="148" y="101" fontSize="9" fill="var(--def)">x₀ ± δ</text>
          </g>
        )}

        {labId === 'derivative-curve' && (
          <g>
            <line x1="20" y1="66" x2="260" y2="66" stroke="var(--border-strong)" strokeWidth="1.1" />
            <path
              d="M 24 96 C 66 20, 106 16, 140 60 C 174 104, 214 96, 256 22"
              fill="none"
              stroke="var(--text)"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <line x1="58" y1="90" x2="206" y2="22" stroke="var(--def)" strokeWidth="1.6" strokeDasharray="5 4" />
            <line x1="72" y1="28" x2="176" y2="74" stroke="var(--accent)" strokeWidth="2.2" />
            <circle cx="88" cy="35" r="4" fill="var(--def)" />
            <circle cx="122" cy="50" r="4.5" fill="var(--accent)" />
            <circle cx="192" cy="86" r="3.8" fill="var(--success)" />
            <text x="180" y="101" fontSize="9" fill="var(--success)">Min</text>
            <text x="77" y="25" fontSize="9" fill="var(--def)">Max</text>
          </g>
        )}

        {labId === 'newton-taylor' && (
          <g>
            <line x1="18" y1="64" x2="262" y2="64" stroke="var(--border-strong)" strokeWidth="1.1" />
            <line x1="140" y1="12" x2="140" y2="108" stroke="var(--border-strong)" strokeWidth="1.1" />
            <path
              d="M 20 90 C 56 12, 96 12, 140 64 C 184 114, 224 110, 260 32"
              fill="none"
              stroke="var(--text)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M 54 18 C 86 24, 114 40, 140 64 C 166 88, 194 102, 226 106"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeDasharray="6 3"
            />
            <path
              d="M 76 16 L 204 110"
              fill="none"
              stroke="var(--def)"
              strokeWidth="1.4"
              opacity="0.7"
            />
            <circle cx="140" cy="64" r="4" fill="var(--success)" />
            <text x="148" y="57" fontSize="9" fill="var(--accent)">Tₙ(x)</text>
          </g>
        )}

        {labId === 'integral-step' && (
          <g>
            <line x1="18" y1="74" x2="262" y2="74" stroke="var(--border-strong)" strokeWidth="1.2" />
            {[
              [28, -32],
              [52, -46],
              [76, -50],
              [100, -34],
              [124, -12],
              [148, 16],
              [172, 26],
              [196, 22],
              [220, 10],
            ].map(([x, h], i) => {
              const pos = h < 0;
              return (
                <rect
                  key={i}
                  x={x}
                  y={pos ? 74 + h : 74}
                  width="22"
                  height={Math.abs(h)}
                  fill={pos ? 'var(--success-soft)' : 'var(--accent-soft)'}
                  stroke={pos ? 'var(--success)' : 'var(--accent)'}
                  strokeWidth="1.2"
                />
              );
            })}
            <path
              d="M 24 52 C 62 12, 104 14, 140 74 C 174 114, 214 106, 254 62"
              fill="none"
              stroke="var(--text)"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
          </g>
        )}

        {labId === 'multivar-gradient' && (
          <g>
            <ellipse cx="140" cy="60" rx="108" ry="46" fill="var(--accent-soft)" opacity="0.28" stroke="var(--border-strong)" strokeWidth="1" />
            <ellipse cx="140" cy="60" rx="80" ry="34" fill="var(--accent-soft)" opacity="0.35" stroke="var(--border-strong)" strokeWidth="1" />
            <ellipse cx="140" cy="60" rx="52" ry="22" fill="var(--success-soft)" opacity="0.45" stroke="var(--border-strong)" strokeWidth="1" />
            <ellipse cx="140" cy="60" rx="24" ry="11" fill="var(--success-soft)" opacity="0.7" stroke="var(--success)" strokeWidth="1.1" />
            <polyline
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.2"
              points="214,30 162,47 148,56 140,60"
            />
            <line x1="214" y1="30" x2="246" y2="18" stroke="var(--def)" strokeWidth="2.2" />
            <circle cx="214" cy="30" r="4.5" fill="var(--def)" />
            <circle cx="162" cy="47" r="3" fill="var(--accent)" />
            <circle cx="140" cy="60" r="3.8" fill="var(--success)" />
            <text x="220" y="42" fontSize="9" fontWeight="600" fill="var(--def)">∇f</text>
          </g>
        )}
      </svg>
    </div>
  );
}
