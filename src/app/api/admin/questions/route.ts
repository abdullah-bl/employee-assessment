import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { questions } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { requireAdmin } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  const all = await db.select().from(questions).orderBy(questions.orderNum);
  return NextResponse.json(all);
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  const body = await request.json();
  const result = await db.insert(questions).values({
    text: body.text,
    type: body.type,
    category: body.category,
    difficulty: body.difficulty ?? 2,
    options: body.options ?? [],
    scoringWeights: {},
    isActive: true,
    orderNum: body.orderNum ?? 0,
  }).returning();
  return NextResponse.json(result[0]);
}

export async function PUT(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  const body = await request.json();
  const { id, ...updates } = body;
  if (!id) return NextResponse.json({ error: 'مطلوب رقم السؤال' }, { status: 400 });
  const result = await db.update(questions).set(updates).where(eq(questions.id, id)).returning();
  return NextResponse.json(result[0]);
}

export async function DELETE(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'مطلوب رقم السؤال' }, { status: 400 });
  await db.delete(questions).where(eq(questions.id, Number(id)));
  return NextResponse.json({ success: true });
}
