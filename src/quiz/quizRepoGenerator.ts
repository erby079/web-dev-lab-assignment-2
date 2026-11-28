import JSZip from 'jszip';
import type { QuizQuestion } from './quizData';

export interface QuizRepoConfig {
  studentName: string;
  rollNumber: string;
  university: string;
  githubUsername: string;
  repoName: string;
}

export const DEFAULT_QUIZ_REPO_CONFIG: QuizRepoConfig = {
  studentName: 'Bablu Kumar',
  rollNumber: '2601730322',
  university: 'K.R. Mangalam University',
  githubUsername: 'erby079',
  repoName: 'web-dev-lab-assignment-4',
};

export interface QuizRepoFile {
  path: string;
  language: 'javascript' | 'markdown';
  content: string;
}

function escapeJsString(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\n/g, '\\n');
}

export function generateQuizJs(
  questions: QuizQuestion[],
  config: QuizRepoConfig
): string {
  const questionBlocks = questions
    .map(
      (item) => `  {
    question: "${escapeJsString(item.question)}",
    answer: "${escapeJsString(item.answer.toLowerCase().trim())}",
    hint: "${escapeJsString(item.hint)}"
  }`
    )
    .join(',\n');

  return `/**
 * Web Dev I - Lab Assignment 4: Prompt Quizzer - A Quiz Game
 * Student: ${config.studentName} | Roll No: ${config.rollNumber}
 * Institution: ${config.university}
 * Repository: https://github.com/${config.githubUsername}/${config.repoName}
 *
 * How to run:
 * 1. Open any browser tab and launch Developer Tools (F12 or Ctrl+Shift+I / Cmd+Option+I).
 * 2. Switch to the "Console" tab.
 * 3. Paste this entire file into the console and press Enter.
 */

// 1. Quiz Questions Array (each item has a question, answer, and helpful hint)
const quizQuestions = [
${questionBlocks}
];

const HIGH_SCORE_STORAGE_KEY = "prompt_quizzer_high_score";

// Helper to safely read previous best score from localStorage
function getStoredHighScore() {
  try {
    const saved = localStorage.getItem(HIGH_SCORE_STORAGE_KEY);
    return saved ? parseInt(saved, 10) || 0 : 0;
  } catch (error) {
    return 0;
  }
}

// Helper to safely persist high score to localStorage
function saveHighScore(newScore) {
  try {
    localStorage.setItem(HIGH_SCORE_STORAGE_KEY, String(newScore));
  } catch (error) {
    // Ignore storage restriction errors in restricted console contexts
  }
}

// Helper to generate a score-based closing remark
function getScoreMessage(score, total) {
  const percentage = Math.round((score / total) * 100);
  if (percentage === 100) {
    return "Perfect score! Outstanding mastery of the fundamentals.";
  }
  if (percentage >= 75) {
    return "Great work! You have a strong understanding of web development.";
  }
  if (percentage >= 50) {
    return "Good effort! Review the missed questions and try again.";
  }
  return "Keep practicing! Re-run runQuiz() anytime to improve your score.";
}

// 2. Function to Run the Quiz
function runQuiz() {
  // 3. Score Initialization
  let score = 0;
  const totalQuestions = quizQuestions.length;

  console.log("=== Prompt Quizzer Started (" + totalQuestions + " Questions) ===");

  // 4. Loop Through Questions
  for (let i = 0; i < totalQuestions; i++) {
    const currentItem = quizQuestions[i];

    // 5. Prompt for User Input
    const userResponse = prompt(
      "Question " + (i + 1) + " of " + totalQuestions + ":\\n" + currentItem.question
    );

    // Handle Cancel button gracefully without throwing an error
    if (userResponse === null) {
      alert(
        "Question skipped.\\nCorrect answer: " + currentItem.answer
      );
      console.log("Q" + (i + 1) + ": Skipped (Correct: " + currentItem.answer + ")");
      continue;
    }

    // 6. Normalize the Input using toLowerCase() and trim()
    const normalizedInput = userResponse.toLowerCase().trim();
    const expectedAnswer = currentItem.answer.toLowerCase().trim();

    // 7. Check the Answer & 8. Provide Immediate Feedback
    if (normalizedInput === expectedAnswer) {
      score++;
      alert("Correct! Great job.\\nCurrent Score: " + score + " / " + (i + 1));
      console.log("Q" + (i + 1) + ": Correct (" + normalizedInput + ")");
    } else {
      alert(
        "Incorrect!\\nThe correct answer is: " +
          currentItem.answer +
          "\\nHint: " +
          currentItem.hint
      );
      console.log(
        "Q" +
          (i + 1) +
          ': Incorrect (You entered: "' +
          userResponse +
          '", Expected: "' +
          currentItem.answer +
          '")'
      );
    }
  }

  // Update high score in localStorage
  const previousBest = getStoredHighScore();
  const updatedBest = score > previousBest ? score : previousBest;
  if (score > previousBest) {
    saveHighScore(updatedBest);
  }

  // 9. Display the Final Score
  const remark = getScoreMessage(score, totalQuestions);
  const finalSummary =
    "Quiz Completed!\\n" +
    "Final Score: " +
    score +
    " / " +
    totalQuestions +
    "\\n" +
    "Best Score: " +
    updatedBest +
    " / " +
    totalQuestions +
    "\\n\\n" +
    remark;

  alert(finalSummary);
  console.log("=== Final Score: " + score + " / " + totalQuestions + " (Best: " + updatedBest + ") ===");

  // Optional restart prompt
  if (confirm("Would you like to play Prompt Quizzer again?")) {
    runQuiz();
  }
}

// 10. Start the quiz automatically when pasted into the browser console
runQuiz();
`;
}

