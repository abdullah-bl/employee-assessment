import { getQuestions } from '@/db/questions-loader';

export const CATEGORY_ORDER = ['interest', 'personality', 'cognitive'] as const;

/** Dynamic — recalculates each time (questions.json may change) */
export function getTotalQuestions(): number {
  return getQuestions().length;
}

export function getQuestionsPerCategory(): Record<string, number> {
  const qs = getQuestions();
  const acc: Record<string, number> = {};
  for (const category of CATEGORY_ORDER) {
    acc[category] = qs.filter((q) => q.category === category).length;
  }
  return acc;
}

// Keep static exports for convenience (used by client-side)
export const TOTAL_QUESTIONS = 25; // default; server uses getTotalQuestions() for accuracy

export const QUESTIONS_PER_CATEGORY: Record<string, number> = {
  interest: 10,
  personality: 12,
  cognitive: 3,
};

/** Max positive weight achievable per trait across the question bank */
export function buildTraitMaxScores(): Record<string, number> {
  const qs = getQuestions();
  const maxSum: Record<string, number> = {};

  for (const question of qs) {
    const perQuestionMax: Record<string, number> = {};
    for (const option of question.options) {
      for (const [trait, weight] of Object.entries(option.weights)) {
        const w = weight as number;
        if (w > 0) {
          perQuestionMax[trait] = Math.max(perQuestionMax[trait] ?? 0, w);
        }
      }
    }
    for (const [trait, weight] of Object.entries(perQuestionMax)) {
      maxSum[trait] = (maxSum[trait] ?? 0) + (weight as number);
    }
  }

  return maxSum;
}

export const TRAIT_MAX_SCORES = buildTraitMaxScores();
