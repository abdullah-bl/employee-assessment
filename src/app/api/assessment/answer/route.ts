import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { answers, assessments, questions, results } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { getNextQuestion } from '@/lib/adaptive';
import { calculateResults } from '@/lib/scoring';
import { TOTAL_QUESTIONS } from '@/lib/assessment-config';

export async function POST(request: NextRequest) {
  const { assessmentId, questionId, selectedOption, responseTimeMs } = await request.json();

  if (!assessmentId || questionId === undefined || selectedOption === undefined) {
    return NextResponse.json({ error: 'بيانات ناقصة' }, { status: 400 });
  }

  // Save answer
  await db.insert(answers).values({
    assessmentId,
    questionId,
    selectedOption,
    responseTimeMs: responseTimeMs ?? 0,
  });

  // Get current question category
  const currentQ = await db.select().from(questions).where(eq(questions.id, questionId)).limit(1);
  const category = currentQ[0]?.category ?? null;

  // Count answered
  const answered = await db.select().from(answers).where(eq(answers.assessmentId, assessmentId));
  const answeredCount = answered.length;

  // Helper to complete assessment
  const completeAssessment = async () => {
    await db.update(assessments)
      .set({ status: 'completed', completedAt: new Date() })
      .where(eq(assessments.id, assessmentId));

    const result = await calculateResults(assessmentId);

    await db.insert(results).values({
      assessmentId,
      roleScores: result.roleScores,
      recommendedRole: result.recommendedRole,
      fitPercentage: result.fitPercentage,
      credibilityScore: result.credibilityScore,
      strengths: result.strengths,
      developmentAreas: result.developmentAreas,
    });

    return result;
  };

  // Check if done
  if (answeredCount >= TOTAL_QUESTIONS) {
    const result = await completeAssessment();
    return NextResponse.json({ completed: true, result });
  }

  // Get next question
  const nextQuestion = await getNextQuestion(assessmentId, category, selectedOption);

  if (!nextQuestion) {
    const result = await completeAssessment();
    return NextResponse.json({ completed: true, result });
  }

  return NextResponse.json({
    nextQuestion,
    progress: { current: answeredCount, total: TOTAL_QUESTIONS },
  });
}
