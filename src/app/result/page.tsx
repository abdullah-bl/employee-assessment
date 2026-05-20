'use client';

import { useState, useEffect } from 'react';

export default function ResultPage() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const empNum = sessionStorage.getItem('employeeNumber');
    if (!empNum) {
      window.location.href = '/';
      return;
    }
    fetch(`/api/employee/result?employeeNumber=${empNum}`)
      .then(res => {
        if (!res.ok) throw new Error('لا توجد نتائج');
        return res.json();
      })
      .then(data => setResult(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="text-zinc-400">جاري التحميل...</div></div>;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-zinc-400 mb-4">{error}</p>
          <button onClick={() => window.location.href = '/'} className="text-sm underline text-zinc-500">العودة</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold">نتيجة التقييم</h2>
            <p className="text-zinc-500 text-sm mt-1">الرقم الوظيفي: {result?.employeeNumber}</p>
          </div>

          {/* Credibility */}
          <div className="mb-5 p-3 bg-zinc-50 rounded-xl">
            <div className="flex justify-between items-center">
              <span className="text-sm text-zinc-500">درجة المصداقية</span>
              <span className={`text-sm font-bold ${(result?.credibilityScore ?? 0) >= 70 ? 'text-green-600' : 'text-yellow-600'}`}>
                {Math.round(result?.credibilityScore ?? 0)}%
              </span>
            </div>
            <div className="h-1.5 bg-zinc-200 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-green-500 rounded-full" style={{ width: `${result?.credibilityScore ?? 0}%` }} />
            </div>
          </div>

          {/* Role Matches */}
          <div className="mb-5">
            <h3 className="text-sm font-medium text-zinc-500 mb-3">الوظائف المناسبة</h3>
            <div className="space-y-2">
              {(result?.roleScores || []).map((rs: any, idx: number) => (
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
          {result?.strengths?.length > 0 && (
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
          {result?.developmentAreas?.length > 0 && (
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
            <button onClick={() => window.print()} className="flex-1 bg-zinc-900 text-white py-3 rounded-xl font-medium hover:bg-zinc-800 transition">
              طباعة النتيجة
            </button>
            <button onClick={() => window.location.href = '/'} className="flex-1 bg-white text-zinc-700 py-3 rounded-xl font-medium border border-zinc-200 hover:bg-zinc-50 transition">
              الرئيسية
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
