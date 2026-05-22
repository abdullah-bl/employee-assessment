import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import { db, sqlite } from './index';
import * as schema from './schema';
import { ROLES } from './roles-data';
import { getQuestions } from './questions-loader';

const MIGRATIONS_FOLDER = path.join('drizzle');
const dataDir = process.env.DATA_DIR ?? 'data';
const lockFile = path.join(dataDir, '.db-init.lock');
const LOCK_TIMEOUT_MS = 30_000;

function sleepSync(ms: number) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    // busy wait — sync init runs before the server accepts traffic
  }
}

function isProcessAlive(pid: number) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

function isInitializationComplete() {
  const migrationsTable = sqlite
    .prepare(
      "SELECT name FROM sqlite_master WHERE type='table' AND name='__drizzle_migrations'",
    )
    .get();
  if (!migrationsTable) return false;

  const { count } = sqlite
    .prepare('SELECT COUNT(*) as count FROM __drizzle_migrations')
    .get() as { count: number };
  return count > 0;
}

function removeStaleLock() {
  try {
    const pid = Number.parseInt(fs.readFileSync(lockFile, 'utf8'), 10);
    if (!Number.isFinite(pid) || !isProcessAlive(pid)) {
      fs.unlinkSync(lockFile);
    }
  } catch {
    // lock file missing or unreadable
  }
}

function withInitLock<T>(fn: () => T): T {
  sqlite.pragma('busy_timeout = 10000');
  const deadline = Date.now() + LOCK_TIMEOUT_MS;

  while (Date.now() < deadline) {
    try {
      fs.writeFileSync(lockFile, String(process.pid), { flag: 'wx' });
      try {
        return fn();
      } finally {
        fs.unlinkSync(lockFile);
      }
    } catch (error) {
      if (
        error instanceof Error &&
        'code' in error &&
        error.code === 'EEXIST'
      ) {
        if (isInitializationComplete()) {
          return undefined as T;
        }
        removeStaleLock();
        sleepSync(100);
        continue;
      }
      throw error;
    }
  }

  throw new Error('Database initialization timed out waiting for lock');
}

const REQUIRED_TABLES = [
  'admin_config',
  'answers',
  'assessments',
  'employees',
  'questions',
  'results',
  'roles',
];

function schemaFullyExists() {
  const existing = sqlite
    .prepare("SELECT name FROM sqlite_master WHERE type='table'")
    .all() as Array<{ name: string }>;
  const names = new Set(existing.map((row) => row.name));
  return REQUIRED_TABLES.every((table) => names.has(table));
}

function baselineExistingSchema() {
  if (!schemaFullyExists()) return;

  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS __drizzle_migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      hash text NOT NULL,
      created_at numeric
    )
  `);

  const { count } = sqlite
    .prepare('SELECT COUNT(*) as count FROM __drizzle_migrations')
    .get() as { count: number };
  if (count > 0) return;

  const journal = JSON.parse(
    fs.readFileSync(path.join(MIGRATIONS_FOLDER, 'meta/_journal.json'), 'utf8'),
  ) as {
    entries: Array<{ tag: string; when: number }>;
  };

  const insert = sqlite.prepare(
    'INSERT INTO __drizzle_migrations (hash, created_at) VALUES (?, ?)',
  );

  for (const entry of journal.entries) {
    const sql = fs.readFileSync(
      path.join(MIGRATIONS_FOLDER, `${entry.tag}.sql`),
      'utf8',
    );
    const hash = crypto.createHash('sha256').update(sql).digest('hex');
    insert.run(hash, entry.when);
  }
}

function runMigrations() {
  baselineExistingSchema();
  migrate(db, { migrationsFolder: MIGRATIONS_FOLDER });
}

function seedIfEmpty() {
  const { count } = sqlite.prepare('SELECT COUNT(*) as count FROM roles').get() as {
    count: number;
  };
  if (count > 0) return;

  const roleOrder = [
    'it',
    'admin',
    'finance',
    'hr',
    'procurement',
    'marketing',
    'engineering',
    'legal',
    'training',
    'hse',
    'quality',
    'logistics',
  ];
  const sortedRoles = [...ROLES].sort((a, b) => {
    const ai = roleOrder.indexOf(a.category);
    const bi = roleOrder.indexOf(b.category);
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });

  db.insert(schema.roles).values(
    sortedRoles.map((role) => ({
      name: role.name,
      nameAr: role.nameAr,
      description: role.description,
      category: role.category,
      requiredTraits: role.requiredTraits,
      isActive: true,
    })),
  ).run();

  const qList = getQuestions();
  db.insert(schema.questions).values(
    qList.map((question, index) => ({
      text: question.text,
      type: question.type,
      category: question.category,
      difficulty: question.difficulty,
      options: question.options,
      scoringWeights: {},
      isActive: true,
      orderNum: index,
    })),
  ).run();
}

export function initializeDatabase() {
  withInitLock(() => {
    runMigrations();
    seedIfEmpty();
  });
}
