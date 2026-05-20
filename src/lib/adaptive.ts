import { db } from '@/db';
import { answers, questions } from '@/db/schema';
import { eq, and, asc } from 'drizzle-orm';
import { CATEGORY_ORDER, QUESTIONS_PER_CATEGORY, TOTAL_QUESTIONS } from '@/lib/assessment-config';

const CATEGORY_SEQUENCE: string[] = [...CATEGORY_ORDER];

interface Question {
  id: number;
  text: string;
  type: string;
  category: string;
  difficulty: number;
  options: unknown;
  scoringWeights: unknown;
  nextQuestionMap: unknown;
  isActive: boolean;
  orderNum: number;
}

export async function getNextQuestion(
  assessmentId: number,
  currentCategoryId: string | null,
  previousAnswer: number | null
): Promise<Question | null> {
  // Fetch all answered questions for this assessment
  const answered = await db
    .select({ questionId: answers.questionId })
    .from(answers)
    .where(eq(answers.assessmentId, assessmentId));

  const answeredIds = new Set(answered.map((a) => a.questionId));
  const answeredCount = answeredIds.size;

  // Assessment complete check
  if (answeredCount >= TOTAL_QUESTIONS) {
    return null;
  }

  // Fetch all active questions
  const allQuestions = await db
    .select()
    .from(questions)
    .where(eq(questions.isActive, true));

  // Group by category
  const byCategory: Record<string, Question[]> = {};
  for (const q of allQuestions) {
    if (!byCategory[q.category]) byCategory[q.category] = [];
    byCategory[q.category].push(q);
  }

  // Determine current category
  let targetCategory: string;
  let categoryQuestionCount = 0;

  if (!currentCategoryId) {
    targetCategory = CATEGORY_SEQUENCE[0];
  } else {
    // Count answered questions in current category
    const currentCatQuestions = (byCategory[currentCategoryId] || []).map((q) => q.id);
    categoryQuestionCount = currentCatQuestions.filter((id) => answeredIds.has(id)).length;

    if (categoryQuestionCount >= (QUESTIONS_PER_CATEGORY[currentCategoryId] ?? TOTAL_QUESTIONS)) {
      // Move to next category
      const currentIdx = CATEGORY_SEQUENCE.indexOf(currentCategoryId);
      const nextIdx = currentIdx + 1;
      if (nextIdx >= CATEGORY_SEQUENCE.length) {
        return null; // All categories done
      }
      targetCategory = CATEGORY_SEQUENCE[nextIdx];
    } else {
      targetCategory = currentCategoryId;
    }
  }

  // Get unanswered questions in target category
  const categoryQuestions = (byCategory[targetCategory] || [])
    .filter((q) => !answeredIds.has(q.id))
    .sort((a, b) => a.orderNum - b.orderNum);

  if (categoryQuestions.length === 0) {
    // No more questions in this category, try next
    const currentIdx = CATEGORY_SEQUENCE.indexOf(targetCategory);
    for (let i = currentIdx + 1; i < CATEGORY_SEQUENCE.length; i++) {
      const nextCatQuestions = (byCategory[CATEGORY_SEQUENCE[i]] || [])
        .filter((q) => !answeredIds.has(q.id))
        .sort((a, b) => a.orderNum - b.orderNum);
      if (nextCatQuestions.length > 0) {
        return nextCatQuestions[0];
      }
    }
    return null; // No more questions at all
  }

  // Difficulty branching based on previous answer
  if (previousAnswer !== null && categoryQuestions.length > 1) {
    // previousAnswer is the selectedOption index (0-based)
    // Option 0 or first half = positive/strong → harder question
    // Last option or second half = weaker → easier question
    const lastQuestion = await getLastQuestionForAssessment(assessmentId);
    if (lastQuestion) {
      const options = (lastQuestion.options ?? []) as Array<{ text: string; weights: Record<string, number> }>;
      const selected = options[previousAnswer];
      if (selected) {
        const weightValues = Object.values(selected.weights);
        const avgWeight = weightValues.reduce((s, w) => s + w, 0) / weightValues.length;

        // Sort by difficulty and pick based on answer quality
        const sorted = [...categoryQuestions].sort((a, b) => a.difficulty - b.difficulty);

        if (avgWeight > 0) {
          // Strong answer → harder question
          const harderQ = sorted.find((q) => q.difficulty > lastQuestion.difficulty);
          if (harderQ) return harderQ;
        } else if (avgWeight < 0) {
          // Weak answer → easier question
          const easierQ = sorted.find((q) => q.difficulty < lastQuestion.difficulty);
          if (easierQ) return easierQ;
        }
      }
    }
  }

  // Default: return first unanswered question by order
  return categoryQuestions[0];
}

async function getLastQuestionForAssessment(assessmentId: number): Promise<Question | null> {
  const lastAnswer = await db
    .select()
    .from(answers)
    .where(eq(answers.assessmentId, assessmentId))
    .orderBy(asc(answers.id))
    .limit(1);

  // Get the last answered question (most recent)
  const allAnswers = await db
    .select()
    .from(answers)
    .where(eq(answers.assessmentId, assessmentId));

  if (allAnswers.length === 0) return null;

  const last = allAnswers[allAnswers.length - 1];
  const questionRows = await db
    .select()
    .from(questions)
    .where(eq(questions.id, last.questionId))
    .limit(1);

  return questionRows[0] ?? null;
}

export async function getFirstQuestion(): Promise<Question | null> {
  const questionRows = await db
    .select()
    .from(questions)
    .where(and(eq(questions.isActive, true), eq(questions.category, 'interest'), eq(questions.difficulty, 2)))
    .orderBy(asc(questions.orderNum))
    .limit(1);

  if (questionRows.length > 0) return questionRows[0];

  // Fallback: any active interest question
  const fallback = await db
    .select()
    .from(questions)
    .where(and(eq(questions.isActive, true), eq(questions.category, 'interest')))
    .orderBy(asc(questions.orderNum))
    .limit(1);

  return fallback[0] ?? null;
}
