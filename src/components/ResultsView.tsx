import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowLeft, Check, RotateCcw, X } from 'lucide-react';
import { useQuizStore } from '../store/useQuizStore';
import { QuestionStem } from './QuestionStem';

type ReviewFilter = 'all' | 'correct' | 'incorrect' | 'unattempted' | 'marked';

export const ResultsView: React.FC = () => {
  const { activeSession, startSession, exitSession } = useQuizStore();
  const [filter, setFilter] = useState<ReviewFilter>('all');

  if (!activeSession || !activeSession.results) return null;

  const { section, sectionTitle, questions, answers, markedForReview, results } =
    activeSession;

  const filteredQuestions = questions.filter((q) => {
    const chosenId = answers[q.id];
    const isUnattempted = chosenId === undefined;
    const isCorrect = !isUnattempted && chosenId === q.correctOptionId;
    const isIncorrect = !isUnattempted && chosenId !== q.correctOptionId;

    if (filter === 'correct') return isCorrect;
    if (filter === 'incorrect') return isIncorrect;
    if (filter === 'unattempted') return isUnattempted;
    if (filter === 'marked') return !!markedForReview[q.id];
    return true;
  });

  return (
    <main className="mx-auto max-w-[1200px] px-6 sm:px-10 py-10">
      {/* Top Return & Practice Again Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={exitSession}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#777168] transition-colors hover:text-[#A8322B] dark:text-[#9E968B] dark:hover:text-[#C7473D]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return to Dashboard</span>
        </button>

        <button
          type="button"
          onClick={() => startSession(section)}
          className="inline-flex items-center gap-2 bg-[#A8322B] px-5 py-2 text-xs font-semibold tracking-wide text-[#FCFBF7] transition-colors hover:bg-[#7F2923] sm:text-sm"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Practice Again</span>
        </button>
      </div>

      {/* Editorial Performance Report Header */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-y border-[#24211E]/20 bg-[#FCFBF7] px-6 py-8 sm:px-10 dark:border-[#EDE9DF]/15 dark:bg-[#1D1B18]"
      >
        <div className="flex flex-col gap-6 border-b border-[#24211E]/12 pb-8 md:flex-row md:items-end md:justify-between dark:border-[#EDE9DF]/12">
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A8322B] dark:text-[#C7473D]">
              Practice Summary
            </div>
            <h1 className="mt-2 font-serif text-3xl font-medium text-[#24211E] sm:text-4xl dark:text-[#EDE9DF]">
              {sectionTitle}
            </h1>
            <p className="mt-2 font-mono text-xs text-[#777168] dark:text-[#9E968B]">
              {results.totalQuestions} Total Questions
            </p>
          </div>

          <div className="flex items-baseline gap-4">
            <span className="font-serif text-5xl font-medium tracking-tight text-[#A8322B] sm:text-6xl dark:text-[#C7473D]">
              {results.percentage}%
            </span>
            <span className="font-mono text-sm text-[#777168] dark:text-[#9E968B]">
              ({results.score}/{results.totalQuestions})
            </span>
          </div>
        </div>

        {/* Typographic Metrics Ledger */}
        <div className="grid grid-cols-2 divide-y divide-[#24211E]/10 pt-6 sm:grid-cols-5 sm:divide-x sm:divide-y-0 dark:divide-[#EDE9DF]/10">
          <div className="py-2 sm:pr-4">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#777168] dark:text-[#9E968B]">
              Score
            </div>
            <div className="mt-1 font-serif text-2xl font-medium text-[#24211E] dark:text-[#EDE9DF]">
              {results.score} / {results.totalQuestions}
            </div>
          </div>
          <div className="py-2 sm:px-4">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#777168] dark:text-[#9E968B]">
              Accuracy
            </div>
            <div className="mt-1 font-serif text-2xl font-medium text-[#24211E] dark:text-[#EDE9DF]">
              {results.accuracy}%
            </div>
          </div>
          <div className="py-2 sm:px-4">
            <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              Correct
            </div>
            <div className="mt-1 font-serif text-2xl font-medium text-emerald-700 dark:text-emerald-400">
              {results.correctCount}
            </div>
          </div>
          <div className="py-2 sm:px-4">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#A8322B] dark:text-[#C7473D]">
              Incorrect
            </div>
            <div className="mt-1 font-serif text-2xl font-medium text-[#A8322B] dark:text-[#C7473D]">
              {results.incorrectCount}
            </div>
          </div>
          <div className="col-span-2 py-2 sm:col-span-1 sm:pl-4">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#777168] dark:text-[#9E968B]">
              Unattempted
            </div>
            <div className="mt-1 font-serif text-2xl font-medium text-[#777168] dark:text-[#9E968B]">
              {results.unattemptedCount}
            </div>
          </div>
        </div>

        {/* Unit-Wise Breakdown for Mixed Practice */}
        {results.unitBreakdown.length > 1 && (
          <div className="mt-8 border-t border-[#24211E]/12 pt-7 dark:border-[#EDE9DF]/12">
            <h2 className="mb-5 font-serif text-xl font-medium text-[#24211E] dark:text-[#EDE9DF]">
              Unit-Wise Breakdown
            </h2>
            <div className="space-y-4">
              {results.unitBreakdown.map((ub) => {
                const pct = Math.round((ub.correct / ub.total) * 100);
                return (
                  <div
                    key={ub.unit}
                    className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-5">
                      <span className="font-mono text-[11px] font-semibold text-[#A8322B] dark:text-[#C7473D]">
                        UNIT 0{ub.unit}
                      </span>
                      <span className="ml-2 text-sm text-[#24211E] dark:text-[#EDE9DF]">
                        {ub.unitTitle}
                      </span>
                    </div>
                    <div className="sm:col-span-5">
                      <div className="h-2 w-full bg-[#24211E]/10 dark:bg-[#EDE9DF]/10">
                        <div
                          className="h-full bg-[#A8322B] transition-all duration-500 dark:bg-[#C7473D]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex justify-between font-mono text-xs text-[#777168] sm:col-span-2 sm:justify-end sm:gap-3 dark:text-[#9E968B]">
                      <span>
                        {ub.correct}/{ub.total}
                      </span>
                      <span className="font-semibold text-[#24211E] dark:text-[#EDE9DF]">
                        {pct}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </motion.section>

      {/* Detailed Answer Review */}
      <section className="mt-12">
        <div className="mb-6 flex flex-col gap-4 border-b border-[#24211E]/15 pb-4 sm:flex-row sm:items-end sm:justify-between dark:border-[#EDE9DF]/12">
          <h2 className="font-serif text-2xl font-medium text-[#24211E] dark:text-[#EDE9DF]">
            Detailed Answer Review
          </h2>

          <div className="flex flex-wrap gap-4">
            {(
              [
                ['all', `All (${results.totalQuestions})`],
                ['correct', `Correct (${results.correctCount})`],
                ['incorrect', `Incorrect (${results.incorrectCount})`],
                ['unattempted', `Unattempted (${results.unattemptedCount})`],
                ['marked', 'Marked'],
              ] as [ReviewFilter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`relative pb-1 font-mono text-xs transition-colors ${
                  filter === key
                    ? 'font-semibold text-[#A8322B] dark:text-[#C7473D]'
                    : 'text-[#777168] hover:text-[#24211E] dark:text-[#9E968B] dark:hover:text-[#EDE9DF]'
                }`}
              >
                {label}
                {filter === key && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#A8322B] dark:bg-[#C7473D]" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#24211E]/12 dark:divide-[#EDE9DF]/12">
          {filteredQuestions.map((q) => {
            const globalIndex = questions.findIndex((item) => item.id === q.id);
            const chosenId = answers[q.id];
            const isUnattempted = chosenId === undefined;
            const isCorrect = !isUnattempted && chosenId === q.correctOptionId;

            return (
              <article key={q.id} className="py-7">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="font-semibold text-[#A8322B] dark:text-[#C7473D]">
                      Q{String(globalIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[#777168] dark:text-[#9E968B]">
                      Unit {q.unit} · {q.unitTitle}
                    </span>
                  </div>

                  {isUnattempted ? (
                    <span className="font-mono text-xs uppercase tracking-wider text-[#777168]">
                      Unattempted
                    </span>
                  ) : isCorrect ? (
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      <Check className="h-3.5 w-3.5" />
                      Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#A8322B] dark:text-red-400">
                      <X className="h-3.5 w-3.5" />
                      Incorrect
                    </span>
                  )}
                </div>

                <div className="mb-4 text-base font-medium text-[#24211E] dark:text-[#EDE9DF]">
                  <QuestionStem text={q.question} />
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isOptCorrect = opt.id === q.correctOptionId;
                    const isOptChosen = opt.id === chosenId;

                    let style =
                      'border-[#24211E]/12 bg-[#FCFBF7] text-[#777168] dark:border-[#EDE9DF]/10 dark:bg-[#1D1B18] dark:text-[#9E968B]';
                    if (isOptCorrect) {
                      style =
                        'border-emerald-700 bg-emerald-50 font-medium text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/35 dark:text-emerald-100';
                    } else if (isOptChosen && !isOptCorrect) {
                      style =
                        'border-[#A8322B] bg-red-50 text-[#7F2923] dark:border-red-400 dark:bg-red-950/35 dark:text-red-200';
                    }

                    return (
                      <div
                        key={opt.id}
                        className={`flex items-start gap-2.5 border px-3.5 py-2.5 text-xs sm:text-sm ${style}`}
                      >
                        <span className="font-mono font-semibold">{letter}.</span>
                        <span className="flex-1">{opt.text}</span>
                        {isOptCorrect && (
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                        )}
                        {isOptChosen && !isOptCorrect && (
                          <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A8322B] dark:text-red-400" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {q.explanation && (
                  <p className="mt-4 border-l-2 border-[#24211E]/20 pl-4 text-xs leading-relaxed text-[#777168] sm:text-sm dark:border-[#EDE9DF]/20 dark:text-[#9E968B]">
                    <strong className="text-[#24211E] dark:text-[#EDE9DF]">Explanation: </strong>
                    {q.explanation}
                  </p>
                )}

                {q.uncertain && (
                  <div className="mt-3 flex items-start gap-2 text-xs text-[#7F2923] dark:text-[#E59890]">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>
                      <strong>Verification Note:</strong> {q.uncertainReason}
                    </span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};
