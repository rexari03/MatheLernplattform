export type SectionStatus = 'open' | 'in_progress' | 'mastered' | 'review';

export type ThemePreference = 'system' | 'light' | 'dark';

export interface SectionProgress {
  status: SectionStatus;
  confidence: number;
  checkedConcepts: string[];
  notes: string;
  lastStudiedAt?: string;
}

export interface FlashcardSRS {
  box: number;
  intervalDays: number;
  ease: number;
  reps: number;
  dueAt: string;
  lastReviewedAt?: string;
}

export interface QuizAttempt {
  questionId: string;
  selectedCorrect: boolean;
  attempts: number;
  wrongCount: number;
  lastAnsweredAt: string;
}

export interface ExamChapterScore {
  total: number;
  correct: number;
}

export interface ExamResult {
  id: string;
  date: string;
  durationSeconds: number;
  chapterIds: number[];
  totalQuestions: number;
  correctCount: number;
  byChapter: Record<number, ExamChapterScore>;
}

export interface StreakState {
  current: number;
  longest: number;
  lastDate?: string;
}

export interface LearningState {
  version: 1;
  examDate: string;
  dailyGoalMinutes: number;
  theme: ThemePreference;
  sections: Record<string, SectionProgress>;
  flashcards: Record<string, FlashcardSRS>;
  quizAttempts: Record<string, QuizAttempt>;
  examResults: ExamResult[];
  streak: StreakState;
  studyMinutesByDate: Record<string, number>;
}
