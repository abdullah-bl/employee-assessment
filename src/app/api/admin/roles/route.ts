import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { roles } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { requireAdmin } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  const all = await db.select().from(roles);
  return NextResponse.json(all);
}

export async function PUT(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  const body = await request.json();
  const { id, ...updates } = body;
  if (!id) return NextResponse.json({ error: 'مطلوب رقم الوظيفة' }, { status: 400 });
  const result = await db.update(roles).set(updates).where(eq(roles.id, id)).returning();
  return NextResponse.json(result[0]);
}

export async function DELETE(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'مطلوب رقم الوظيفة' }, { status: 400 });
  await db.delete(roles).where(eq(roles.id, Number(id)));
  return NextResponse.json({ success: true });
}
