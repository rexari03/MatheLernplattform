import type { ComponentType } from 'react';
import type { LabId } from '../../types';
import { LabContainer } from './LabContainer';
import { SequenceEpsilonLab } from './SequenceEpsilonLab';
import { SeriesPartialSumsLab } from './SeriesPartialSumsLab';
import { ContinuityUniformLab } from './ContinuityUniformLab';
import { DerivativeCurveLab } from './DerivativeCurveLab';
import { NewtonTaylorLab } from './NewtonTaylorLab';
import { IntegralStepLab } from './IntegralStepLab';
import { MultivarGradientLab } from './MultivarGradientLab';

export interface LabMeta {
  id: LabId;
  title: string;
  subtitle: string;
  description: string;
  chapterIds: number[];
  component: ComponentType | null;
}

export const labRegistry: Record<LabId, LabMeta> = {
  'sequence-epsilon': {
    id: 'sequence-epsilon',
    title: 'ε-N-Folgenlabor',
    subtitle: 'Konvergenz von Zahlenfolgen',
    description: 'Erkunde ε-Schläuche und Schwellenwerte n₀(ε) für konvergente und divergente Folgen inklusive Heron-Verfahren.',
    chapterIds: [2, 3],
    component: SequenceEpsilonLab,
  },
  'series-partial-sums': {
    id: 'series-partial-sums',
    title: 'Partialsummen & Reihen',
    subtitle: 'Konvergenzverhalten von Reihen',
    description: 'Visualisiere Partialsummen sₙ und Einzelglieder aₖ für geometrische, harmonische, alternierende und Teleskopreihen.',
    chapterIds: [3, 4],
    component: SeriesPartialSumsLab,
  },
  'continuity-epsilon-delta': {
    id: 'continuity-epsilon-delta',
    title: 'ε-δ-Stetigkeitslabor',
    subtitle: 'Stetigkeit & gleichmäßige Konvergenz',
    description: 'Untersuche interaktiv die ε-δ-Definition an stetigen und unstetigen Stellen sowie punktweise vs. gleichmäßige Konvergenz.',
    chapterIds: [4, 5],
    component: ContinuityUniformLab,
  },
  'derivative-curve': {
    id: 'derivative-curve',
    title: 'Ableitung & Kurvendiskussion',
    subtitle: 'Sekante, Tangente und Ableitungsfunktionen',
    description: 'Vergleiche Sekantensteigung, Tangente, f′, f″ sowie Extrem-, Sattel- und Wendepunkte einer Funktion.',
    chapterIds: [7, 8],
    component: DerivativeCurveLab,
  },
  'newton-taylor': {
    id: 'newton-taylor',
    title: 'Newton-Verfahren & Taylor-Polynome',
    subtitle: 'Lokale Approximation und Nullstellen',
    description: 'Beobachte Taylor-Approximationen höherer Ordnung und die quadratische Konvergenz des Newton-Verfahrens.',
    chapterIds: [7, 8],
    component: NewtonTaylorLab,
  },
  'integral-step': {
    id: 'integral-step',
    title: 'Riemann- & Treppensummen',
    subtitle: 'Ober-, Unter- und Riemann-Summen',
    description: 'Verfeinere Zerlegungen, vergleiche orientiertes Integral mit Betragsfläche und zeige die Stammfunktion F(x).',
    chapterIds: [10, 11],
    component: IntegralStepLab,
  },
  'multivar-gradient': {
    id: 'multivar-gradient',
    title: 'Gradient & Höhenlinien',
    subtitle: 'Mehrdimensionale Analysis',
    description: 'Erkunde Niveaulinien, Tangenten, Gradientenvektoren und Gradientenabstieg/-aufstieg interaktiv auf der Höhenkarte.',
    chapterIds: [12],
    component: MultivarGradientLab,
  },
};

export const labList: LabMeta[] = Object.values(labRegistry);

export { LabContainer };
