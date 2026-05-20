import { db } from '@/db';
import { answers, questions, roles } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { TRAIT_MAX_SCORES } from '@/lib/assessment-config';

export interface RoleScore {
  roleId: number;
  roleName: string;
  roleNameAr: string;
  fitPercentage: number;
}

export interface AssessmentResult {
  roleScores: RoleScore[];
  recommendedRole: string;
  fitPercentage: number;
  credibilityScore: number;
  strengths: string[];
  developmentAreas: string[];
}

const TRAIT_NAMES_AR: Record<string, string> = {
  conscientiousness: 'الضمير والانضباط',
  analytical: 'التفكير التحليلي',
  detail: 'الاهتمام بالتفاصيل',
  stress: 'التعامل مع الضغوط',
  openness: 'الانفتاح الفكري',
  logical: 'التفكير المنطقي',
  persistence: 'المثابرة',
  independence: 'الاستقلالية',
  creativity: 'الإبداع',
  vigilance: 'اليقظة والانتباه',
  troubleshooting: 'حل المشكلات',
  patience: 'الصبر',
  curiosity: 'الفضول العلمي',
  mathematical: 'القدرة الحسابية',
  extraversion: 'الانبساطية',
  organization: 'التنظيم',
  leadership: 'القيادة',
  communication: 'التواصل',
  agreeableness: 'المراعاة والود',
  empathy: 'التعاطف',
  critical: 'التفكير النقدي',
  methodical: 'المنهجية',
  accuracy: 'الدقة',
  adaptability: 'المرونة',
  compliance: 'الالتزام',
  coordination: 'التنسيق',
  decisiveness: 'الحزم',
  discipline: 'الانضباط',
  integrity: 'النزاهة',
  investigation: 'التحقيق',
  negotiation: 'التفاوض',
  planning: 'التخطيط',
  research: 'البحث',
  service_oriented: 'خدمة الآخرين',
  technical: 'المهارة التقنية',
};

const SCORING_TRAITS = new Set(Object.keys(TRAIT_MAX_SCORES));

function roleCosineSimilarity(
  userTraits: Record<string, number>,
  requiredTraits: Record<string, number>,
): number {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (const key of Object.keys(requiredTraits)) {
    const va = userTraits[key] ?? 0;
    const vb = requiredTraits[key];
    dotProduct += va * vb;
    normA += va * va;
    normB += vb * vb;
  }

  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

function normalizeTraitScores(rawScores: Record<string, number>): Record<string, number> {
  const result: Record<string, number> = {};

  for (const [trait, score] of Object.entries(rawScores)) {
    if (!SCORING_TRAITS.has(trait)) continue;
    const maxPossible = TRAIT_MAX_SCORES[trait] ?? 15;
    result[trait] = Math.max(0, Math.min(1, score / maxPossible));
  }

  return result;
}

export async function calculateResults(assessmentId: number): Promise<AssessmentResult> {
  const assessmentAnswers = await db
    .select()
    .from(answers)
    .where(eq(answers.assessmentId, assessmentId));

  if (assessmentAnswers.length === 0) {
    return {
      roleScores: [],
      recommendedRole: '',
      fitPercentage: 0,
      credibilityScore: 100,
      strengths: [],
      developmentAreas: [],
    };
  }

  const allQuestions = await db.select().from(questions);
  const questionMap = new Map(allQuestions.map((q) => [q.id, q]));

  const traitScores: Record<string, number> = {};
  const credibilityPenalties: number[] = [];
  const traitAnswerMap: Record<string, number[]> = {};

  for (const answer of assessmentAnswers) {
    const question = questionMap.get(answer.questionId);
    if (!question) continue;

    const options = (question.options ?? []) as Array<{ text: string; weights: Record<string, number> }>;
    const selectedOption = options[answer.selectedOption];
    if (!selectedOption) continue;

    for (const [trait, weight] of Object.entries(selectedOption.weights)) {
      if (trait === 'credibility') continue;

      traitScores[trait] = (traitScores[trait] ?? 0) + weight;
      traitAnswerMap[trait] ??= [];
      traitAnswerMap[trait].push(weight);
    }

    if (question.type === 'trap' && (selectedOption.weights.credibility ?? 0) < 0) {
      credibilityPenalties.push(Math.abs(selectedOption.weights.credibility));
    }

    if (answer.responseTimeMs < 1500) {
      credibilityPenalties.push(2);
    }
  }

  for (const weightValues of Object.values(traitAnswerMap)) {
    if (weightValues.length >= 2) {
      const hasPositive = weightValues.some((w) => w > 0);
      const hasNegative = weightValues.some((w) => w < 0);
      if (hasPositive && hasNegative) {
        credibilityPenalties.push(3);
      }
    }
  }

  const totalPenalty = credibilityPenalties.reduce((sum, p) => sum + p, 0);
  const credibilityScore = Math.max(0, Math.min(100, 100 - totalPenalty * 5));

  const normalizedTraits = normalizeTraitScores(traitScores);

  const allRoles = await db.select().from(roles).where(eq(roles.isActive, true));

  const roleScores: RoleScore[] = allRoles.map((role) => {
    const requiredTraits = role.requiredTraits as Record<string, number>;
    const similarity = roleCosineSimilarity(normalizedTraits, requiredTraits);
    const fitPercentage = Math.round(Math.max(0, Math.min(100, similarity * 100)));

    return {
      roleId: role.id,
      roleName: role.name,
      roleNameAr: role.nameAr,
      fitPercentage,
    };
  });

  roleScores.sort((a, b) => b.fitPercentage - a.fitPercentage);

  const topRoles = roleScores.slice(0, 3);
  const bestMatch = topRoles[0];

  const sortedTraits = Object.entries(normalizedTraits).sort((a, b) => b[1] - a[1]);
  const strengths = sortedTraits.slice(0, 5).map(([trait]) => TRAIT_NAMES_AR[trait] ?? trait);
  const developmentAreas = sortedTraits
    .slice(-5)
    .filter(([, score]) => score < 0.4)
    .map(([trait]) => TRAIT_NAMES_AR[trait] ?? trait);

  if (developmentAreas.length === 0) {
    developmentAreas.push('لا توجد مجالات تطوير واضحة');
  }

  return {
    roleScores: topRoles,
    recommendedRole: bestMatch?.roleNameAr ?? '',
    fitPercentage: bestMatch?.fitPercentage ?? 0,
    credibilityScore,
    strengths,
    developmentAreas,
  };
}
