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

export default function ResultsPage() {
  const [results, setResults] = useState<ResultItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/admin/results', { credentials: 'include' })
      .then(r => r.json())
      .then(d => { setResults(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-zinc-400 text-center py-20">جاري التحميل...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">النتائج ({results.length})</h2>
        <button onClick={() => window.print()} className="text-xs bg-zinc-900 text-white px-4 py-2 rounded-lg hover:bg-zinc-800">
          طباعة
        </button>
      </div>

      {results.length === 0 ? (
        <p className="text-zinc-400 text-center py-20">لا توجد نتائج بعد</p>
      ) : (
        <div className="space-y-3">
          {results.map(r => (
            <div key={r.id} className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
              <div
                className="p-4 flex justify-between items-center cursor-pointer hover:bg-zinc-50 transition"
                onClick={() => setExpanded(expanded === r.id ? null : r.id)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-zinc-100 rounded-xl flex items-center justify-center text-sm font-bold">
                    {r.employeeNumber?.slice(-2) || '??'}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{r.employeeName || `موظف ${r.employeeNumber}`}</div>
                    <div className="text-xs text-zinc-400">رقم: {r.employeeNumber}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-left">
                    <div className="text-sm font-bold">{r.recommendedRole}</div>
                    <div className="text-xs text-zinc-400">توافق {r.fitPercentage}%</div>
                  </div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold ${
                    r.credibilityScore >= 70 ? 'bg-green-50 text-green-700' :
                    r.credibilityScore >= 40 ? 'bg-yellow-50 text-yellow-700' :
                    'bg-red-50 text-red-700'
                  }`}>
                    {Math.round(r.credibilityScore)}%
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a1a1aa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    className={`transition-transform ${expanded === r.id ? 'rotate-180' : ''}`}>
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </div>
              </div>

              {expanded === r.id && (
                <div className="px-4 pb-4 border-t border-zinc-100">
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div>
                      <h4 className="text-xs font-medium text-zinc-500 mb-2">الوظائف المناسبة</h4>
                      <div className="space-y-1">
                        {r.roleScores?.map((rs, i) => (
                          <div key={i} className="flex justify-between text-sm">
                            <span>{rs.roleNameAr}</span>
                            <span className="font-bold">{rs.fitPercentage}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-medium text-zinc-500 mb-2">نقاط القوة</h4>
                      <div className="flex flex-wrap gap-1">
                        {r.strengths?.map((s, i) => (
                          <span key={i} className="text-xs px-2 py-0.5 bg-green-50 text-green-700 rounded-full">{s}</span>
                        ))}
                      </div>
                      {r.developmentAreas?.length > 0 && (
                        <>
                          <h4 className="text-xs font-medium text-zinc-500 mb-2 mt-3">مجالات التطوير</h4>
                          <div className="flex flex-wrap gap-1">
                            {r.developmentAreas.map((d, i) => (
                              <span key={i} className="text-xs px-2 py-0.5 bg-zinc-100 text-zinc-600 rounded-full">{d}</span>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-zinc-400 mt-3">
                    {r.createdAt ? new Date(r.createdAt).toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' }) : ''}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
