import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Grid,
  Lock,
  Send,
  X,
} from 'lucide-react';
import { useQuizStore } from '../store/useQuizStore';
import { QuestionStem } from './QuestionStem';

export const QuizView: React.FC = () => {
  const {
    activeSession,
    selectAndLockOption,
    toggleMarkForReview,
    goToQuestion,
    nextQuestion,
    prevQuestion,
    submitQuiz,
    exitSession,
  } = useQuizStore();

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showMobilePalette, setShowMobilePalette] = useState(false);

  if (!activeSession) return null;

  const { sectionTitle, questions, currentIndex, answers, markedForReview } = activeSession;

  const question = questions[currentIndex];
  const selectedOptionId = answers[question.id];
  const isAnswered = selectedOptionId !== undefined;
  const isCorrectSelection = isAnswered && selectedOptionId === question.correctOptionId;
  const isMarked = !!markedForReview[question.id];

  const correctOptionIndex = question.options.findIndex(
    (opt) => opt.id === question.correctOptionId
  );
  const correctOption = question.options[correctOptionIndex];
  const correctLetter = String.fromCharCode(65 + correctOptionIndex);

  const totalCount = questions.length;
  const attemptedCount = Object.keys(answers).length;
  const unattemptedCount = totalCount - attemptedCount;
  const markedCount = Object.values(markedForReview).filter(Boolean).length;
  const progressPct = Math.round(((currentIndex + 1) / totalCount) * 100);

  return (
    <div className="mx-auto max-w-[1200px] px-6 sm:px-10 py-8">
      {/* Minimalist Session Bar */}
      <div className="flex flex-col gap-4 border-b border-[#24211E]/15 pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#EDE9DF]/12">
        <div>
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A8322B] dark:text-[#C7473D]">
            <span>Practice Session</span>
            <span className="text-[#777168] dark:text-[#9E968B]">·</span>
            <span className="text-[#777168] dark:text-[#9E968B]">{totalCount} Questions</span>
          </div>
          <h1 className="mt-1 font-serif text-xl font-medium text-[#24211E] sm:text-2xl dark:text-[#EDE9DF]">
            {sectionTitle}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowMobilePalette(true)}
            className="inline-flex items-center gap-1.5 border border-[#24211E]/20 bg-[#FCFBF7] px-3 py-1.5 font-mono text-xs text-[#24211E] lg:hidden dark:border-[#EDE9DF]/15 dark:bg-[#1D1B18] dark:text-[#EDE9DF]"
          >
            <Grid className="h-3.5 w-3.5 text-[#A8322B]" />
            <span>
              {attemptedCount}/{totalCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowConfirmModal(true)}
            className="inline-flex items-center gap-1.5 bg-[#A8322B] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#FCFBF7] transition-colors hover:bg-[#7F2923] sm:text-sm"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Finish &amp; Review</span>
          </button>

          <button
            type="button"
            onClick={exitSession}
            className="px-2 py-1.5 font-mono text-xs text-[#777168] transition-colors hover:text-[#A8322B] dark:text-[#9E968B] dark:hover:text-[#C7473D]"
          >
            EXIT
          </button>
        </div>
      </div>

      {/* Hairline Progress Indicator */}
      <div className="h-[2px] w-full bg-[#24211E]/10 dark:bg-[#EDE9DF]/10">
        <div
          className="h-full bg-[#A8322B] transition-all duration-300 dark:bg-[#C7473D]"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Two-Column Reading & Index Layout */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Reading Column */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
            >
              {/* Question Number & Review Flag */}
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-semibold tracking-wider text-[#A8322B] dark:text-[#C7473D]">
                    QUESTION {String(currentIndex + 1).padStart(2, '0')}
                    <span className="text-[#777168] dark:text-[#9E968B]">
                      {' '}
                      / {String(totalCount).padStart(2, '0')}
                    </span>
                  </span>
                  {isAnswered && (
                    <span className="inline-flex items-center gap-1 border border-[#24211E]/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#777168] dark:border-[#EDE9DF]/15 dark:text-[#9E968B]">
                      <Lock className="h-2.5 w-2.5" />
                      Locked
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleMarkForReview(question.id)}
                  className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    isMarked
                      ? 'text-[#A8322B] dark:text-[#C7473D]'
                      : 'text-[#777168] hover:text-[#24211E] dark:text-[#9E968B] dark:hover:text-[#EDE9DF]'
                  }`}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${isMarked ? 'fill-current' : ''}`} />
                  <span>{isMarked ? 'Marked' : 'Mark for Review'}</span>
                </button>
              </div>

              {/* Question Stem */}
              <div className="mb-8 text-lg font-medium leading-relaxed text-[#24211E] sm:text-xl dark:text-[#EDE9DF]">
                <QuestionStem text={question.question} />
              </div>

              {/* Answer Options — Immediate Feedback & Locking on Click */}
              <div
                className="divide-y divide-[#24211E]/12 border-y border-[#24211E]/15 bg-[#FCFBF7] dark:divide-[#EDE9DF]/10 dark:border-[#EDE9DF]/15 dark:bg-[#1D1B18]"
                role="radiogroup"
                aria-label="Answer options"
              >
                {question.options.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isSelected = selectedOptionId === opt.id;
                  const isCorrectOpt = opt.id === question.correctOptionId;

                  let rowClass =
                    'hover:bg-[#F5F2EA]/75 dark:hover:bg-[#25221E] border-l-4 border-l-transparent';
                  let letterClass = 'text-[#777168] dark:text-[#9E968B]';

                  if (isAnswered) {
                    if (isCorrectOpt) {
                      rowClass =
                        'bg-emerald-50 border-l-4 border-l-emerald-700 dark:bg-emerald-950/35 dark:border-l-emerald-400';
                      letterClass = 'text-emerald-800 font-bold dark:text-emerald-300';
                    } else if (isSelected && !isCorrectOpt) {
                      rowClass =
                        'bg-red-50 border-l-4 border-l-[#A8322B] dark:bg-red-950/35 dark:border-l-[#EF4444]';
                      letterClass = 'text-[#A8322B] font-bold dark:text-red-300';
                    } else {
                      rowClass = 'opacity-60 border-l-4 border-l-transparent';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => selectAndLockOption(question.id, opt.id)}
                      role="radio"
                      aria-checked={isSelected}
                      className={`flex w-full items-start gap-4 px-5 py-4 text-left transition-all ${rowClass} ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span className={`mt-0.5 font-mono text-xs font-semibold ${letterClass}`}>
                        {letter}.
                      </span>
                      <span className="flex-1 text-sm leading-relaxed text-[#24211E] sm:text-base dark:text-[#EDE9DF]">
                        {opt.text}
                      </span>
                      {isAnswered && isCorrectOpt && (
                        <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                      )}
                      {isAnswered && isSelected && !isCorrectOpt && (
                        <X className="mt-1 h-4 w-4 shrink-0 text-[#A8322B] dark:text-red-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate Educational Feedback Panel */}
              {isAnswered && (
                <div
                  className={`mt-6 border-l-4 px-5 py-4 ${
                    isCorrectSelection
                      ? 'border-emerald-700 bg-emerald-50/70 dark:border-emerald-400 dark:bg-emerald-950/25'
                      : 'border-[#A8322B] bg-red-50/70 dark:border-red-400 dark:bg-red-950/25'
                  }`}
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider">
                    {isCorrectSelection ? (
                      <>
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-700 text-white dark:bg-emerald-500 dark:text-zinc-950">
                          <Check className="h-3 w-3" />
                        </span>
                        <span className="text-emerald-800 dark:text-emerald-300">CORRECT</span>
                      </>
                    ) : (
                      <>
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#A8322B] text-white dark:bg-red-500 dark:text-zinc-950">
                          <X className="h-3 w-3" />
                        </span>
                        <span className="text-[#991B1B] dark:text-red-300">INCORRECT</span>
                      </>
                    )}
                  </div>

                  {/* Explicit Correct Answer Display */}
                  {correctOption && (
                    <div className="mt-3 text-sm text-[#24211E] dark:text-[#EDE9DF]">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                        Correct Answer:{' '}
                      </span>
                      <span className="font-medium">
                        {correctLetter}. {correctOption.text}
                      </span>
                    </div>
                  )}

                  {/* Explanation */}
                  {question.explanation && (
                    <div className="mt-2.5 text-sm leading-relaxed text-[#24211E]/85 dark:text-[#EDE9DF]/85">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#777168] dark:text-[#9E968B]">
                        Explanation:{' '}
                      </span>
                      {question.explanation}
                    </div>
                  )}

                  {question.uncertain && (
                    <div className="mt-3 flex items-start gap-2 border-t border-[#24211E]/10 pt-2.5 text-xs text-[#7F2923] dark:border-[#EDE9DF]/10 dark:text-[#E59890]">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>
                        <strong>Verification Note:</strong>{' '}
                        {question.uncertainReason || 'Verify against course textbook.'}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Minimal Prev / Next Footer */}
              <div className="mt-8 flex items-center justify-between border-t border-[#24211E]/15 pt-5 dark:border-[#EDE9DF]/12">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={prevQuestion}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#24211E] transition-colors hover:text-[#A8322B] disabled:cursor-not-allowed disabled:opacity-35 dark:text-[#EDE9DF] dark:hover:text-[#C7473D]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>

                {currentIndex < totalCount - 1 ? (
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#24211E] transition-colors hover:text-[#A8322B] dark:text-[#EDE9DF] dark:hover:text-[#C7473D]"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowConfirmModal(true)}
                    className="inline-flex items-center gap-2 bg-[#A8322B] px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#FCFBF7] transition-colors hover:bg-[#7F2923]"
                  >
                    <span>Finish &amp; Review</span>
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop Minimalist Question Palette */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-8 border-l border-[#24211E]/12 pl-7 dark:border-[#EDE9DF]/10">
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="font-serif text-lg font-medium text-[#24211E] dark:text-[#EDE9DF]">
                Question Palette
              </h2>
              <span className="font-mono text-xs text-[#777168] dark:text-[#9E968B]">
                {attemptedCount} / {totalCount}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const chosenId = answers[q.id];
                const isQAnswered = chosenId !== undefined;
                const isQCorrect = isQAnswered && chosenId === q.correctOptionId;
                const isQWrong = isQAnswered && chosenId !== q.correctOptionId;
                const isQMarked = !!markedForReview[q.id];

                let cellStyle =
                  'border-[#24211E]/15 bg-[#FCFBF7] text-[#777168] hover:border-[#A8322B] dark:border-[#EDE9DF]/15 dark:bg-[#1D1B18] dark:text-[#9E968B]';

                if (isQCorrect) {
                  cellStyle =
                    'border-emerald-700 bg-emerald-700 text-white dark:border-emerald-600 dark:bg-emerald-600';
                } else if (isQWrong) {
                  cellStyle = 'border-[#A8322B] bg-[#A8322B] text-[#FCFBF7]';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goToQuestion(idx)}
                    className={`relative flex h-9 items-center justify-center border font-mono text-xs font-medium transition-all ${cellStyle} ${
                      isCurrent
                        ? 'ring-2 ring-[#24211E] ring-offset-2 ring-offset-[#F5F2EA] dark:ring-[#EDE9DF] dark:ring-offset-[#151412]'
                        : ''
                    }`}
                  >
                    {idx + 1}
                    {isQMarked && (
                      <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-[#A8322B] dark:bg-[#C7473D]" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-2 border-t border-[#24211E]/12 pt-4 font-mono text-[11px] text-[#777168] dark:border-[#EDE9DF]/10 dark:text-[#9E968B]">
              <div className="flex justify-between">
                <span>Unanswered</span>
                <span>{unattemptedCount}</span>
              </div>
              <div className="flex justify-between">
                <span>Answered</span>
                <span>{attemptedCount}</span>
              </div>
              <div className="flex justify-between">
                <span>Marked for Review</span>
                <span className="text-[#A8322B] dark:text-[#C7473D]">{markedCount}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Palette Drawer */}
      {showMobilePalette && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/50 lg:hidden">
          <div className="w-full border-t border-[#24211E]/15 bg-[#FCFBF7] p-5 dark:border-[#EDE9DF]/15 dark:bg-[#1D1B18]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-lg font-medium">Question Palette</h2>
              <button
                type="button"
                onClick={() => setShowMobilePalette(false)}
                className="p-1 text-[#777168]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid max-h-64 grid-cols-6 gap-1.5 overflow-y-auto py-1">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const chosenId = answers[q.id];
                const isQAnswered = chosenId !== undefined;
                const isQCorrect = isQAnswered && chosenId === q.correctOptionId;
                const isQWrong = isQAnswered && chosenId !== q.correctOptionId;
                const isQMarked = !!markedForReview[q.id];

                let cellStyle =
                  'border-[#24211E]/15 bg-[#F5F2EA] text-[#777168] dark:border-[#EDE9DF]/15 dark:bg-[#151412]';
                if (isQCorrect) {
                  cellStyle = 'border-emerald-700 bg-emerald-700 text-white';
                } else if (isQWrong) {
                  cellStyle = 'border-[#A8322B] bg-[#A8322B] text-white';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      goToQuestion(idx);
                      setShowMobilePalette(false);
                    }}
                    className={`relative flex h-9 items-center justify-center border font-mono text-xs font-medium ${cellStyle} ${
                      isCurrent ? 'ring-2 ring-[#24211E] dark:ring-[#EDE9DF]' : ''
                    }`}
                  >
                    {idx + 1}
                    {isQMarked && (
                      <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-[#A8322B]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Submission Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md border border-[#24211E]/20 bg-[#FCFBF7] p-6 shadow-xl dark:border-[#EDE9DF]/15 dark:bg-[#1D1B18]">
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#A8322B] dark:text-[#C7473D]">
              Complete Practice Session
            </div>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[#24211E] dark:text-[#EDE9DF]">
              View Results &amp; Review?
            </h2>
            <p className="mt-1 text-sm text-[#777168] dark:text-[#9E968B]">
              Finalize this practice session to view your score breakdown and full answer review.
            </p>

            <div className="mt-5 grid grid-cols-3 divide-x divide-[#24211E]/12 border-y border-[#24211E]/12 py-3 text-center dark:divide-[#EDE9DF]/12 dark:border-[#EDE9DF]/12">
              <div>
                <div className="font-serif text-2xl font-medium">{attemptedCount}</div>
                <div className="font-mono text-[10px] uppercase text-[#777168]">Answered</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-medium text-[#A8322B]">
                  {unattemptedCount}
                </div>
                <div className="font-mono text-[10px] uppercase text-[#777168]">Unanswered</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-medium">{markedCount}</div>
                <div className="font-mono text-[10px] uppercase text-[#777168]">Marked</div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="border border-[#24211E]/20 px-4 py-2 text-xs font-semibold text-[#24211E] hover:bg-[#F5F2EA] dark:border-[#EDE9DF]/20 dark:text-[#EDE9DF] dark:hover:bg-[#272420]"
              >
                Continue Practice
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowConfirmModal(false);
                  submitQuiz();
                }}
                className="bg-[#A8322B] px-5 py-2 text-xs font-semibold text-[#FCFBF7] hover:bg-[#7F2923]"
              >
                View Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
