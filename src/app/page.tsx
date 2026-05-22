'use client';

import { useState } from 'react';

export default function Home() {
  const [employeeNumber, setEmployeeNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const startAssessment = async () => {
    if (!employeeNumber.trim()) {
      setError('الرجاء إدخال رقمك الوظيفي');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/assessment/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ employeeNumber: employeeNumber.trim() }),
      });
      const data = await res.json();
      if (data.assessmentId) {
        sessionStorage.setItem('assessmentId', data.assessmentId);
        sessionStorage.setItem('employeeNumber', employeeNumber.trim());
        if (data.question) {
          window.location.href = '/assessment';
        }
      } else {
        setError(data.error || 'حدث خطأ');
      }
    } catch {
      setError('خطأ في الاتصال');
    }
    setLoading(false);
  };

  const viewResult = async () => {
    if (!employeeNumber.trim()) {
      setError('الرجاء إدخال رقمك الوظيفي');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/employee/result?employeeNumber=${employeeNumber.trim()}`);
      if (res.ok) {
        sessionStorage.setItem('employeeNumber', employeeNumber.trim());
        window.location.href = '/result';
      } else {
        setError('لا توجد نتائج سابقة لهذا الرقم');
      }
    } catch {
      setError('خطأ في الاتصال');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fafafa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">التحليل الوظيفي</h1>
          <p className="text-zinc-500 mt-2 text-sm">تحليل الشخصية الوظيفية لتقنية المعلومات والاتصالات</p>
        </div>

        <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
          <label className="block text-sm font-medium mb-2">الرقم الوظيفي</label>
          <input
            type="text"
            value={employeeNumber}
            onChange={(e) => { setEmployeeNumber(e.target.value); setError(''); }}
            onKeyDown={(e) => e.key === 'Enter' && startAssessment()}
            placeholder="أدخل رقمك الوظيفي"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 text-center text-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition"
            autoFocus
          />
          {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}

          <button
            onClick={startAssessment}
            disabled={loading}
            className="w-full mt-4 bg-zinc-900 text-white py-3 rounded-xl font-medium hover:bg-zinc-800 transition disabled:opacity-50"
          >
            {loading ? 'جاري التحميل...' : 'ابدأ التحليل'}
          </button>

          <button
            onClick={viewResult}
            disabled={loading}
            className="w-full mt-2 bg-white text-zinc-700 py-3 rounded-xl font-medium border border-zinc-200 hover:bg-zinc-50 transition disabled:opacity-50"
          >
            عرض آخر نتيجة
          </button>
        </div>

          <p className="text-center text-xs text-zinc-400 mt-6">
            يستغرق التحليل حوالي 15 دقيقة
          </p>
      </div>
    </div>
  );
}
