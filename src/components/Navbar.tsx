import React, { useState } from 'react';
import { Moon, RotateCcw, Sun } from 'lucide-react';
import { useQuizStore } from '../store/useQuizStore';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme, activeSession, exitSession, clearProgress, bestScores } =
    useQuizStore();
  const [confirmReset, setConfirmReset] = useState(false);

  const hasProgress = Object.keys(bestScores).length > 0;

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 3500);
      return;
    }
    clearProgress();
    setConfirmReset(false);
  };

  return (
    <header className="w-full max-w-[1200px] mx-auto px-6 sm:px-10 pt-6 sm:pt-8">
      <div className="flex items-center justify-between pb-4 border-b border-[#24211E]/15 dark:border-[#EDE9DF]/12">
        {/* Academic Brand Masthead */}
        <button
          type="button"
          onClick={() => {
            if (activeSession) exitSession();
          }}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-[#A8322B] dark:text-[#C7473D] shrink-0 transition-transform duration-300 group-hover:scale-105"
          >
            <circle cx="12" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="6" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="18" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M10.5 7.2L7.2 15.6M13.5 7.2L16.8 15.6"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          </svg>
          <span className="font-serif text-xl sm:text-2xl tracking-[-0.01em] text-[#24211E] leading-none dark:text-[#EDE9DF]">
            DATA STRUCTURES — CSE201
          </span>
        </button>

        {/* Minimal Navigation + Theme Toggle */}
        <nav className="flex items-center gap-5" aria-label="Primary navigation">
          <button
            type="button"
            onClick={() => {
              if (activeSession) exitSession();
            }}
            className={`text-[13px] tracking-[0.01em] transition-colors ${
              !activeSession
                ? 'text-[#A8322B] dark:text-[#C7473D] font-medium underline underline-offset-4 decoration-1'
                : 'text-[#777168] hover:text-[#24211E] dark:text-[#9E968B] dark:hover:text-[#EDE9DF]'
            }`}
          >
            Home
          </button>

          {!activeSession && hasProgress && (
            <>
              <span className="h-3.5 w-px bg-[#24211E]/15 dark:bg-[#EDE9DF]/15" aria-hidden="true" />
              <button
                type="button"
                onClick={handleReset}
                title="Reset local progress"
                className={`inline-flex items-center gap-1 font-mono text-[11px] transition-colors ${
                  confirmReset
                    ? 'text-[#A8322B] font-semibold'
                    : 'text-[#777168] hover:text-[#A8322B] dark:text-[#9E968B] dark:hover:text-[#C7473D]'
                }`}
              >
                <RotateCcw className="h-3 w-3" />
                <span>{confirmReset ? 'Confirm' : 'Reset'}</span>
              </button>
            </>
          )}

          <span className="h-3.5 w-px bg-[#24211E]/15 dark:bg-[#EDE9DF]/15" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            className="p-1.5 text-[#777168] hover:text-[#24211E] dark:text-[#9E968B] dark:hover:text-[#EDE9DF] transition-colors"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle light/dark mode"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
};
