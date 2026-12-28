import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  Chapter,
  ExamResult,
  Flashcard,
  FlashcardSRS,
  LearningState,
  QuizAttempt,
  Section,
  SectionProgress,
  SectionStatus,
  ThemePreference,
} from '../types';

export const STORAGE_KEY = 'mathe3_progress_v1';
const COLOR_SCHEME_KEY = 'color-scheme';
const LEITNER_INTERVALS_DAYS = [0, 1, 3, 7, 16];

export type FlashcardRating = 1 | 2 | 3 | 4;

export function toDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultState(): LearningState {
  return {
    version: 1,
    examDate: '2027-02-15',
    dailyGoalMinutes: 60,
    theme: 'system',
    sections: {},
    flashcards: {},
    quizAttempts: {},
    examResults: [],
    streak: { current: 0, longest: 0 },
    studyMinutesByDate: {},
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeState(raw: unknown): LearningState | null {
  if (!isRecord(raw) || raw.version !== 1) return null;
  const fallback = createDefaultState();

  const examDate =
    typeof raw.examDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.examDate)
      ? raw.examDate
      : fallback.examDate;

  const dailyGoalMinutes =
    typeof raw.dailyGoalMinutes === 'number' &&
    Number.isFinite(raw.dailyGoalMinutes) &&
    raw.dailyGoalMinutes >= 15 &&
    raw.dailyGoalMinutes <= 480
      ? Math.round(raw.dailyGoalMinutes)
      : fallback.dailyGoalMinutes;

  const theme: ThemePreference =
    raw.theme === 'light' || raw.theme === 'dark' || raw.theme === 'system'
      ? raw.theme
      : fallback.theme;

  const sections: Record<string, SectionProgress> = {};
  if (isRecord(raw.sections)) {
    for (const [id, entry] of Object.entries(raw.sections)) {
      if (!isRecord(entry)) continue;
      const status: SectionStatus =
        entry.status === 'open' ||
        entry.status === 'in_progress' ||
        entry.status === 'mastered' ||
        entry.status === 'review'
          ? entry.status
          : 'open';
      sections[id] = {
        status,
        confidence:
          typeof entry.confidence === 'number'
            ? Math.max(0, Math.min(5, Math.round(entry.confidence)))
            : 0,
        checkedConcepts: Array.isArray(entry.checkedConcepts)
          ? entry.checkedConcepts.filter((c): c is string => typeof c === 'string')
          : [],
        notes: typeof entry.notes === 'string' ? entry.notes : '',
        lastStudiedAt:
          typeof entry.lastStudiedAt === 'string' ? entry.lastStudiedAt : undefined,
      };
    }
  }

  const flashcards: Record<string, FlashcardSRS> = {};
  if (isRecord(raw.flashcards)) {
    for (const [id, entry] of Object.entries(raw.flashcards)) {
      if (!isRecord(entry)) continue;
      flashcards[id] = {
        box:
          typeof entry.box === 'number'
            ? Math.max(1, Math.min(5, Math.round(entry.box)))
            : 1,
        intervalDays:
          typeof entry.intervalDays === 'number' && entry.intervalDays >= 0
            ? entry.intervalDays
            : 0,
        ease:
          typeof entry.ease === 'number' && entry.ease >= 1.3 ? entry.ease : 2.5,
        reps: typeof entry.reps === 'number' && entry.reps >= 0 ? entry.reps : 0,
        dueAt: typeof entry.dueAt === 'string' ? entry.dueAt : new Date().toISOString(),
        lastReviewedAt:
          typeof entry.lastReviewedAt === 'string' ? entry.lastReviewedAt : undefined,
      };
    }
  }

  const quizAttempts: Record<string, QuizAttempt> = {};
  if (isRecord(raw.quizAttempts)) {
    for (const [id, entry] of Object.entries(raw.quizAttempts)) {
      if (!isRecord(entry)) continue;
      quizAttempts[id] = {
        questionId: typeof entry.questionId === 'string' ? entry.questionId : id,
        selectedCorrect: Boolean(entry.selectedCorrect),
        attempts: typeof entry.attempts === 'number' ? Math.max(0, entry.attempts) : 0,
        wrongCount:
          typeof entry.wrongCount === 'number' ? Math.max(0, entry.wrongCount) : 0,
        lastAnsweredAt:
          typeof entry.lastAnsweredAt === 'string'
            ? entry.lastAnsweredAt
            : new Date().toISOString(),
      };
    }
  }

  const examResults: ExamResult[] = Array.isArray(raw.examResults)
    ? raw.examResults
        .filter(isRecord)
        .filter(
          (e) =>
            typeof e.id === 'string' &&
            typeof e.date === 'string' &&
            typeof e.totalQuestions === 'number' &&
            typeof e.correctCount === 'number',
        )
        .map((e) => ({
          id: e.id as string,
          date: e.date as string,
          durationSeconds:
            typeof e.durationSeconds === 'number' ? e.durationSeconds : 0,
          chapterIds: Array.isArray(e.chapterIds)
            ? e.chapterIds.filter((n): n is number => typeof n === 'number')
            : [],
          totalQuestions: e.totalQuestions as number,
          correctCount: e.correctCount as number,
          byChapter: isRecord(e.byChapter)
            ? Object.fromEntries(
                Object.entries(e.byChapter)
                  .filter(([, v]) => isRecord(v))
                  .map(([k, v]) => {
                    const score = v as Record<string, unknown>;
                    return [
                      Number(k),
                      {
                        total: typeof score.total === 'number' ? score.total : 0,
                        correct: typeof score.correct === 'number' ? score.correct : 0,
                      },
                    ];
                  }),
              )
            : {},
        }))
    : [];

  const streakRaw = isRecord(raw.streak) ? raw.streak : {};
  const streak = {
    current: typeof streakRaw.current === 'number' ? Math.max(0, streakRaw.current) : 0,
    longest: typeof streakRaw.longest === 'number' ? Math.max(0, streakRaw.longest) : 0,
    lastDate: typeof streakRaw.lastDate === 'string' ? streakRaw.lastDate : undefined,
  };

  const studyMinutesByDate: Record<string, number> = {};
  if (isRecord(raw.studyMinutesByDate)) {
    for (const [dateKey, mins] of Object.entries(raw.studyMinutesByDate)) {
      if (typeof mins === 'number' && Number.isFinite(mins) && mins >= 0) {
        studyMinutesByDate[dateKey] = Math.round(mins);
      }
    }
  }

  return {
    version: 1,
    examDate,
    dailyGoalMinutes,
    theme,
    sections,
    flashcards,
    quizAttempts,
    examResults,
    streak,
    studyMinutesByDate,
  };
}

function loadInitialState(): LearningState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed: unknown = JSON.parse(raw);
    return sanitizeState(parsed) ?? createDefaultState();
  } catch {
    return createDefaultState();
  }
}

