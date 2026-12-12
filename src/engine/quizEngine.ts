import type {
  Question,
  QuizResults,
  SectionKey,
  SessionOption,
  SessionQuestion,
  UnitId,
  UnitPerformance,
} from '../types';

/**
 * Fisher-Yates unbiased shuffle returning a new array.
 */
export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Converts a Question into a SessionQuestion with stable option IDs
 * and independently shuffled option order.
 */
export function toSessionQuestion(
  question: Question,
  shuffleOptions = true,
  rng: () => number = Math.random
): SessionQuestion {
  const baseOptions: SessionOption[] = question.options.map((text, idx) => ({
    id: `${question.id}-opt-${idx}`,
    text,
  }));
  const correctOptionId = baseOptions[question.correctIndex].id;
  const ordered = shuffleOptions ? shuffleArray(baseOptions, rng) : baseOptions;

  return {
    id: question.id,
    unit: question.unit,
    unitTitle: question.unitTitle,
    number: question.number,
    question: question.question,
    options: [ordered[0], ordered[1], ordered[2], ordered[3]],
    correctOptionId,
    explanation: question.explanation,
    uncertain: question.uncertain,
    uncertainReason: question.uncertainReason,
  };
}

/**
 * Returns all 30 questions belonging strictly to the requested unit.
 */
export function getUnitQuestions(
  allQuestions: readonly Question[],
  unit: UnitId,
  shuffleOrder = false,
  rng: () => number = Math.random
): Question[] {
  const unitQuestions = allQuestions
    .filter((q) => q.unit === unit)
    .sort((a, b) => a.number - b.number);
  return shuffleOrder ? shuffleArray(unitQuestions, rng) : unitQuestions;
}

/**
 * Builds a 20-question Mixed Practice set:
 * - Exactly 4 randomly selected questions from each of Units 1..5
 * - No duplicates within the test
 * - Final 20-question order is shuffled
 */
export function generateMixedPractice(
  allQuestions: readonly Question[],
  rng: () => number = Math.random
): Question[] {
  const units: UnitId[] = [1, 2, 3, 4, 5];
  const selected: Question[] = [];
  const seenIds = new Set<string>();

  for (const unit of units) {
    const pool = allQuestions.filter((q) => q.unit === unit);
    if (pool.length < 4) {
      throw new Error(`Unit ${unit} has fewer than 4 questions (${pool.length}).`);
    }
    const picked = shuffleArray(pool, rng).slice(0, 4);
    for (const q of picked) {
      if (seenIds.has(q.id)) {
        throw new Error(`Duplicate question detected: ${q.id}`);
      }
      seenIds.add(q.id);
      selected.push(q);
    }
  }

  return shuffleArray(selected, rng);
}

/**
 * Builds the SessionQuestion list for any dashboard section,
 * assigning stable option IDs and shuffling options independently.
 */
export function buildSectionQuestions(
  allQuestions: readonly Question[],
  section: SectionKey,
  shuffleUnitOrder = false,
  rng: () => number = Math.random,
  shuffleOptions = true
): SessionQuestion[] {
  const rawList =
    section === 'mixed'
      ? generateMixedPractice(allQuestions, rng)
      : getUnitQuestions(
          allQuestions,
          Number(section.replace('unit-', '')) as UnitId,
          shuffleUnitOrder,
          rng
        );

  return rawList.map((q) => toSessionQuestion(q, shuffleOptions, rng));
}

/**
 * Computes full quiz results and unit-wise breakdown using stable option IDs.
 */
export function computeQuizResults(
  questions: readonly SessionQuestion[],
  answers: Record<string, string>
): QuizResults {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let incorrectCount = 0;
  let unattemptedCount = 0;

  const byUnit = new Map<
    UnitId,
    { title: string; total: number; correct: number; incorrect: number; unattempted: number }
  >();

  for (const q of questions) {
    if (!byUnit.has(q.unit)) {
      byUnit.set(q.unit, {
        title: q.unitTitle,
        total: 0,
        correct: 0,
        incorrect: 0,
        unattempted: 0,
      });
    }
    const bucket = byUnit.get(q.unit)!;
    bucket.total += 1;

    const chosenOptionId = answers[q.id];
    if (!chosenOptionId) {
      unattemptedCount += 1;
      bucket.unattempted += 1;
    } else if (chosenOptionId === q.correctOptionId) {
      correctCount += 1;
      bucket.correct += 1;
    } else {
      incorrectCount += 1;
      bucket.incorrect += 1;
    }
  }

  const attemptedCount = correctCount + incorrectCount;
  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const accuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

  const unitBreakdown: UnitPerformance[] = Array.from(byUnit.entries())
    .sort(([a], [b]) => a - b)
    .map(([unit, stats]) => {
      const unitAttempted = stats.correct + stats.incorrect;
      return {
        unit,
        unitTitle: stats.title,
        total: stats.total,
        correct: stats.correct,
        incorrect: stats.incorrect,
        unattempted: stats.unattempted,
        accuracy: unitAttempted > 0 ? Math.round((stats.correct / unitAttempted) * 100) : 0,
      };
    });

  return {
    totalQuestions,
    attemptedCount,
    correctCount,
    incorrectCount,
    unattemptedCount,
    score: correctCount,
    percentage,
    accuracy,
    unitBreakdown,
  };
}
