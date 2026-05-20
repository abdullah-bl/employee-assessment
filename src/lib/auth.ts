import { db } from '@/db';
import { adminConfig } from '@/db/schema';
import { eq } from 'drizzle-orm';
import * as crypto from 'crypto';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

export async function initAdminKey(): Promise<string | null> {
  const existing = await db.select().from(adminConfig).limit(1);
  if (existing.length > 0) {
    return null;
  }

  const key = crypto.randomBytes(16).toString('hex'); // 32-char hex
  await db.insert(adminConfig).values({ accessKey: key });
  return key;
}

export async function verifyAdminKey(key: string): Promise<boolean> {
  const rows = await db.select().from(adminConfig).where(eq(adminConfig.accessKey, key));
  return rows.length > 0;
}

export async function getAdminKey(request?: NextRequest): Promise<string | null> {
  // Try cookie first
  const cookieStore = await cookies();
  const cookieKey = cookieStore.get('admin_key')?.value;
  if (cookieKey) return cookieKey;

  // Fall back to Authorization header
  if (request) {
    const authHeader = request.headers.get('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      return authHeader.slice(7);
    }
    // Also check x-admin-key header
    const headerKey = request.headers.get('x-admin-key');
    if (headerKey) return headerKey;
  }

  return null;
}

export async function requireAdmin(request: NextRequest): Promise<{ authorized: boolean; key?: string }> {
  const key = await getAdminKey(request);
  if (!key) return { authorized: false };
  const valid = await verifyAdminKey(key);
  return { authorized: valid, key: valid ? key : undefined };
}
