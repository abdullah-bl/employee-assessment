import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { results, assessments, employees } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const employeeNumber = searchParams.get('employeeNumber');

  if (!employeeNumber) {
    return NextResponse.json({ error: 'مطلوب رقم الموظف' }, { status: 400 });
  }

  const employee = await db.select().from(employees)
    .where(eq(employees.employeeNumber, employeeNumber)).limit(1);

  if (employee.length === 0) {
    return NextResponse.json({ error: 'الموظف غير موجود' }, { status: 404 });
  }

  const emp = employee[0];

  // Get latest completed assessment
  const latestAssessment = await db.select().from(assessments)
    .where(eq(assessments.employeeId, emp.id))
    .orderBy(desc(assessments.id)).limit(1);

  if (latestAssessment.length === 0 || latestAssessment[0].status !== 'completed') {
    return NextResponse.json({ error: 'لا توجد نتائج' }, { status: 404 });
  }

  const result = await db.select().from(results)
    .where(eq(results.assessmentId, latestAssessment[0].id)).limit(1);

  if (result.length === 0) {
    return NextResponse.json({ error: 'لا توجد نتائج' }, { status: 404 });
  }

  return NextResponse.json({
    ...result[0],
    employeeNumber: emp.employeeNumber,
    employeeName: emp.name,
  });
}
