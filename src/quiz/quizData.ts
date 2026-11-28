export interface QuizQuestion {
  id: string;
  question: string;
  answer: string;
  hint: string;
  topic: string;
}

export interface AnswerEvaluation {
  rawInput: string | null;
  normalizedInput: string;
  expectedNormalized: string;
  isCancelled: boolean;
  isCorrect: boolean;
  feedbackTitle: string;
  feedbackMessage: string;
}

export interface RubricCheckItem {
  id: string;
  criteria: string;
  marks: number;
  detail: string;
  passed: boolean;
}

export const MIN_QUIZ_QUESTIONS = 5;

export const DEFAULT_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    question: 'What does HTML stand for?',
    answer: 'hypertext markup language',
    hint: 'It is the standard markup language used to structure web pages.',
    topic: 'HTML5',
  },
  {
    id: 'q-2',
    question: 'Which JavaScript string method removes extra whitespace from both ends of a string?',
    answer: 'trim',
    hint: 'Used alongside toLowerCase() in this assignment to clean user input.',
    topic: 'JavaScript Strings',
  },
  {
    id: 'q-3',
    question: 'What keyword declares a block-scoped variable whose value can be reassigned in JavaScript?',
    answer: 'let',
    hint: 'It is used to initialize the score counter inside runQuiz().',
    topic: 'JavaScript Basics',
  },
  {
    id: 'q-4',
    question: 'Which CSS property controls the text color of an element?',
    answer: 'color',
    hint: 'A single 5-letter CSS property name (not font-color).',
    topic: 'CSS3',
  },
  {
    id: 'q-5',
    question: 'Which JavaScript browser function displays a dialog box that asks the user for text input?',
    answer: 'prompt',
    hint: 'Used inside the for loop to collect each quiz answer.',
    topic: 'Browser I/O',
  },
  {
    id: 'q-6',
    question: 'What is the index of the first element in a JavaScript array?',
    answer: '0',
    hint: 'JavaScript arrays are zero-indexed.',
    topic: 'Arrays',
  },
  {
    id: 'q-7',
    question: 'Which operator checks both value and data type equality in JavaScript?',
    answer: '===',
    hint: 'Called the strict equality operator (three characters).',
    topic: 'Conditionals',
  },
  {
    id: 'q-8',
    question: 'Which JavaScript method converts all characters in a string to lowercase?',
    answer: 'tolowercase',
    hint: 'Type the method name without parentheses (case does not matter).',
    topic: 'JavaScript Strings',
  },
];

export function normalizeAnswer(input: string | null): string {
  if (input === null) {
    return '';
  }
  return input.toLowerCase().trim();
}

export function evaluateAnswer(
  question: QuizQuestion,
  rawInput: string | null
): AnswerEvaluation {
  const expectedNormalized = normalizeAnswer(question.answer);

  if (rawInput === null) {
    return {
      rawInput: null,
      normalizedInput: '',
      expectedNormalized,
      isCancelled: true,
      isCorrect: false,
      feedbackTitle: 'Skipped',
      feedbackMessage: `No answer entered. The correct answer is "${question.answer}".`,
    };
  }

  const normalizedInput = normalizeAnswer(rawInput);
  const isCorrect = normalizedInput === expectedNormalized;

  if (isCorrect) {
    return {
      rawInput,
      normalizedInput,
      expectedNormalized,
      isCancelled: false,
      isCorrect: true,
      feedbackTitle: 'Correct!',
      feedbackMessage: `Great job! "${question.answer}" is the right answer.`,
    };
  }

  return {
    rawInput,
    normalizedInput,
    expectedNormalized,
    isCancelled: false,
    isCorrect: false,
    feedbackTitle: 'Incorrect',
    feedbackMessage: `Not quite. The correct answer is "${question.answer}". Hint: ${question.hint}`,
  };
}

