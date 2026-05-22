'use client';

import { useState, useEffect, useCallback } from 'react';
import { TOTAL_QUESTIONS } from '@/lib/assessment-config';

interface Option { text: string; weights: Record<string, number> }
interface Question { id: number; text: string; type: string; category: string; difficulty: number; options: Option[] }

const categoryLabels: Record<string, string> = {
  interest: 'الاهتمامات',
  personality: 'الشخصية',
  cognitive: 'المواقف المهنية',
};

export default function AssessmentPage() {
  const [question, setQuestion] = useState<Question | null>(null);
  const [progress, setProgress] = useState({ current: 0, total: TOTAL_QUESTIONS });
  const [selected, setSelected] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [fadeIn, setFadeIn] = useState(false);

  const assessmentId = typeof window !== 'undefined' ? sessionStorage.getItem('assessmentId') : null;

  useEffect(() => {
    if (!assessmentId) {
      window.location.href = '/';
      return;
    }
    startOrResume();
  }, []);

  const startOrResume = async () => {
    const empNum = sessionStorage.getItem('employeeNumber');
    const res = await fetch('/api/assessment/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ employeeNumber: empNum }),
    });
    const data = await res.json();
    if (data.question) {
      setQuestion(data.question);
      setProgress(data.progress);
      setQuestionStartTime(Date.now());
      setTimeout(() => setFadeIn(true), 50);
    }
    setLoading(false);
  };

  const submitAnswer = useCallback(async () => {
    if (selected === null || submitting) return;
    setSubmitting(true);
    const responseTimeMs = Date.now() - questionStartTime;

    try {
      const res = await fetch('/api/assessment/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assessmentId: Number(assessmentId),
          questionId: question!.id,
          selectedOption: selected,
          responseTimeMs,
        }),
      });
      const data = await res.json();

      if (data.completed) {
        setResult(data.result);
      } else if (data.nextQuestion) {
        setFadeIn(false);
        setTimeout(() => {
          setQuestion(data.nextQuestion);
          setProgress(data.progress);
          setSelected(null);
          setQuestionStartTime(Date.now());
          setFadeIn(true);
        }, 200);
      }
    } catch {
      alert('خطأ في الاتصال');
    }
    setSubmitting(false);
  }, [selected, submitting, question, assessmentId, questionStartTime]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && selected !== null) submitAnswer();
      if (e.key >= '1' && e.key <= '4') {
        const idx = parseInt(e.key) - 1;
        if (question && idx < question.options.length) setSelected(idx);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selected, question, submitAnswer]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-zinc-400">جاري التحميل...</div>
      </div>
    );
  }

  if (result) {
    return <ResultView result={result} />;
  }

  if (!question) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-zinc-400">لا توجد أسئلة متاحة</p>
          <button onClick={() => window.location.href = '/'} className="mt-4 text-sm underline text-zinc-500">العودة</button>
        </div>
      </div>
    );
  }

  const pct = Math.round((progress.current / progress.total) * 100);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Progress */}
        <div className="mb-6 no-print">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-zinc-400">{categoryLabels[question.category] || ''}</span>
            <span className="text-xs text-zinc-400">{progress.current} / {progress.total}</span>
          </div>
          <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-zinc-900 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className={`bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm transition-all duration-300 ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
          <p className="text-lg font-medium leading-relaxed mb-6">{question.text}</p>

          <div className="space-y-3">
            {question.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => setSelected(idx)}
                className={`w-full text-right px-4 py-3 rounded-xl border transition-all text-sm ${
                  selected === idx
                    ? 'border-zinc-900 bg-zinc-900 text-white'
                    : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300 hover:bg-zinc-100'
                }`}
              >
                <span className="inline-block w-6 h-6 rounded-full border text-center text-xs leading-6 ml-2 shrink-0">
                  {idx + 1}
                </span>
                {opt.text}
              </button>
            ))}
          </div>

          {selected !== null && (
            <button
              onClick={submitAnswer}
              disabled={submitting}
              className="w-full mt-5 bg-zinc-900 text-white py-3 rounded-xl font-medium hover:bg-zinc-800 transition disabled:opacity-50"
            >
              {submitting ? 'جاري الحفظ...' : 'التالي'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ResultView({ result }: { result: any }) {
  const empNum = typeof window !== 'undefined' ? sessionStorage.getItem('employeeNumber') : '';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
          <div className="text-center mb-6">
            <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <h2 className="text-xl font-bold">اكتمل التحليل</h2>
            <p className="text-zinc-500 text-sm mt-1">الرقم الوظيفي: {empNum}</p>
          </div>

          {/* Credibility */}
          <div className="mb-5 p-3 bg-zinc-50 rounded-xl">
            <div className="flex justify-between items-center">
              <span className="text-sm text-zinc-500">درجة المصداقية</span>
              <span className={`text-sm font-bold ${result.credibilityScore >= 70 ? 'text-green-600' : result.credibilityScore >= 40 ? 'text-yellow-600' : 'text-red-600'}`}>
                {Math.round(result.credibilityScore)}%
              </span>
            </div>
            <div className="h-1.5 bg-zinc-200 rounded-full mt-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${result.credibilityScore >= 70 ? 'bg-green-500' : result.credibilityScore >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                style={{ width: `${result.credibilityScore}%` }}
              />
            </div>
          </div>

          {/* Role Matches */}
          <div className="mb-5">
            <h3 className="text-sm font-medium text-zinc-500 mb-3">الوظائف المناسبة</h3>
            <div className="space-y-2">
              {(result.roleScores || []).map((rs: any, idx: number) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-zinc-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${idx === 0 ? 'bg-zinc-900 text-white' : 'bg-zinc-200 text-zinc-600'}`}>
                      {idx + 1}
                    </span>
                    <span className="text-sm font-medium">{rs.roleNameAr}</span>
                  </div>
                  <span className="text-sm font-bold">{rs.fitPercentage}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths */}
          {result.strengths?.length > 0 && (
            <div className="mb-4">
              <h3 className="text-sm font-medium text-zinc-500 mb-2">نقاط القوة</h3>
              <div className="flex flex-wrap gap-2">
                {result.strengths.map((s: string, i: number) => (
                  <span key={i} className="px-3 py-1 bg-green-50 text-green-700 text-xs rounded-full">{s}</span>
                ))}
              </div>
            </div>
          )}

          {/* Development Areas */}
          {result.developmentAreas?.length > 0 && (
            <div className="mb-5">
              <h3 className="text-sm font-medium text-zinc-500 mb-2">مجالات التطوير</h3>
              <div className="flex flex-wrap gap-2">
                {result.developmentAreas.map((d: string, i: number) => (
                  <span key={i} className="px-3 py-1 bg-zinc-100 text-zinc-600 text-xs rounded-full">{d}</span>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-2 mt-6 no-print">
            <button
              onClick={() => window.print()}
              className="flex-1 bg-zinc-900 text-white py-3 rounded-xl font-medium hover:bg-zinc-800 transition"
            >
              طباعة النتيجة
            </button>
            <button
              onClick={() => window.location.href = '/'}
              className="flex-1 bg-white text-zinc-700 py-3 rounded-xl font-medium border border-zinc-200 hover:bg-zinc-50 transition"
            >
              الرئيسية
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
