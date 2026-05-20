import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { employees, assessments, answers } from '@/db/schema';
import { eq, and, desc } from 'drizzle-orm';
import { getFirstQuestion } from '@/lib/adaptive';
import { TOTAL_QUESTIONS } from '@/lib/assessment-config';

export async function POST(request: NextRequest) {
  const { employeeNumber } = await request.json();
  if (!employeeNumber) {
    return NextResponse.json({ error: 'مطلوب رقم الموظف' }, { status: 400 });
  }

  // Find or create employee
  let employee = await db.select().from(employees).where(eq(employees.employeeNumber, employeeNumber)).limit(1);
  if (employee.length === 0) {
    employee = await db.insert(employees).values({ employeeNumber }).returning();
  }
  const emp = employee[0];

  // Check for in-progress assessment
  const inProgress = await db.select().from(assessments)
    .where(and(eq(assessments.employeeId, emp.id), eq(assessments.status, 'in_progress')))
    .limit(1);

  if (inProgress.length > 0) {
    const assessment = inProgress[0];
    const answered = await db.select().from(answers).where(eq(answers.assessmentId, assessment.id));
    const firstQ = await getFirstQuestion();
    return NextResponse.json({
      assessmentId: assessment.id,
      question: firstQ,
      progress: { current: answered.length, total: TOTAL_QUESTIONS },
      resumed: true,
    });
  }

  // Check for completed assessment - return latest result
  const completed = await db.select().from(assessments)
    .where(and(eq(assessments.employeeId, emp.id), eq(assessments.status, 'completed')))
    .orderBy(desc(assessments.id)).limit(1);

  // Create new assessment
  const newAssessment = await db.insert(assessments).values({ employeeId: emp.id }).returning();
  const firstQuestion = await getFirstQuestion();

  return NextResponse.json({
    assessmentId: newAssessment[0].id,
    question: firstQuestion,
    progress: { current: 0, total: TOTAL_QUESTIONS },
    resumed: false,
    hasPreviousResult: completed.length > 0,
  });
}
