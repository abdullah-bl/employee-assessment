import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminKey } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  const { key } = await request.json();
  if (!key) {
    return NextResponse.json({ success: false, message: 'مطلوب مفتاح الدخول' }, { status: 400 });
  }
  const valid = await verifyAdminKey(key);
  if (!valid) {
    return NextResponse.json({ success: false, message: 'مفتاح الدخول غير صحيح' }, { status: 401 });
  }
  const cookieStore = await cookies();
  cookieStore.set('admin_key', key, { httpOnly: true, maxAge: 60 * 60 * 24 * 7, path: '/' });
  return NextResponse.json({ success: true });
}
