import { useState } from 'react';
import { Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  MIN_QUIZ_QUESTIONS,
  validateNewQuestion,
  type QuizQuestion,
} from '../quizData';

interface QuestionBankManagerProps {
  questions: QuizQuestion[];
  onAddQuestion: (item: Omit<QuizQuestion, 'id'>) => void;
  onRemoveQuestion: (id: string) => void;
  onResetDefault: () => void;
}

export function QuestionBankManager({
  questions,
  onAddQuestion,
  onRemoveQuestion,
  onResetDefault,
}: QuestionBankManagerProps) {
  const [questionText, setQuestionText] = useState<string>('');
  const [answerText, setAnswerText] = useState<string>('');
  const [hintText, setHintText] = useState<string>('');
  const [topicText, setTopicText] = useState<string>('JavaScript');
  const [formError, setFormError] = useState<string | null>(null);
  const [removeWarning, setRemoveWarning] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateNewQuestion({
      question: questionText,
      answer: answerText,
      hint: hintText,
      topic: topicText,
    });

    if (!check.valid) {
      setFormError(check.error);
      return;
    }

    onAddQuestion({
      question: questionText.trim(),
      answer: answerText.trim().toLowerCase(),
      hint: hintText.trim() || 'Review this topic in your Web Dev I lab notes.',
      topic: topicText.trim() || 'Web Dev',
    });

    setQuestionText('');
    setAnswerText('');
    setHintText('');
    setFormError(null);
    setRemoveWarning(null);
  };

  const handleRemove = (id: string) => {
    if (questions.length <= MIN_QUIZ_QUESTIONS) {
      setRemoveWarning(
        `Lab Assignment 4 requires a minimum of ${MIN_QUIZ_QUESTIONS} questions.`
      );
      return;
    }
    setRemoveWarning(null);
    onRemoveQuestion(id);
  };

  return (
    <section
      id="questions"
      className="py-12 bg-white border-y border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Question Bank (<code className="font-mono text-xl text-blue-700">quizQuestions</code> Array)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {questions.length} active questions (minimum {MIN_QUIZ_QUESTIONS} required). Any edits update the simulator and generated <code className="font-mono text-slate-800">quiz.js</code> immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onResetDefault();
              setRemoveWarning(null);
              setFormError(null);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Restore Default 8</span>
          </button>
        </div>

        {removeWarning && (
          <div
            role="alert"
            className="px-4 py-3 text-sm font-medium text-amber-900 bg-amber-50 border border-amber-200 rounded-lg"
          >
            {removeWarning}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Question List Table */}
          <div className="lg:col-span-8 border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4 w-12 font-mono">#</th>
                    <th className="py-3 px-4">Question &amp; Hint</th>
                    <th className="py-3 px-4 w-44">Answer</th>
                    <th className="py-3 px-4 w-16 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {questions.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-500 tabular-nums align-top">
                        {idx}
                      </td>
                      <td className="py-3.5 px-4 align-top space-y-1">
                        <p className="font-semibold text-slate-900 leading-snug">
                          {item.question}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.topic} · Hint: {item.hint}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs font-semibold text-blue-700 align-top">
                        {item.answer}
                      </td>
                      <td className="py-3.5 px-4 text-right align-top">
                        <button
                          type="button"
                          onClick={() => handleRemove(item.id)}
                          aria-label={`Remove question ${idx + 1}: ${item.question}`}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded-md transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add Custom Question Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Add custom quiz question"
            className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4"
          >
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900">
                Add Custom Question
              </h3>
              <p className="text-xs text-slate-600">
                Expand <code className="font-mono">quizQuestions</code> for extra variety before exporting.
              </p>
            </div>

            {formError && (
              <div
                role="alert"
                className="px-3 py-2 text-xs font-medium text-red-800 bg-red-50 border border-red-200 rounded-lg"
              >
                {formError}
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="new-q-text"
                className="block text-xs font-semibold text-slate-700"
              >
                Question
              </label>
              <textarea
                id="new-q-text"
                rows={2}
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="e.g. Which keyword declares a constant in JavaScript?"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="new-q-answer"
                className="block text-xs font-semibold text-slate-700"
              >
                Expected Answer
              </label>
              <input
                id="new-q-answer"
                type="text"
                value={answerText}
                onChange={(e) => setAnswerText(e.target.value)}
                placeholder="e.g. const"
                className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="new-q-hint"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Hint (shown if wrong)
                </label>
                <input
                  id="new-q-hint"
                  type="text"
                  value={hintText}
                  onChange={(e) => setHintText(e.target.value)}
                  placeholder="e.g. Introduced in ES6"
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="new-q-topic"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Topic
                </label>
                <input
                  id="new-q-topic"
                  type="text"
                  value={topicText}
                  onChange={(e) => setTopicText(e.target.value)}
                  placeholder="JavaScript"
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Question</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
