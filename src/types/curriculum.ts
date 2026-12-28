export type LabId =
  | 'sequence-epsilon'
  | 'series-partial-sums'
  | 'continuity-epsilon-delta'
  | 'derivative-curve'
  | 'newton-taylor'
  | 'integral-step'
  | 'multivar-gradient';

export type ScriptBlockType =
  | 'definition'
  | 'theorem'
  | 'proposition'
  | 'lemma'
  | 'corollary'
  | 'example'
  | 'remark'
  | 'pitfall'
  | 'notation';

export interface ScriptBlock {
  id: string;
  type: ScriptBlockType;
  number?: string;
  title: string;
  content: string;
  proof?: string;
  scriptPage: string;
  labId?: LabId;
  tags?: string[];
}

export interface KeyConcept {
  id: string;
  label: string;
}

export interface Section {
  id: string;
  chapterId: number;
  title: string;
  pageRange: string;
  summary: string;
  learningGoals: string[];
  keyConcepts: KeyConcept[];
  blocks: ScriptBlock[];
  labId?: LabId;
  estimatedMinutes: number;
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  pageRange: string;
  guidingIdeas: string[];
  sections: Section[];
}

export type QuizQuestionType = 'mcq' | 'true-false' | 'numeric';

export interface QuizQuestion {
  id: string;
  chapterId: number;
  sectionId?: string;
  type: QuizQuestionType;
  difficulty: 1 | 2 | 3;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  correctBool?: boolean;
  correctNumber?: number;
  tolerance?: number;
  explanation: string;
  hint?: string;
  scriptRef?: string;
}

export type FlashcardCategory =
  | 'definition'
  | 'theorem'
  | 'formula'
  | 'example'
  | 'pitfall'
  | 'proof-idea';

export interface Flashcard {
  id: string;
  chapterId: number;
  sectionId?: string;
  category: FlashcardCategory;
  front: string;
  back: string;
  scriptRef?: string;
}

export interface FormulaEntry {
  id: string;
  chapterId: number;
  sectionId?: string;
  title: string;
  latex: string;
  description?: string;
  conditions?: string;
  tags?: string[];
}
