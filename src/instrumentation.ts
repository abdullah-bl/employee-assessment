const globalForDb = globalThis as typeof globalThis & {
  __dbInitialized?: boolean;
};

export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs' || globalForDb.__dbInitialized) {
    return;
  }

  globalForDb.__dbInitialized = true;
  const { initializeDatabase } = await import('@/db/setup');
  initializeDatabase();
}
