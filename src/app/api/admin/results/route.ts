import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { results, assessments, employees } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';
import { requireAdmin } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });

  const allResults = await db
    .select({
      id: results.id,
      roleScores: results.roleScores,
      recommendedRole: results.recommendedRole,
      fitPercentage: results.fitPercentage,
      credibilityScore: results.credibilityScore,
      strengths: results.strengths,
      developmentAreas: results.developmentAreas,
      createdAt: results.createdAt,
      employeeNumber: employees.employeeNumber,
      employeeName: employees.name,
    })
    .from(results)
    .innerJoin(assessments, eq(results.assessmentId, assessments.id))
    .innerJoin(employees, eq(assessments.employeeId, employees.id))
    .orderBy(desc(results.createdAt));

  return NextResponse.json(allResults);
}
