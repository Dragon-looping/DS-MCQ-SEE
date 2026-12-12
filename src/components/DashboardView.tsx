import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UNITS } from '../data/units';
import { useQuizStore } from '../store/useQuizStore';
import type { UnitId } from '../types';
import { DataStructureWireframe } from './DataStructureWireframe';

const ROMAN_NUMERALS: Record<UnitId, string> = {
  1: 'I',
  2: 'II',
  3: 'III',
  4: 'IV',
  5: 'V',
};

const DISPLAY_TITLES: Record<UnitId, string> = {
  1: 'Pointers, Arrays and Structures',
  2: 'Stacks',
  3: 'Queues',
  4: 'Linked Lists and Trees',
  5: 'Binary Search Trees, Expression Trees, Graphs and Hashing',
};

export const DashboardView: React.FC = () => {
  const { startSession, bestScores } = useQuizStore();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx, y: ny });
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto px-6 sm:px-10 pt-8 sm:pt-12 pb-14">
      {/* Editorial Hero */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="inline-block w-6 h-[2px] bg-[#A8322B] dark:bg-[#C7473D] shrink-0" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#777168] dark:text-[#9E968B]">
            DATA STRUCTURES — CSE201
          </span>
        </div>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '18%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[0.98] tracking-[-0.02em] text-[#24211E] dark:text-[#EDE9DF]"
          >
            Structures of Memory, Logic, and <span className="italic">Traversal.</span>
          </motion.h1>
        </div>

        {/* Sub-meta Bar */}
        <div className="pt-3 pb-4 border-b border-[#24211E] dark:border-[#EDE9DF]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="font-serif italic text-lg sm:text-xl text-[#777168] dark:text-[#9E968B]">
            Practice. Understand. Master Data Structures.
          </p>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#777168] dark:text-[#9E968B] tabular-nums">
            05 UNITS / 150 QUESTIONS
          </div>
        </div>
      </section>

      {/* Asymmetric 55:45 Two-Column Editorial Layout */}
      <section className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 lg:gap-12 items-start">
        {/* LEFT COLUMN (55%): Five Units */}
        <div>
          <div className="flex items-baseline justify-between pb-3 border-b border-[#24211E]/15 dark:border-[#EDE9DF]/12">
            <h2 className="font-serif text-2xl sm:text-[26px] text-[#24211E] dark:text-[#EDE9DF]">
              Practice by unit
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#777168] dark:text-[#9E968B]">
              Contents
            </span>
          </div>

          <div className="divide-y divide-[#24211E]/15 border-b border-[#24211E]/15 dark:divide-[#EDE9DF]/12 dark:border-[#EDE9DF]/12">
            {UNITS.map((u, idx) => {
              const record = bestScores[u.sectionKey];

              return (
                <motion.div
                  key={u.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.045, ease: 'easeOut' }}
                  className="py-5 sm:py-6 flex items-center justify-between gap-5 group"
                >
                  <div className="flex items-start gap-5 sm:gap-7 min-w-0">
                    <span className="font-serif italic text-3xl sm:text-4xl text-[#A8322B] dark:text-[#C7473D] w-8 shrink-0 leading-none pt-1">
                      {ROMAN_NUMERALS[u.id]}
                    </span>

                    <div className="min-w-0 space-y-1">
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#777168] dark:text-[#9E968B] tabular-nums">
                        UNIT {ROMAN_NUMERALS[u.id]} · {u.questionCount} Questions
                        {record && (
                          <span className="text-[#A8322B] dark:text-[#C7473D]">
                            {' '}
                            · Best {record.bestPercentage}%
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-2xl sm:text-[26px] leading-[1.15] text-[#24211E] dark:text-[#EDE9DF]">
                        <button
                          type="button"
                          onClick={() => startSession(u.sectionKey)}
                          className="text-left hover:text-[#A8322B] dark:hover:text-[#C7473D] transition-colors"
                        >
                          {DISPLAY_TITLES[u.id]}
                        </button>
                      </h3>

                      <p className="text-[13px] text-[#777168] dark:text-[#9E968B] leading-relaxed">
                        {u.description}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => startSession(u.sectionKey)}
                    className="shrink-0 text-sm font-medium text-[#A8322B] dark:text-[#C7473D] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    Start Quiz
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN (45%): Signature Burgundy Mixed Practice Panel */}
        <aside
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="lg:sticky lg:top-8 bg-[#7F2923] dark:bg-[#5E1D18] text-[#F5F2EA] p-7 sm:p-9 flex flex-col justify-between min-h-[420px] sm:min-h-[450px] select-none transition-colors"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-xl sm:text-2xl tracking-[0.02em] text-[#F5F2EA]">
              MIXED PRACTICE
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F2EA]/80">
              ALL FIVE UNITS
            </span>
          </div>

          <div className="my-6 flex items-center justify-between gap-4">
            <div className="font-serif text-[6.8rem] sm:text-[8.5rem] leading-[0.85] tracking-[-0.03em] text-[#F5F2EA] tabular-nums">
              20
            </div>
            <div className="flex-1 flex justify-end">
              <DataStructureWireframe tiltX={tilt.x} tiltY={tilt.y} />
            </div>
          </div>

          <div className="pt-5 border-t border-[#F5F2EA]/25 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm text-[#F5F2EA]/90">Five units. Four questions each.</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#F5F2EA]/75">
                STRATIFIED RANDOM DRAW
              </p>
            </div>

            <button
              type="button"
              onClick={() => startSession('mixed')}
              className="px-5 py-3 bg-[#F5F2EA] text-[#24211E] text-xs font-medium tracking-[0.02em] hover:bg-[#FCFBF7] transition-colors shrink-0"
            >
              Start Mixed Practice
            </button>
          </div>
        </aside>
      </section>

      {/* Editorial Colophon */}
      <div className="mt-14 pt-5 border-t border-[#24211E]/15 dark:border-[#EDE9DF]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#777168] dark:text-[#9E968B]">
        <span className="font-serif italic text-base text-[#777168] dark:text-[#9E968B]">
          DATA STRUCTURES — CSE201
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#777168] dark:text-[#9E968B]">
          Practice. Understand. Master Data Structures.
        </span>
      </div>
    </div>
  );
};