function applyThemeToDocument(theme: ThemePreference) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = theme === 'system' ? 'light dark' : theme;
  }
  document.documentElement.dataset.theme = theme;
  try {
    if (theme === 'system') {
      window.localStorage.removeItem(COLOR_SCHEME_KEY);
    } else {
      window.localStorage.setItem(COLOR_SCHEME_KEY, theme);
    }
  } catch {
    // Storage may be blocked in strict privacy contexts
  }
}

function bumpStreak(streak: LearningState['streak'], today: string): LearningState['streak'] {
  if (streak.lastDate === today) return streak;

  const yesterdayDate = new Date(`${today}T12:00:00`);
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = toDateKey(yesterdayDate);

  const nextCurrent = streak.lastDate === yesterday ? streak.current + 1 : 1;
  return {
    current: nextCurrent,
    longest: Math.max(streak.longest, nextCurrent),
    lastDate: today,
  };
}

function emptySectionProgress(): SectionProgress {
  return {
    status: 'open',
    confidence: 0,
    checkedConcepts: [],
    notes: '',
  };
}

export function isFlashcardDue(cardState: FlashcardSRS | undefined, now = Date.now()): boolean {
  if (!cardState) return true;
  return new Date(cardState.dueAt).getTime() <= now;
}

export function computeNextFlashcardSRS(
  prev: FlashcardSRS | undefined,
  rating: FlashcardRating,
): FlashcardSRS {
  const now = new Date();
  const prevBox = prev?.box ?? 1;
  const prevEase = prev?.ease ?? 2.5;
  const prevReps = prev?.reps ?? 0;

  let nextBox = prevBox;
  let nextEase = prevEase;
  let intervalDays = LEITNER_INTERVALS_DAYS[0];

  if (rating === 1) {
    // Nochmal
    nextBox = 1;
    intervalDays = 0;
    nextEase = Math.max(1.3, prevEase - 0.2);
  } else if (rating === 2) {
    // Schwer
    nextBox = Math.max(1, prevBox);
    intervalDays = nextBox === 1 ? 1 : Math.max(1, Math.round(LEITNER_INTERVALS_DAYS[nextBox - 1] * 0.8));
    nextEase = Math.max(1.3, prevEase - 0.12);
  } else if (rating === 3) {
    // Gut
    nextBox = Math.min(5, prev ? prevBox + 1 : 2);
    intervalDays = LEITNER_INTERVALS_DAYS[nextBox - 1];
    nextEase = prevEase;
  } else {
    // Einfach
    nextBox = Math.min(5, prev ? prevBox + 2 : 3);
    intervalDays = Math.round(LEITNER_INTERVALS_DAYS[nextBox - 1] * 1.25);
    nextEase = Math.min(3.2, prevEase + 0.12);
  }

  const dueDate = new Date(now.getTime());
  if (intervalDays === 0) {
    dueDate.setMinutes(dueDate.getMinutes() + 10);
  } else {
    dueDate.setDate(dueDate.getDate() + intervalDays);
    dueDate.setHours(4, 0, 0, 0);
  }

  return {
    box: nextBox,
    intervalDays,
    ease: Number(nextEase.toFixed(2)),
    reps: prevReps + 1,
    dueAt: dueDate.toISOString(),
    lastReviewedAt: now.toISOString(),
  };
}