export function getPerformanceSummary(score: number, total: number): {
  percentage: number;
  label: string;
  message: string;
} {
  if (total <= 0) {
    return {
      percentage: 0,
      label: 'No Questions',
      message: 'Add at least 5 questions before running the quiz.',
    };
  }

  const percentage = Math.round((score / total) * 100);

  if (percentage === 100) {
    return {
      percentage,
      label: 'Perfect Score',
      message: 'Outstanding! You answered every single question accurately.',
    };
  }
  if (percentage >= 75) {
    return {
      percentage,
      label: 'Strong Mastery',
      message: 'Well done! You have a solid grasp of JavaScript and web fundamentals.',
    };
  }
  if (percentage >= 50) {
    return {
      percentage,
      label: 'Good Progress',
      message: 'Nice effort! Review the missed hints and try another round.',
    };
  }
  return {
    percentage,
    label: 'Keep Practicing',
    message: 'Review the core JavaScript concepts and run runQuiz() again to beat your score.',
  };
}

export function validateNewQuestion(input: {
  question: string;
  answer: string;
  hint: string;
  topic: string;
}): { valid: boolean; error: string | null } {
  if (input.question.trim().length < 6) {
    return {
      valid: false,
      error: 'Enter a clear question (at least 6 characters).',
    };
  }
  if (input.answer.trim().length === 0) {
    return {
      valid: false,
      error: 'Enter the expected answer for comparison.',
    };
  }
  return { valid: true, error: null };
}

export function evaluateRubricCompliance(
  questions: QuizQuestion[],
  quizJsSource: string
): RubricCheckItem[] {
  const hasLoopAndConditional =
    /for\s*\(\s*let\s+i\s*=\s*0/.test(quizJsSource) &&
    /if\s*\(/.test(quizJsSource) &&
    /else\s*\{/.test(quizJsSource);

  const hasInputHandling =
    /prompt\s*\(/.test(quizJsSource) &&
    /\.toLowerCase\(\)/.test(quizJsSource) &&
    /\.trim\(\)/.test(quizJsSource);

  const hasScoreTracking =
    /let\s+score\s*=\s*0/.test(quizJsSource) &&
    /score\+\+/.test(quizJsSource) &&
    /alert\s*\(/.test(quizJsSource);

  const hasConsoleExecution =
    /function\s+runQuiz\s*\(\)/.test(quizJsSource) &&
    /console\.log\s*\(/.test(quizJsSource) &&
    /runQuiz\s*\(\s*\)\s*;/.test(quizJsSource);

  const hasStructureAndMinQuestions =
    questions.length >= MIN_QUIZ_QUESTIONS &&
    /const\s+quizQuestions\s*=\s*\[/.test(quizJsSource);

  return [
    {
      id: 'rubric-1',
      criteria: 'Quiz logic using loops and conditionals',
      marks: 1,
      detail: 'Uses a for loop over quizQuestions with if/else evaluation.',
      passed: hasLoopAndConditional,
    },
    {
      id: 'rubric-2',
      criteria: 'Input handling and answer comparison',
      marks: 1,
      detail: 'Collects input via prompt() and normalizes with toLowerCase() and trim().',
      passed: hasInputHandling,
    },
    {
      id: 'rubric-3',
      criteria: 'Score tracking and display',
      marks: 1,
      detail: 'Initializes let score = 0, increments on match, and displays final score via alert().',
      passed: hasScoreTracking,
    },
    {
      id: 'rubric-4',
      criteria: 'Knowledge of browser console',
      marks: 1,
      detail: 'Runs standalone in DevTools Console with clear console.log() trace and auto-start.',
      passed: hasConsoleExecution,
    },
    {
      id: 'rubric-5',
      criteria: 'Overall code readability and structure',
      marks: 1,
      detail: `Organized quizQuestions array (${questions.length} items >= 5 min), runQuiz() function, and README.md.`,
      passed: hasStructureAndMinQuestions,
    },
  ];
}
