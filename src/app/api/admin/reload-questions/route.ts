// API: Reload questions from questions.json into the database
// POST /api/admin/reload-questions — no seed, no deploy needed

import { NextRequest, NextResponse } from 'next/server';
import { reloadQuestions, getQuestions } from '@/db/questions-loader';
import { db } from '@/db';
import { questions } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(req: NextRequest) {
  // Simple admin key check
  const authHeader = req.headers.get('authorization');
  const adminKey = process.env.ADMIN_KEY;
  if (adminKey && authHeader !== `Bearer ${adminKey}`) {
    return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
  }

  try {
    // Reload from JSON file
    const newQuestions = reloadQuestions();
    
    if (newQuestions.length === 0) {
      return NextResponse.json({ error: 'لا توجد أسئلة في الملف' }, { status: 400 });
    }

    // Deactivate all existing questions
    db.update(questions)
      .set({ isActive: false })
      .where(eq(questions.isActive, true))
      .run();

    // Insert new questions
    db.insert(questions).values(
      newQuestions.map((q, index) => ({
        text: q.text,
        type: q.type,
        category: q.category,
        difficulty: q.difficulty,
        options: q.options,
        scoringWeights: {},
        isActive: true,
        orderNum: index,
      }))
    ).run();

    return NextResponse.json({
      success: true,
      message: `تم تحديث ${newQuestions.length} سؤال`,
      categories: {
        interest: newQuestions.filter(q => q.category === 'interest').length,
        personality: newQuestions.filter(q => q.category === 'personality').length,
        cognitive: newQuestions.filter(q => q.category === 'cognitive').length,
      },
    });
  } catch (error) {
    console.error('Failed to reload questions:', error);
    return NextResponse.json({ 
      error: 'فشل في تحديث الأسئلة',
      details: error instanceof Error ? error.message : String(error),
    }, { status: 500 });
  }
}
