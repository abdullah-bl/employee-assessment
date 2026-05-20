import { QUESTIONS } from '../src/db/questions-data';
import { ROLES } from '../src/db/roles-data';
import { TRAIT_MAX_SCORES } from '../src/lib/assessment-config';

const ALLOWED = new Set([
  'accuracy', 'adaptability', 'agreeableness', 'analytical', 'communication', 'compliance',
  'coordination', 'creativity', 'critical', 'curiosity', 'decisiveness', 'detail', 'discipline',
  'empathy', 'extraversion', 'independence', 'integrity', 'investigation', 'leadership', 'logical',
  'mathematical', 'methodical', 'negotiation', 'openness', 'organization', 'patience',
  'persistence', 'planning', 'research', 'service_oriented', 'stress', 'technical',
  'troubleshooting', 'vigilance', 'conscientiousness', 'credibility',
]);

const roleTraits = new Set<string>();
for (const r of ROLES) {
  for (const t of Object.keys(r.requiredTraits)) roleTraits.add(t);
}

const used = new Set<string>();
const invalid: string[] = [];
for (const q of QUESTIONS) {
  for (const o of q.options) {
    for (const [t] of Object.entries(o.weights)) {
      used.add(t);
      if (!ALLOWED.has(t)) invalid.push(t);
    }
  }
}

const byCategory = QUESTIONS.reduce<Record<string, number>>((a, q) => {
  a[q.category] = (a[q.category] ?? 0) + 1;
  return a;
}, {});

console.log('Questions:', QUESTIONS.length);
console.log('By category:', byCategory);
console.log('Invalid traits:', [...new Set(invalid)]);
console.log('Traits used:', used.size);
console.log('Overlap with roles:', [...used].filter((t) => roleTraits.has(t)).length);

function roleCosineSimilarity(
  userTraits: Record<string, number>,
  requiredTraits: Record<string, number>,
): number {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (const key of Object.keys(requiredTraits)) {
    const va = userTraits[key] ?? 0;
    const vb = requiredTraits[key];
    dot += va * vb;
    na += va * va;
    nb += vb * vb;
  }
  if (!na || !nb) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

function normalize(raw: Record<string, number>): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [t, s] of Object.entries(raw)) {
    if (t === 'credibility') continue;
    const max = TRAIT_MAX_SCORES[t] ?? 15;
    out[t] = Math.max(0, Math.min(1, s / max));
  }
  return out;
}

function simulate(name: string, picks: number[]) {
  const raw: Record<string, number> = {};
  let credibilityPenalty = 0;
  for (let i = 0; i < picks.length; i++) {
    const q = QUESTIONS[i];
    const opt = q.options[picks[i]];
    for (const [t, w] of Object.entries(opt.weights)) {
      if (t === 'credibility' && w < 0) {
        credibilityPenalty += Math.abs(w);
        continue;
      }
      raw[t] = (raw[t] ?? 0) + w;
    }
  }
  const norm = normalize(raw);
  const scores = ROLES.map((r) => ({
    nameAr: r.nameAr,
    fit: Math.round(roleCosineSimilarity(norm, r.requiredTraits) * 100),
  })).sort((a, b) => b.fit - a.fit);
  const credibility = Math.max(0, 100 - credibilityPenalty * 5);
  console.log(`\n=== ${name} ===`);
  console.log('Top 3:', scores.slice(0, 3).map((s) => `${s.nameAr} (${s.fit}%)`).join(', '));
  console.log('Credibility:', credibility);
}

simulate('مطور برمجيات', [
  1, 1, 0, 0, 1, 0, 1, 1, 1, 0,
  3, 3, 2, 1, 1, 1, 2, 0, 2, 0, 1, 2,
  3, 2, 0,
]);

simulate('محاسب', [
  1, 3, 0, 2, 3, 1, 1, 2, 3, 1,
  1, 0, 0, 0, 3, 1, 0, 0, 0, 3, 1, 2,
  3, 0, 2,
]);

simulate('موظف خدمة عملاء', [
  3, 1, 1, 3, 3, 3, 3, 3, 1, 3,
  2, 0, 2, 3, 0, 0, 1, 0, 2, 2, 1, 3,
  0, 1, 1,
]);

simulate('مصداقية منخفضة', [
  1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0,
]);