export function getDaysUntilExam(examDate: string): number {
  const now = new Date();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const target = new Date(`${examDate}T00:00:00`).getTime();
  if (Number.isNaN(target)) return 0;
  return Math.ceil((target - todayMid) / 86_400_000);
}

export function useLearningStore(chapters: Chapter[], allFlashcards: Flashcard[]) {
  const [state, setState] = useState<LearningState>(() => loadInitialState());

  // Persist to localStorage whenever state changes
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota / privacy mode failures
    }
  }, [state]);

  // Keep <meta name="color-scheme"> and data-theme synced
  useEffect(() => {
    applyThemeToDocument(state.theme);
  }, [state.theme]);

  // Sync changes across browser tabs (including color-scheme)
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && event.newValue) {
        try {
          const parsed = sanitizeState(JSON.parse(event.newValue));
          if (parsed) setState(parsed);
        } catch {
          // ignore invalid cross-tab data
        }
      } else if (event.key === COLOR_SCHEME_KEY) {
        const nextTheme: ThemePreference =
          event.newValue === 'light' || event.newValue === 'dark'
            ? event.newValue
            : 'system';
        setState((prev) => (prev.theme === nextTheme ? prev : { ...prev, theme: nextTheme }));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setExamDate = useCallback((examDate: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(examDate)) return;
    setState((prev) => ({ ...prev, examDate }));
  }, []);

  const setDailyGoalMinutes = useCallback((minutes: number) => {
    const clamped = Math.max(15, Math.min(480, Math.round(minutes)));
    setState((prev) => ({ ...prev, dailyGoalMinutes: clamped }));
  }, []);

  const setTheme = useCallback((theme: ThemePreference) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const setSectionStatus = useCallback((sectionId: string, status: SectionStatus) => {
    const today = toDateKey();
    const nowIso = new Date().toISOString();
    setState((prev) => {
      const existing = prev.sections[sectionId] ?? emptySectionProgress();
      return {
        ...prev,
        streak: status === 'open' ? prev.streak : bumpStreak(prev.streak, today),
        sections: {
          ...prev.sections,
          [sectionId]: {
            ...existing,
            status,
            lastStudiedAt: nowIso,
          },
        },
      };
    });
  }, []);

  const setSectionConfidence = useCallback((sectionId: string, confidence: number) => {
    const clamped = Math.max(0, Math.min(5, Math.round(confidence)));
    const nowIso = new Date().toISOString();
    setState((prev) => {
      const existing = prev.sections[sectionId] ?? emptySectionProgress();
      return {
        ...prev,
        sections: {
          ...prev.sections,
          [sectionId]: {
            ...existing,
            confidence: clamped,
            lastStudiedAt: nowIso,
          },
        },
      };
    });
  }, []);

  const toggleConcept = useCallback((sectionId: string, conceptId: string) => {
    const today = toDateKey();
    const nowIso = new Date().toISOString();
    setState((prev) => {
      const existing = prev.sections[sectionId] ?? emptySectionProgress();
      const has = existing.checkedConcepts.includes(conceptId);
      const checkedConcepts = has
        ? existing.checkedConcepts.filter((id) => id !== conceptId)
        : [...existing.checkedConcepts, conceptId];
      return {
        ...prev,
        streak: bumpStreak(prev.streak, today),
        sections: {
          ...prev.sections,
          [sectionId]: {
            ...existing,
            checkedConcepts,
            status:
              existing.status === 'open' && !has ? 'in_progress' : existing.status,
            lastStudiedAt: nowIso,
          },
        },
      };
    });
  }, []);

  const setSectionNotes = useCallback((sectionId: string, notes: string) => {
    const nowIso = new Date().toISOString();
    setState((prev) => {
      const existing = prev.sections[sectionId] ?? emptySectionProgress();
      return {
        ...prev,
        sections: {
          ...prev.sections,
          [sectionId]: {
            ...existing,
            notes,
            lastStudiedAt: nowIso,
          },
        },
      };
    });
  }, []);

  const recordQuizAttempt = useCallback((questionId: string, isCorrect: boolean) => {
    const today = toDateKey();
    const nowIso = new Date().toISOString();
    setState((prev) => {
      const existing = prev.quizAttempts[questionId];
      return {
        ...prev,
        streak: bumpStreak(prev.streak, today),
        studyMinutesByDate: {
          ...prev.studyMinutesByDate,
          [today]: (prev.studyMinutesByDate[today] ?? 0) + 2,
        },
        quizAttempts: {
          ...prev.quizAttempts,
          [questionId]: {
            questionId,
            selectedCorrect: isCorrect,
            attempts: (existing?.attempts ?? 0) + 1,
            wrongCount: (existing?.wrongCount ?? 0) + (isCorrect ? 0 : 1),
            lastAnsweredAt: nowIso,
          },
        },
      };
    });
  }, []);

  const reviewFlashcard = useCallback((cardId: string, rating: FlashcardRating) => {
    const today = toDateKey();
    setState((prev) => {
      const next = computeNextFlashcardSRS(prev.flashcards[cardId], rating);
      return {
        ...prev,
        streak: bumpStreak(prev.streak, today),
        studyMinutesByDate: {
          ...prev.studyMinutesByDate,
          [today]: (prev.studyMinutesByDate[today] ?? 0) + 1,
        },
        flashcards: {
          ...prev.flashcards,
          [cardId]: next,
        },
      };
    });
  }, []);

  const recordExamResult = useCallback((result: ExamResult) => {
    const today = toDateKey();
    const mins = Math.max(1, Math.round(result.durationSeconds / 60));
    setState((prev) => ({
      ...prev,
      streak: bumpStreak(prev.streak, today),
      studyMinutesByDate: {
        ...prev.studyMinutesByDate,
        [today]: (prev.studyMinutesByDate[today] ?? 0) + mins,
      },
      examResults: [result, ...prev.examResults].slice(0, 30),
    }));
  }, []);

  const logStudyMinutes = useCallback((minutes: number) => {
    if (minutes <= 0) return;
    const today = toDateKey();
    setState((prev) => ({
      ...prev,
      streak: bumpStreak(prev.streak, today),
      studyMinutesByDate: {
        ...prev.studyMinutesByDate,
        [today]: (prev.studyMinutesByDate[today] ?? 0) + Math.round(minutes),
      },
    }));
  }, []);

  const exportStateJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importStateJson = useCallback(
    (jsonText: string): { ok: true } | { ok: false; error: string } => {
      try {
        const parsed: unknown = JSON.parse(jsonText);
        const sanitized = sanitizeState(parsed);
        if (!sanitized) {
          return {
            ok: false,
            error: 'Ungültiges Backup-Format (erwartet version: 1).',
          };
        }
        setState(sanitized);
        return { ok: true };
      } catch {
        return {
          ok: false,
          error: 'Die Datei enthält kein gültiges JSON.',
        };
      }
    },
    [],
  );

  const resetAllProgress = useCallback(() => {
    setState(createDefaultState());
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const allSections = useMemo(
    () => chapters.flatMap((chapter) => chapter.sections),
    [chapters],
  );

  const getSectionProgress = useCallback(
    (sectionId: string): SectionProgress =>
      state.sections[sectionId] ?? emptySectionProgress(),
    [state.sections],
  );

  const getChapterStats = useCallback(
    (chapterId: number) => {
      const chapter = chapters.find((c) => c.id === chapterId);
      const sections = chapter?.sections ?? [];
      let mastered = 0;
      let inProgress = 0;
      let review = 0;
      let open = 0;
      for (const sec of sections) {
        const status = state.sections[sec.id]?.status ?? 'open';
        if (status === 'mastered') mastered += 1;
        else if (status === 'in_progress') inProgress += 1;
        else if (status === 'review') review += 1;
        else open += 1;
      }
      const total = sections.length;
      const completionPct = total === 0 ? 0 : Math.round((mastered / total) * 100);
      return { total, mastered, inProgress, review, open, completionPct };
    },
    [chapters, state.sections],
  );

  const overallStats = useMemo(() => {
    const totalSections = allSections.length;
    let mastered = 0;
    let inProgress = 0;
    let review = 0;
    let remainingMinutes = 0;

    for (const sec of allSections) {
      const status = state.sections[sec.id]?.status ?? 'open';
      if (status === 'mastered') {
        mastered += 1;
      } else {
        remainingMinutes += sec.estimatedMinutes;
        if (status === 'in_progress') inProgress += 1;
        else if (status === 'review') review += 1;
      }
    }

    const completionPct =
      totalSections === 0 ? 0 : Math.round((mastered / totalSections) * 100);

    const quizList = Object.values(state.quizAttempts);
    const quizAnswered = quizList.length;
    const quizCorrectLatest = quizList.filter((q) => q.selectedCorrect).length;
    const quizAccuracyPct =
      quizAnswered === 0 ? null : Math.round((quizCorrectLatest / quizAnswered) * 100);

    const now = Date.now();
    const dueFlashcardsCount = allFlashcards.filter((card) =>
      isFlashcardDue(state.flashcards[card.id], now),
    ).length;

    const todayMinutes = state.studyMinutesByDate[toDateKey()] ?? 0;

    return {
      totalSections,
      mastered,
      inProgress,
      review,
      open: Math.max(0, totalSections - mastered - inProgress - review),
      completionPct,
      remainingMinutes,
      quizAnswered,
      quizCorrectLatest,
      quizAccuracyPct,
      dueFlashcardsCount,
      todayMinutes,
    };
  }, [allSections, allFlashcards, state.sections, state.quizAttempts, state.flashcards, state.studyMinutesByDate]);

  const recommendedNextSection = useMemo((): Section | undefined => {
    const reviewSec = allSections.find(
      (s) => (state.sections[s.id]?.status ?? 'open') === 'review',
    );
    if (reviewSec) return reviewSec;
    const inProgSec = allSections.find(
      (s) => (state.sections[s.id]?.status ?? 'open') === 'in_progress',
    );
    if (inProgSec) return inProgSec;
    return allSections.find((s) => (state.sections[s.id]?.status ?? 'open') === 'open');
  }, [allSections, state.sections]);

  return {
    state,
    actions: {
      setExamDate,
      setDailyGoalMinutes,
      setTheme,
      setSectionStatus,
      setSectionConfidence,
      toggleConcept,
      setSectionNotes,
      recordQuizAttempt,
      reviewFlashcard,
      recordExamResult,
      logStudyMinutes,
      exportStateJson,
      importStateJson,
      resetAllProgress,
    },
    helpers: {
      getSectionProgress,
      getChapterStats,
      overallStats,
      recommendedNextSection,
      daysUntilExam: getDaysUntilExam(state.examDate),
    },
  };
}

export type LearningStore = ReturnType<typeof useLearningStore>;
