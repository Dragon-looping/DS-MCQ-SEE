import { useEffect } from 'react';
import { DashboardView } from './components/DashboardView';
import { Navbar } from './components/Navbar';
import { QuizView } from './components/QuizView';
import { ResultsView } from './components/ResultsView';
import { useQuizStore } from './store/useQuizStore';

export function App() {
  const { theme, activeSession } = useQuizStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <div className="flex-1">
        {activeSession ? (
          activeSession.submitted ? (
            <ResultsView />
          ) : (
            <QuizView />
          )
        ) : (
          <DashboardView />
        )}
      </div>

      <footer className="w-full max-w-[1200px] mx-auto px-6 sm:px-10 pb-8 pt-2">
        <div className="pt-5 border-t border-[#24211E]/15 dark:border-[#EDE9DF]/12 text-center">
          <p className="font-serif italic text-sm tracking-[0.01em] text-[#777168] dark:text-[#9E968B]">
            DATA STRUCTURES — CSE201 · Practice. Understand. Master Data Structures.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
