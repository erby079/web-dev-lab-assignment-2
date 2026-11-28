import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Play,
  RotateCcw,
  Terminal,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  evaluateAnswer,
  getPerformanceSummary,
  normalizeAnswer,
  type AnswerEvaluation,
  type QuizQuestion,
} from '../quizData';

interface ConsoleLine {
  id: string;
  kind: 'command' | 'info' | 'correct' | 'incorrect' | 'summary';
  text: string;
}

type SimulatorPhase = 'idle' | 'prompt' | 'feedback' | 'summary';

interface ConsoleSimulatorProps {
  questions: QuizQuestion[];
  autoStart?: boolean;
}

const HIGH_SCORE_KEY = 'prompt_quizzer_high_score';

function readBestScore(): number {
  try {
    const raw = window.localStorage.getItem(HIGH_SCORE_KEY);
    return raw ? parseInt(raw, 10) || 0 : 0;
  } catch {
    return 0;
  }
}

function writeBestScore(val: number): void {
  try {
    window.localStorage.setItem(HIGH_SCORE_KEY, String(val));
  } catch {
    // Ignore storage unavailability
  }
}

export function ConsoleSimulator({
  questions,
  autoStart = false,
}: ConsoleSimulatorProps) {
  const [quizLengthMode, setQuizLengthMode] = useState<'all' | 'five'>('all');
  const [phase, setPhase] = useState<SimulatorPhase>('idle');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number>(() => readBestScore());
  const [answerDraft, setAnswerDraft] = useState<string>('');
  const [lastEval, setLastEval] = useState<AnswerEvaluation | null>(null);
  const [consoleLines, setConsoleLines] = useState<ConsoleLine[]>([
    {
      id: 'init-1',
      kind: 'info',
      text: 'Browser Console Ready. Click "Run runQuiz()" to execute the for-loop quiz with prompt() and alert() dialogs.',
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const logContainerRef = useRef<HTMLDivElement | null>(null);
  const didAutoStartRef = useRef<boolean>(false);

  const activeQuestions =
    quizLengthMode === 'five' ? questions.slice(0, 5) : questions;
  const currentQuestion = activeQuestions[currentIndex] ?? null;

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [consoleLines, phase]);

  useEffect(() => {
    if (phase === 'prompt' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [phase, currentIndex]);

  const appendLog = (kind: ConsoleLine['kind'], text: string) => {
    setConsoleLines((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, kind, text },
    ]);
  };

  const startQuiz = (lengthOverride?: 'all' | 'five') => {
    const mode = lengthOverride ?? quizLengthMode;
    const subset = mode === 'five' ? questions.slice(0, 5) : questions;
    if (subset.length === 0) return;

    setCurrentIndex(0);
    setScore(0);
    setAnswerDraft('');
    setLastEval(null);
    setPhase('prompt');
    setConsoleLines([
      { id: 'cmd-start', kind: 'command', text: '> runQuiz()' },
      {
        id: 'log-start',
        kind: 'info',
        text: `=== Prompt Quizzer Started (${subset.length} Questions) ===`,
      },
      {
        id: 'log-q1',
        kind: 'info',
        text: `for (i = 0) -> prompt("Question 1 of ${subset.length}: ${subset[0].question}")`,
      },
    ]);
  };

  useEffect(() => {
    if (autoStart && !didAutoStartRef.current && questions.length > 0) {
      didAutoStartRef.current = true;
      startQuiz();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart, questions.length]);

  const handleSubmitPrompt = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!currentQuestion) return;

    const result = evaluateAnswer(currentQuestion, answerDraft);
    setLastEval(result);

    if (result.isCorrect) {
      const nextScore = score + 1;
      setScore(nextScore);
      appendLog(
        'correct',
        `Q${currentIndex + 1}: Correct ("${result.rawInput}" -> "${result.normalizedInput}") | score = ${nextScore}`
      );
    } else {
      appendLog(
        'incorrect',
        `Q${currentIndex + 1}: Incorrect (input: "${result.rawInput ?? ''}" -> "${result.normalizedInput}", expected: "${result.expectedNormalized}")`
      );
    }

    setPhase('feedback');
  };

  const handleCancelPrompt = () => {
    if (!currentQuestion) return;
    const result = evaluateAnswer(currentQuestion, null);
    setLastEval(result);
    appendLog(
      'incorrect',
      `Q${currentIndex + 1}: Skipped via Cancel (expected: "${result.expectedNormalized}")`
    );
    setPhase('feedback');
  };

  const handleAdvanceAfterFeedback = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex < activeQuestions.length) {
      setCurrentIndex(nextIndex);
      setAnswerDraft('');
      setLastEval(null);
      setPhase('prompt');
      appendLog(
        'info',
        `for (i = ${nextIndex}) -> prompt("Question ${nextIndex + 1} of ${activeQuestions.length}: ${activeQuestions[nextIndex].question}")`
      );
    } else {
      const updatedBest = score > bestScore ? score : bestScore;
      if (score > bestScore) {
        setBestScore(updatedBest);
        writeBestScore(updatedBest);
      }
      setPhase('summary');
      appendLog(
        'summary',
        `=== alert("Final Score: ${score} / ${activeQuestions.length} | Best: ${updatedBest}") ===`
      );
    }
  };

  const handleResetBestScore = () => {
    setBestScore(0);
    writeBestScore(0);
    appendLog('info', 'localStorage.removeItem("prompt_quizzer_high_score") -> Best score reset to 0.');
  };

  const liveNormalizedPreview = normalizeAnswer(answerDraft);
  const summary = getPerformanceSummary(score, activeQuestions.length);

  return (
    <section
      id="simulator"
      aria-label="Interactive browser console quiz simulator"
      className="py-10 max-w-[1200px] mx-auto px-4 sm:px-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 Columns: Browser Console & Native-Style Dialog Stage */}
        <div className="lg:col-span-7 flex flex-col bg-slate-900 text-slate-100 rounded-xl border border-slate-800 overflow-hidden min-h-[480px]">
          {/* Console Window Chrome */}
          <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <Terminal className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
              <span>DevTools Console · quiz.js</span>
            </div>
            {phase !== 'idle' && (
              <button
                type="button"
                onClick={() => startQuiz()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Restart</span>
              </button>
            )}
          </div>

          {/* Interactive Prompt / Alert Dialog Area */}
          <div className="p-5 border-b border-slate-800 bg-slate-900/70">
            {phase === 'idle' && (
              <div className="bg-slate-800/70 border border-slate-700 rounded-lg p-5 space-y-4">
                <div className="space-y-1">
                  <h2 className="text-base font-bold text-white">
                    Ready to execute <code className="font-mono text-blue-300">runQuiz()</code>
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Runs the exact <code className="font-mono text-slate-200">for</code> loop over{' '}
                    <code className="font-mono text-slate-200">quizQuestions</code> ({activeQuestions.length}{' '}
                    items), normalizes every input with{' '}
                    <code className="font-mono text-slate-200">.toLowerCase().trim()</code>, and shows
                    immediate feedback dialogs.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startQuiz()}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>Start Quiz in Console</span>
                </button>
              </div>
            )}

            {phase === 'prompt' && currentQuestion && (
              <form
                onSubmit={handleSubmitPrompt}
                aria-label={`Prompt dialog for question ${currentIndex + 1}`}
                className="bg-white text-slate-900 rounded-lg border border-slate-300 shadow-lg p-5 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 border-b border-slate-200 pb-2.5">
                  <span>Browser prompt()</span>
                  <span className="tabular-nums">
                    Question {currentIndex + 1} of {activeQuestions.length}
                  </span>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="console-prompt-input"
                    className="block text-base font-semibold text-slate-900 leading-snug"
                  >
                    {currentQuestion.question}
                  </label>
                  <p className="text-xs text-slate-500">
                    Topic: {currentQuestion.topic} · Case and extra spaces are normalized automatically.
                  </p>
                  <input
                    ref={inputRef}
                    id="console-prompt-input"
                    type="text"
                    value={answerDraft}
                    onChange={(e) => setAnswerDraft(e.target.value)}
                    placeholder="Type your answer and press Enter..."
                    className="w-full px-3.5 py-2.5 text-sm font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
                  />
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleCancelPrompt}
                    className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Cancel (Skip)
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    OK (Submit Answer)
                  </button>
                </div>
              </form>
            )}

            {phase === 'feedback' && lastEval && (
              <div
                role="status"
                aria-live="polite"
                className="bg-white text-slate-900 rounded-lg border border-slate-300 shadow-lg p-5 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 border-b border-slate-200 pb-2.5">
                  <span>Browser alert() — Immediate Feedback</span>
                  <span className="tabular-nums">
                    Score: {score} / {currentIndex + 1}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  {lastEval.isCorrect ? (
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="w-5 h-5 text-red-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="space-y-1.5">
                    <p
                      className={`text-sm font-bold ${
                        lastEval.isCorrect ? 'text-emerald-700' : 'text-red-700'
                      }`}
                    >
                      {lastEval.feedbackTitle}
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {lastEval.feedbackMessage}
                    </p>
                    {!lastEval.isCancelled && (
                      <p className="text-xs font-mono text-slate-500 pt-1">
                        Normalized: &quot;{lastEval.normalizedInput}&quot; === &quot;{lastEval.expectedNormalized}&quot; ({String(lastEval.isCorrect)})
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-end pt-1">
                  <button
                    type="button"
                    onClick={handleAdvanceAfterFeedback}
                    className="px-5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {currentIndex + 1 < activeQuestions.length
                      ? 'OK (Next Question)'
                      : 'OK (View Final Score)'}
                  </button>
                </div>
              </div>
            )}

            {phase === 'summary' && (
              <div
                role="status"
                aria-live="polite"
                className="bg-white text-slate-900 rounded-lg border border-slate-300 shadow-lg p-5 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 border-b border-slate-200 pb-2.5">
                  <span>Browser alert() — Final Score</span>
                  <span className="tabular-nums">{summary.percentage}%</span>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-blue-700">{summary.label}</p>
                  <h3 className="text-2xl font-extrabold text-slate-900 tabular-nums">
                    Final Score: {score} / {activeQuestions.length}
                  </h3>
                  <p className="text-sm text-slate-600">{summary.message}</p>
                  <p className="text-xs font-mono text-slate-500 pt-1 tabular-nums">
                    Saved High Score (localStorage): {bestScore} / {activeQuestions.length}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => startQuiz()}
                    className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Play Again</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Live Console Output Stream */}
          <div
            ref={logContainerRef}
            data-testid="console-output"
            className="flex-1 p-4 font-mono text-xs space-y-1.5 overflow-y-auto max-h-56 bg-slate-950/60"
          >
            {consoleLines.map((line) => (
              <div
                key={line.id}
                className={
                  line.kind === 'command'
                    ? 'text-blue-400 font-semibold'
                    : line.kind === 'correct'
                      ? 'text-emerald-400'
                      : line.kind === 'incorrect'
                        ? 'text-rose-400'
                        : line.kind === 'summary'
                          ? 'text-amber-300 font-semibold pt-1'
                          : 'text-slate-400'
                }
              >
                {line.text}
              </div>
            ))}
          </div>
        </div>

        {/* Right 5 Columns: Live Execution & Normalization Inspector */}
        <aside
          aria-label="Quiz runtime state and input normalizer"
          className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
        >
          <div className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-slate-900">
                Live Execution Inspector
              </h2>
              <p className="text-xs text-slate-600">
                Observe the <code className="font-mono text-slate-800">for</code> loop index, score counter, and string normalization pipeline in real time.
              </p>
            </div>

            {/* Session Mode Selector */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-slate-700">
                Quiz Length Mode
              </span>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    setQuizLengthMode('all');
                    if (phase !== 'idle') startQuiz('all');
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    quizLengthMode === 'all'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Full Bank ({questions.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuizLengthMode('five');
                    if (phase !== 'idle') startQuiz('five');
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    quizLengthMode === 'five'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Quick 5 (Min)
                </button>
              </div>
            </div>

            {/* Tabular Runtime Variables */}
            <div className="grid grid-cols-3 gap-3 border-y border-slate-200 py-4">
              <div>
                <span className="block text-xs text-slate-500">Loop Index (i)</span>
                <span className="block text-xl font-bold font-mono tabular-nums text-slate-900 mt-0.5">
                  {phase === 'idle' ? '—' : currentIndex}
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500">Score</span>
                <span
                  data-testid="live-score"
                  className="block text-xl font-bold font-mono tabular-nums text-blue-700 mt-0.5"
                >
                  {score}/{activeQuestions.length}
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500">Best Score</span>
                <span
                  data-testid="best-score"
                  className="block text-xl font-bold font-mono tabular-nums text-emerald-700 mt-0.5"
                >
                  {bestScore}/{activeQuestions.length}
                </span>
              </div>
            </div>

            {/* Live Input Normalization Trace */}
            <div className="space-y-2.5">
              <span className="block text-xs font-semibold text-slate-700">
                Input Normalization Pipeline
              </span>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 font-mono text-xs space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">rawInput:</span>
                  <span className="text-slate-900 truncate max-w-[200px]">
                    {phase === 'prompt' ? JSON.stringify(answerDraft) : '""'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">.toLowerCase().trim():</span>
                  <span className="text-blue-700 font-semibold truncate max-w-[200px]">
                    {phase === 'prompt' ? JSON.stringify(liveNormalizedPreview) : '""'}
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Try typing uppercase letters or extra spaces (for example,{' '}
                <code className="font-mono text-slate-700">&quot;  TRIM  &quot;</code>) to verify fair comparison.
              </p>
            </div>
          </div>

          {/* Footer Inspector Actions */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleResetBestScore}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-red-700 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Best Score</span>
            </button>
            <span className="text-xs font-mono text-slate-500">
              State: {phase}
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
