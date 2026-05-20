import { NextResponse } from 'next/server';
import { initAdminKey } from '@/lib/auth';

export async function POST() {
  const key = await initAdminKey();
  if (!key) {
    return NextResponse.json({ success: false, message: 'تم تهيئة النظام مسبقاً' }, { status: 400 });
  }
  return NextResponse.json({ success: true, key });
}
