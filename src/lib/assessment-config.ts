import { QUESTIONS } from '@/db/questions-data';

export const CATEGORY_ORDER = ['interest', 'personality', 'cognitive'] as const;

export const TOTAL_QUESTIONS = QUESTIONS.length;

export const QUESTIONS_PER_CATEGORY: Record<string, number> = CATEGORY_ORDER.reduce(
  (acc, category) => {
    acc[category] = QUESTIONS.filter((q) => q.category === category).length;
    return acc;
  },
  {} as Record<string, number>,
);

/** Max positive weight achievable per trait across the question bank */
export function buildTraitMaxScores(): Record<string, number> {
  const maxSum: Record<string, number> = {};

  for (const question of QUESTIONS) {
    const perQuestionMax: Record<string, number> = {};
    for (const option of question.options) {
      for (const [trait, weight] of Object.entries(option.weights)) {
        if (weight > 0) {
          perQuestionMax[trait] = Math.max(perQuestionMax[trait] ?? 0, weight);
        }
      }
    }
    for (const [trait, weight] of Object.entries(perQuestionMax)) {
      maxSum[trait] = (maxSum[trait] ?? 0) + weight;
    }
  }

  return maxSum;
}

export const TRAIT_MAX_SCORES = buildTraitMaxScores();
