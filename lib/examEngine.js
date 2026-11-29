import { OS_QUESTION_BANK } from "@/data/os/questionBank";

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shuffleQuestionOptions(question) {
  const indexedOptions = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex,
  }));
  const shuffled = shuffleArray(indexedOptions);
  return {
    ...question,
    options: shuffled.map((o) => o.text),
    correctIndex: shuffled.findIndex((o) => o.isCorrect),
  };
}

/**
 * Generates a fresh 6-question exam attempt from the OS question bank:
 * - No duplicate questions within an exam
 * - Balanced difficulty mix: 2 easy, 2 medium, 2 hard (with fallback if pool shifts)
 * - Broad module diversity (prefers picking from 6 distinct modules)
 * - Shuffles answer options while preserving correctIndex
 * - Avoids repeating the exact same 6-question set signature as the previous attempt
 */
export function generateExamQuestions(previousSignature = null) {
  const targetDifficulties = ["easy", "easy", "medium", "medium", "hard", "hard"];

  for (let attempt = 0; attempt < 15; attempt += 1) {
    const selected = [];
    const usedIds = new Set();
    const usedModules = new Set();

    for (const diff of targetDifficulties) {
      const candidates = shuffleArray(
        OS_QUESTION_BANK.filter(
          (q) => q.difficulty === diff && !usedIds.has(q.id)
        )
      );

      // Prefer a question from a module not yet represented in this exam
      const diversePick = candidates.find((q) => !usedModules.has(q.moduleId));
      const chosen = diversePick || candidates[0];

      if (chosen) {
        selected.push(chosen);
        usedIds.add(chosen.id);
        usedModules.add(chosen.moduleId);
      }
    }

    // Safety fill if fewer than 6
    if (selected.length < 6) {
      const remaining = shuffleArray(
        OS_QUESTION_BANK.filter((q) => !usedIds.has(q.id))
      );
      for (const q of remaining) {
        if (selected.length >= 6) break;
        selected.push(q);
        usedIds.add(q.id);
      }
    }

    const ordered = shuffleArray(selected);
    const signature = ordered
      .map((q) => q.id)
      .sort()
      .join(",");

    if (!previousSignature || signature !== previousSignature) {
      return {
        signature,
        questions: ordered.map(shuffleQuestionOptions),
      };
    }
  }

  // Fallback return if 15 attempts matched previous signature (extremely unlikely with 66 questions)
  const fallback = shuffleArray(OS_QUESTION_BANK).slice(0, 6);
  return {
    signature: fallback
      .map((q) => q.id)
      .sort()
      .join(","),
    questions: fallback.map(shuffleQuestionOptions),
  };
}
