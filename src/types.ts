export type UnitId = 1 | 2 | 3 | 4 | 5;

export type SectionKey = 'unit-1' | 'unit-2' | 'unit-3' | 'unit-4' | 'unit-5' | 'mixed';

export type ThemeMode = 'light' | 'dark';

export interface Question {
  id: string;
  unit: UnitId;
  unitTitle: string;
  number: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  uncertain: boolean;
  uncertainReason?: string;
}

export interface SessionOption {
  id: string;
  text: string;
}

export interface SessionQuestion {
  id: string;
  unit: UnitId;
  unitTitle: string;
  number: number;
  question: string;
  options: [SessionOption, SessionOption, SessionOption, SessionOption];
  correctOptionId: string;
  explanation: string;
  uncertain: boolean;
  uncertainReason?: string;
}

export interface UnitMeta {
  id: UnitId;
  sectionKey: SectionKey;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  topics: string[];
  questionCount: number;
}

export interface UnitPerformance {
  unit: UnitId;
  unitTitle: string;
  total: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  accuracy: number;
}

export interface QuizResults {
  totalQuestions: number;
  attemptedCount: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  score: number;
  percentage: number;
  accuracy: number;
  unitBreakdown: UnitPerformance[];
}

export interface ActiveQuizSession {
  id: string;
  section: SectionKey;
  sectionTitle: string;
  questions: SessionQuestion[];
  currentIndex: number;
  /** Selected stable option ID per question ID; once selected, the question is locked */
  answers: Record<string, string>;
  /** Flagged for review */
  markedForReview: Record<string, boolean>;
  /** Whether the session has been submitted */
  submitted: boolean;
  /** Final computed results once submitted */
  results: QuizResults | null;
}
