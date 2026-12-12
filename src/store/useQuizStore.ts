import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import rawQuestions from '../data/questions.json';
import { getSectionTitle } from '../data/units';
import { buildSectionQuestions, computeQuizResults } from '../engine/quizEngine';
import type {
  ActiveQuizSession,
  Question,
  SectionKey,
  ThemeMode,
} from '../types';

export const QUESTION_BANK = rawQuestions as Question[];

interface BestRecord {
  bestPercentage: number;
  attempts: number;
  lastScore: number;
  totalQuestions: number;
}

interface QuizStoreState {
  theme: ThemeMode;
  activeSession: ActiveQuizSession | null;
  bestScores: Partial<Record<SectionKey, BestRecord>>;

  toggleTheme: () => void;
  startSession: (section: SectionKey) => void;
  selectAndLockOption: (questionId: string, optionId: string) => void;
  toggleMarkForReview: (questionId: string) => void;
  goToQuestion: (index: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  submitQuiz: () => void;
  exitSession: () => void;
  clearProgress: () => void;
}

export const useQuizStore = create<QuizStoreState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      activeSession: null,
      bestScores: {},

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'light' ? 'dark' : 'light',
        })),

      startSession: (section) => {
        const questions = buildSectionQuestions(QUESTION_BANK, section, false);
        const session: ActiveQuizSession = {
          id: `${section}-${Date.now()}`,
          section,
          sectionTitle: getSectionTitle(section),
          questions,
          currentIndex: 0,
          answers: {},
          markedForReview: {},
          submitted: false,
          results: null,
        };

        set({ activeSession: session });
      },

      selectAndLockOption: (questionId, optionId) => {
        const session = get().activeSession;
        if (!session || session.submitted) return;
        // Lock after first selection: prevent changing an already answered question
        if (session.answers[questionId] !== undefined) return;

        set({
          activeSession: {
            ...session,
            answers: {
              ...session.answers,
              [questionId]: optionId,
            },
          },
        });
      },

      toggleMarkForReview: (questionId) => {
        const session = get().activeSession;
        if (!session || session.submitted) return;

        const current = !!session.markedForReview[questionId];
        set({
          activeSession: {
            ...session,
            markedForReview: {
              ...session.markedForReview,
              [questionId]: !current,
            },
          },
        });
      },

      goToQuestion: (index) => {
        const session = get().activeSession;
        if (!session) return;
        const clamped = Math.max(0, Math.min(index, session.questions.length - 1));
        set({
          activeSession: {
            ...session,
            currentIndex: clamped,
          },
        });
      },

      nextQuestion: () => {
        const session = get().activeSession;
        if (!session) return;
        if (session.currentIndex < session.questions.length - 1) {
          set({
            activeSession: {
              ...session,
              currentIndex: session.currentIndex + 1,
            },
          });
        }
      },

      prevQuestion: () => {
        const session = get().activeSession;
        if (!session) return;
        if (session.currentIndex > 0) {
          set({
            activeSession: {
              ...session,
              currentIndex: session.currentIndex - 1,
            },
          });
        }
      },

      submitQuiz: () => {
        const session = get().activeSession;
        if (!session || session.submitted) return;

        const results = computeQuizResults(session.questions, session.answers);
        const prevBest = get().bestScores[session.section];
        const nextBest: BestRecord = {
          bestPercentage: Math.max(prevBest?.bestPercentage ?? 0, results.percentage),
          attempts: (prevBest?.attempts ?? 0) + 1,
          lastScore: results.score,
          totalQuestions: results.totalQuestions,
        };

        set((state) => ({
          activeSession: {
            ...session,
            submitted: true,
            results,
          },
          bestScores: {
            ...state.bestScores,
            [session.section]: nextBest,
          },
        }));
      },

      exitSession: () => set({ activeSession: null }),

      clearProgress: () =>
        set({
          activeSession: null,
          bestScores: {},
        }),
    }),
    {
      name: 'ds-cse201-practice-v1',
      partialize: (state) => ({
        theme: state.theme,
        activeSession: state.activeSession,
        bestScores: state.bestScores,
      }),
    }
  )
);
