'use client';

import { useState, useEffect } from 'react';

interface ResultItem {
  id: number;
  employeeNumber: string;
  employeeName: string | null;
  recommendedRole: string;
  fitPercentage: number;
  credibilityScore: number;
  roleScores: Array<{ roleNameAr: string; fitPercentage: number }>;
  strengths: string[];
  developmentAreas: string[];
  createdAt: number;
}

export default function DashboardPage() {
  const [results, setResults] = useState<ResultItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/results', { credentials: 'include' })
      .then(r => r.json())
      .then(d => { setResults(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-zinc-400 text-center py-20">جاري التحميل...</div>;

  const totalAssessments = results.length;
  const avgCredibility = totalAssessments > 0 ? Math.round(results.reduce((s, r) => s + r.credibilityScore, 0) / totalAssessments) : 0;
  const avgFit = totalAssessments > 0 ? Math.round(results.reduce((s, r) => s + r.fitPercentage, 0) / totalAssessments) : 0;

  // Role distribution
  const roleDist: Record<string, number> = {};
  results.forEach(r => {
    if (r.recommendedRole) roleDist[r.recommendedRole] = (roleDist[r.recommendedRole] || 0) + 1;
  });
  const sortedRoles = Object.entries(roleDist).sort((a, b) => b[1] - a[1]);

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">نظرة عامة</h2>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-zinc-200 p-5">
          <div className="text-3xl font-bold">{totalAssessments}</div>
          <div className="text-sm text-zinc-500 mt-1">إجمالي التقييمات</div>
        </div>
        <div className="bg-white rounded-2xl border border-zinc-200 p-5">
          <div className="text-3xl font-bold">{avgCredibility}%</div>
          <div className="text-sm text-zinc-500 mt-1">متوسط المصداقية</div>
        </div>
        <div className="bg-white rounded-2xl border border-zinc-200 p-5">
          <div className="text-3xl font-bold">{avgFit}%</div>
          <div className="text-sm text-zinc-500 mt-1">متوسط التوافق</div>
        </div>
      </div>

      {/* Role Distribution */}
      <div className="bg-white rounded-2xl border border-zinc-200 p-5 mb-8">
        <h3 className="text-sm font-medium text-zinc-500 mb-4">توزيع الموظفين على الوظائف</h3>
        {sortedRoles.length > 0 ? (
          <div className="space-y-3">
            {sortedRoles.map(([role, count]) => (
              <div key={role} className="flex items-center justify-between">
                <span className="text-sm">{role}</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-2 bg-zinc-100 rounded-full overflow-hidden">
                    <div className="h-full bg-zinc-900 rounded-full" style={{ width: `${(count / totalAssessments) * 100}%` }} />
                  </div>
                  <span className="text-sm font-bold w-8 text-left">{count}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-zinc-400 text-sm">لا توجد نتائج بعد</p>
        )}
      </div>

      {/* Print Button */}
      <button
        onClick={() => window.print()}
        className="bg-zinc-900 text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-zinc-800 transition"
      >
        طباعة النظرة العامة
      </button>
    </div>
  );
}
