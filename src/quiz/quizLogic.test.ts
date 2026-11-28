import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_QUIZ_QUESTIONS,
  MIN_QUIZ_QUESTIONS,
  evaluateAnswer,
  evaluateRubricCompliance,
  getPerformanceSummary,
  normalizeAnswer,
  validateNewQuestion,
} from './quizData';
import {
  DEFAULT_QUIZ_REPO_CONFIG,
  generateQuizJs,
  generateQuizPushScript,
  generateQuizReadme,
} from './quizRepoGenerator';

test('normalizeAnswer trims extra spaces, lowercases text, and handles null cancel', () => {
  assert.equal(normalizeAnswer('  HyperText Markup Language  '), 'hypertext markup language');
  assert.equal(normalizeAnswer('  LET\t'), 'let');
  assert.equal(normalizeAnswer(null), '');
});

test('evaluateAnswer grades case/whitespace variants accurately and handles cancel', () => {
  const q1 = DEFAULT_QUIZ_QUESTIONS[0];
  const pass = evaluateAnswer(q1, '  HYPERTEXT MARKUP LANGUAGE  ');
  assert.equal(pass.isCorrect, true);
  assert.equal(pass.isCancelled, false);
  assert.equal(pass.feedbackTitle, 'Correct!');

  const fail = evaluateAnswer(q1, 'Cascading Style Sheets');
  assert.equal(fail.isCorrect, false);
  assert.equal(fail.isCancelled, false);
  assert.match(fail.feedbackMessage, /hypertext markup language/i);

  const cancelled = evaluateAnswer(q1, null);
  assert.equal(cancelled.isCancelled, true);
  assert.equal(cancelled.isCorrect, false);
});

test('getPerformanceSummary returns accurate percentage and tier messages', () => {
  assert.equal(getPerformanceSummary(8, 8).percentage, 100);
  assert.equal(getPerformanceSummary(8, 8).label, 'Perfect Score');
  assert.equal(getPerformanceSummary(6, 8).label, 'Strong Mastery');
  assert.equal(getPerformanceSummary(4, 8).label, 'Good Progress');
  assert.equal(getPerformanceSummary(2, 8).label, 'Keep Practicing');
});

test('validateNewQuestion rejects blank fields and accepts valid questions', () => {
  assert.equal(
    validateNewQuestion({ question: 'Short', answer: 'yes', hint: '', topic: 'JS' }).valid,
    false
  );
  assert.equal(
    validateNewQuestion({ question: 'What is a closure in JS?', answer: '   ', hint: '', topic: 'JS' })
      .valid,
    false
  );
  assert.equal(
    validateNewQuestion({
      question: 'Which keyword declares a constant in JavaScript?',
      answer: 'const',
      hint: 'Introduced in ES6',
      topic: 'JS',
    }).valid,
    true
  );
});

test('generated quiz.js is syntactically valid JS and passes all 5 rubric checks', () => {
  assert.ok(DEFAULT_QUIZ_QUESTIONS.length >= MIN_QUIZ_QUESTIONS);

  const jsCode = generateQuizJs(DEFAULT_QUIZ_QUESTIONS, DEFAULT_QUIZ_REPO_CONFIG);
  // Compile check without executing prompt/alert
  assert.doesNotThrow(() => {
    new Function(jsCode);
  });

  const rubric = evaluateRubricCompliance(DEFAULT_QUIZ_QUESTIONS, jsCode);
  assert.equal(rubric.length, 5);
  for (const item of rubric) {
    assert.equal(item.passed, true, `Rubric failed: ${item.criteria}`);
  }

  // Execute generated quiz.js in a sandboxed mock browser environment
  const alerts: string[] = [];
  let promptCalls = 0;
  const mockPrompt = () => {
    const idx = promptCalls++;
    if (idx === 0) return '  HYPERTEXT MARKUP LANGUAGE ';
    if (idx === 1) return 'trim';
    return 'wrong answer';
  };
  const mockAlert = (msg: string) => {
    alerts.push(String(msg));
  };
  const mockConfirm = () => false;
  const store = new Map<string, string>();
  const mockLocalStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => store.set(k, v),
  };
  const mockConsole = { log: () => {} };

  const runner = new Function(
    'prompt',
    'alert',
    'confirm',
    'localStorage',
    'console',
    jsCode
  );
  runner(mockPrompt, mockAlert, mockConfirm, mockLocalStorage, mockConsole);

  assert.equal(promptCalls, DEFAULT_QUIZ_QUESTIONS.length);
  // 1 feedback alert per question + 1 final score alert
  assert.equal(alerts.length, DEFAULT_QUIZ_QUESTIONS.length + 1);
  assert.match(alerts[0], /^Correct!/);
  assert.match(alerts[1], /^Correct!/);
  assert.match(alerts[2], /^Incorrect!/);
  assert.match(alerts[alerts.length - 1], /Final Score: 2 \/ 8/);
  assert.equal(store.get('prompt_quizzer_high_score'), '2');
});

test('generated README.md and push script target erby079/web-dev-lab-assignment-4', () => {
  const readme = generateQuizReadme(DEFAULT_QUIZ_QUESTIONS, DEFAULT_QUIZ_REPO_CONFIG);
  assert.match(readme, /Bablu Kumar/);
  assert.match(readme, /2601730322/);
  assert.match(readme, /https:\/\/github\.com\/erby079\/web-dev-lab-assignment-4/);

  const script = generateQuizPushScript(DEFAULT_QUIZ_QUESTIONS, DEFAULT_QUIZ_REPO_CONFIG);
  assert.match(script, /https:\/\/github\.com\/erby079\/web-dev-lab-assignment-4\.git/);
  assert.match(script, /quiz\.js/);
  assert.match(script, /README\.md/);
});
