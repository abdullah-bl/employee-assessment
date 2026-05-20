import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from './schema';
import { ROLES } from './roles-data';
import { QUESTIONS } from './questions-data';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data.db');
const sqlite = new Database(dbPath);
const db = drizzle(sqlite);

async function seed() {
  console.log('🌱 Starting seed...');

  // Clear existing data
  await db.delete(schema.results);
  await db.delete(schema.answers);
  await db.delete(schema.assessments);
  await db.delete(schema.questions);
  await db.delete(schema.roles);
  await db.delete(schema.employees);
  console.log('🧹 Cleared existing data');

  // Insert roles
  console.log(`📋 Inserting ${ROLES.length} roles...`);
  const roleOrder = ['it', 'admin', 'finance', 'hr', 'procurement', 'marketing', 'engineering', 'legal', 'training', 'hse', 'quality', 'logistics'];
  const sortedRoles = [...ROLES].sort((a, b) => {
    const ai = roleOrder.indexOf(a.category);
    const bi = roleOrder.indexOf(b.category);
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });
  await db.insert(schema.roles).values(sortedRoles.map((r, i) => ({
    name: r.name,
    nameAr: r.nameAr,
    description: r.description,
    category: r.category,
    requiredTraits: r.requiredTraits,
    isActive: true,
  })));
  console.log('✅ Roles inserted');

  // Insert questions
  console.log(`❓ Inserting ${QUESTIONS.length} questions...`);
  await db.insert(schema.questions).values(QUESTIONS.map((q, i) => ({
    text: q.text,
    type: q.type,
    category: q.category,
    difficulty: q.difficulty,
    options: q.options,
    scoringWeights: {},
    isActive: true,
    orderNum: i,
  })));
  console.log('✅ Questions inserted');

  console.log(`\n🎉 Seed complete: ${sortedRoles.length} roles, ${QUESTIONS.length} questions\n`);
}

seed().then(() => process.exit(0)).catch(err => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