export function generateQuizReadme(
  questions: QuizQuestion[],
  config: QuizRepoConfig
): string {
  const questionRows = questions
    .map(
      (q, index) =>
        `| ${index + 1} | ${q.question.replace(/\|/g, '\\|')} | \`${q.answer.replace(/\|/g, '\\|')}\` |`
    )
    .join('\n');

  return `# Prompt Quizzer — Web Dev I Lab Assignment 4

A standalone JavaScript quiz game designed to execute directly inside the browser developer console using \`prompt()\`, \`alert()\`, arrays, loops, conditionals, string normalization, and score tracking.

## Student Details

- **Name:** ${config.studentName}
- **Roll Number:** ${config.rollNumber}
- **University:** ${config.university}
- **Repository:** https://github.com/${config.githubUsername}/${config.repoName}

## Project Structure

\`\`\`text
${config.repoName}/
├── quiz.js       # Complete browser-console JavaScript quiz game
└── README.md     # Documentation, execution steps, and rubric checklist
\`\`\`

## Features Implemented

1. **Structured \`quizQuestions\` Array**: Stores ${questions.length} predefined question-and-answer objects (exceeding the minimum 5-question requirement), each with a helpful hint.
2. **Modular \`runQuiz()\` Function**: Encapsulates initialization, iteration, input handling, scoring, and replay logic cleanly.
3. **Loop & Conditional Flow**: Uses a \`for\` loop to present questions sequentially and \`if / else\` statements to verify answers.
4. **Input Normalization**: Processes every answer with \`.toLowerCase().trim()\` so uppercase letters or accidental leading/trailing spaces are graded fairly, and handles \`Cancel\` clicks gracefully.
5. **Immediate Feedback & Final Score**: Displays an \`alert()\` right after every answer (confirming correct answers or revealing the right answer + hint) and shows the final score out of ${questions.length} at the end.
6. **Enhancements Included**: Saves the highest score in \`localStorage\`, logs a clean execution summary in the console, and offers an optional restart via \`confirm()\`.

## How to Run in the Browser Console

1. Open Google Chrome, Microsoft Edge, or Mozilla Firefox.
2. Press **F12** (Windows/Linux) or **Cmd + Option + I** (macOS) to open Developer Tools.
3. Click the **Console** tab.
4. Copy the entire contents of \`quiz.js\`, paste it into the console, and press **Enter**.
5. Answer each \`prompt()\` dialog, review the immediate \`alert()\` feedback, and view your final score at the end.

## Included Quiz Questions (${questions.length})

| # | Question | Expected Answer |
| - | -------- | --------------- |
${questionRows}

## Performance Metrics Checklist (5 / 5 Marks)

| Criteria | Marks | Implementation |
| -------- | ----- | -------------- |
| Quiz logic using loops and conditionals | 1 | \`for\` loop over \`quizQuestions\` with \`if / else\` checks |
| Input handling and answer comparison | 1 | \`prompt()\` input cleaned via \`.toLowerCase().trim()\` |
| Score tracking and display | 1 | \`let score = 0\`, \`score++\`, and final \`alert()\` summary |
| Knowledge of browser console | 1 | Runs directly in DevTools Console with \`console.log()\` trace |
| Overall code readability and structure | 1 | Clean comments, helper functions, \`quiz.js\`, and \`README.md\` |
`;
}

export function getQuizRepoFiles(
  questions: QuizQuestion[],
  config: QuizRepoConfig
): QuizRepoFile[] {
  return [
    {
      path: 'quiz.js',
      language: 'javascript',
      content: generateQuizJs(questions, config),
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: generateQuizReadme(questions, config),
    },
  ];
}

function toBase64Utf8(content: string): string {
  const bytes = new TextEncoder().encode(content);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function generateQuizPushScript(
  questions: QuizQuestion[],
  config: QuizRepoConfig
): string {
  const files = getQuizRepoFiles(questions, config);
  const repoUrl = `https://github.com/${config.githubUsername}/${config.repoName}.git`;

  const writeCommands = files
    .map((file) => {
      const encoded = toBase64Utf8(file.content);
      return `printf '%s' '${encoded}' | base64 --decode > "${file.path}"`;
    })
    .join('\n');

  return `#!/usr/bin/env bash
set -euo pipefail

# Web Dev I Lab Assignment 4 - Prompt Quizzer GitHub Push Script
# Target Repository: https://github.com/${config.githubUsername}/${config.repoName}

REPO_DIR="${config.repoName}"
REMOTE_URL="${repoUrl}"

echo "Creating project directory: $REPO_DIR"
mkdir -p "$REPO_DIR"
cd "$REPO_DIR"

if [ ! -d ".git" ]; then
  git init -b main
fi

echo "Writing quiz.js and README.md..."
${writeCommands}

git add quiz.js
git commit -m "feat: implement Prompt Quizzer browser console game in quiz.js" --allow-empty

git add README.md
git commit -m "docs: add Lab Assignment 4 README with console instructions and rubric" --allow-empty

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REMOTE_URL"
else
  git remote add origin "$REMOTE_URL"
fi

echo "Pushing to $REMOTE_URL..."
if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  gh repo view "${config.githubUsername}/${config.repoName}" >/dev/null 2>&1 || \\
    gh repo create "${config.githubUsername}/${config.repoName}" --public --source=. --remote=origin
fi

git push -u origin main
echo "Done! Verify your repository at: https://github.com/${config.githubUsername}/${config.repoName}"
`;
}

export async function downloadQuizRepoZip(
  questions: QuizQuestion[],
  config: QuizRepoConfig
): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder(config.repoName);
  const files = getQuizRepoFiles(questions, config);

  for (const file of files) {
    if (folder) {
      folder.file(file.path, file.content);
    } else {
      zip.file(file.path, file.content);
    }
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${config.repoName}.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
