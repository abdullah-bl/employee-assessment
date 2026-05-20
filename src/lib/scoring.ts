import { db } from '@/db';
import { answers, questions, roles, assessments, results, employees } from '@/db/schema';
import { eq, and } from 'drizzle-orm';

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
  teamwork: 'العمل الجماعي',
  openness: 'الانفتاح الفكري',
  logical: 'التفكير المنطقي',
  persistence: 'المثابرة',
  independent: 'الاستقلالية',
  creativity: 'الإبداع',
  vigilance: 'اليقظة والانتباه',
  troubleshooting: 'حل المشكلات',
  patience: 'الصبر',
  proactive: 'المبادرة',
  documentation: 'التوثيق',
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
  visual: 'الحس البصري',
  credibility: 'المصداقية',
};

function cosineSimilarity(a: Record<string, number>, b: Record<string, number>): number {
  const allKeys = Array.from(new Set([...Object.keys(a), ...Object.keys(b)]));
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (const key of allKeys) {
    const va = a[key] ?? 0;
    const vb = b[key] ?? 0;
    dotProduct += va * vb;
    normA += va * va;
    normB += vb * vb;
  }

  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

function normalizeTraitScores(rawScores: Record<string, number>): Record<string, number> {
  const maxPossible: Record<string, number> = {};
  // Each trait typically gets 0-6 per question across ~25 questions
  // Normalize to 0-1 range by dividing by a reasonable max
  const result: Record<string, number> = {};
  for (const [trait, score] of Object.entries(rawScores)) {
    result[trait] = Math.max(0, Math.min(1, score / 15));
  }
  return result;
}

export async function calculateResults(assessmentId: number): Promise<AssessmentResult> {
  // Fetch all answers for this assessment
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

  // Fetch all questions
  const allQuestions = await db.select().from(questions);
  const questionMap = new Map<number, typeof allQuestions[0]>();
  for (const q of allQuestions) questionMap.set(q.id, q);

  // Accumulate trait scores
  const traitScores: Record<string, number> = {};
  const credibilityPenalties: number[] = [];
  const traitAnswerMap: Record<string, number[]> = {}; // track per-trait answers for consistency

  for (const answer of assessmentAnswers) {
    const question = questionMap.get(answer.questionId);
    if (!question) continue;

    const options = (question.options ?? []) as Array<{ text: string; weights: Record<string, number> }>;
    const questionType = question.type;
    const selectedOption = options[answer.selectedOption];
    if (!selectedOption) continue;

    // Apply weights from selected option
    for (const [trait, weight] of Object.entries(selectedOption.weights)) {
      traitScores[trait] = (traitScores[trait] ?? 0) + weight;

      if (!traitAnswerMap[trait]) traitAnswerMap[trait] = [];
      traitAnswerMap[trait].push(weight);
    }

    // Credibility: trap questions
    if (question.type === 'trap') {
      if ((selectedOption.weights.credibility ?? 0) < 0) {
        credibilityPenalties.push(Math.abs(selectedOption.weights.credibility));
      }
    }

    // Credibility: very fast response times
    if (answer.responseTimeMs < 1500) {
      credibilityPenalties.push(2);
    }
  }

  // Check consistency: same-trait questions with contradictory answers
  for (const [trait, weightValues] of Object.entries(traitAnswerMap)) {
    if (weightValues.length >= 2) {
      const hasPositive = weightValues.some((w) => w > 0);
      const hasNegative = weightValues.some((w) => w < 0);
      if (hasPositive && hasNegative) {
        credibilityPenalties.push(3); // inconsistency penalty
      }
    }
  }

  // Calculate credibility score (start at 100, subtract penalties)
  const totalPenalty = credibilityPenalties.reduce((sum, p) => sum + p, 0);
  const credibilityScore = Math.max(0, Math.min(100, 100 - totalPenalty * 5));

  // Normalize trait scores
  const normalizedTraits = normalizeTraitScores(traitScores);

  // Fetch all active roles
  const allRoles = await db.select().from(roles).where(eq(roles.isActive, true));

  // Calculate fit for each role using cosine similarity
  const roleScores: RoleScore[] = allRoles.map((role) => {
    const requiredTraits = role.requiredTraits as Record<string, number>;
    const similarity = cosineSimilarity(normalizedTraits, requiredTraits);
    const fitPercentage = Math.round(Math.max(0, Math.min(100, similarity * 100)));

    return {
      roleId: role.id,
      roleName: role.name,
      roleNameAr: role.nameAr,
      fitPercentage,
    };
  });

  // Sort by fit percentage descending
  roleScores.sort((a, b) => b.fitPercentage - a.fitPercentage);

  // Top 3 role matches
  const topRoles = roleScores.slice(0, 3);
  const bestMatch = topRoles[0];

  // Generate strengths and development areas
  const sortedTraits = Object.entries(normalizedTraits).sort((a, b) => b[1] - a[1]);
  const strengths = sortedTraits.slice(0, 5).map(([trait]) => TRAIT_NAMES_AR[trait] ?? trait);
  const developmentAreas = sortedTraits
    .slice(-5)
    .filter(([_, score]) => score < 0.4)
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
