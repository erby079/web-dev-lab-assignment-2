import { FolderGit2 } from 'lucide-react';

interface QuizHeaderProps {
  onOpenExport: () => void;
}

export function QuizHeader({ onOpenExport }: QuizHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 focus:px-3 focus:py-2 focus:bg-blue-700 focus:text-white focus:rounded-md text-sm font-semibold"
      >
        Skip to main content
      </a>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          Prompt Quizzer
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#simulator"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            Simulator
          </a>
          <a
            href="#questions"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            Question Bank
          </a>
          <a
            href="#source"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            Source Code
          </a>
          <a
            href="#rubric"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
          >
            Rubric
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <FolderGit2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Export &amp; Push Repo</span>
          </button>
        </div>
      </div>
    </header>
  );
}
