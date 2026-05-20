'use client';

import { useState, useEffect } from 'react';

interface QuestionItem {
  id: number;
  text: string;
  type: string;
  category: string;
  difficulty: number;
  options: Array<{ text: string; weights: Record<string, number> }>;
  isActive: boolean;
  orderNum: number;
}

const categoryNames: Record<string, string> = {
  interest: 'الاهتمامات',
  personality: 'الشخصية',
  cognitive: 'التفكير',
  situational: 'المواقف',
  credibility: 'المصداقية',
};

const typeNames: Record<string, string> = {
  forced_choice: 'اختيار إجباري',
  scenario: 'سيناريو',
  trap: 'فخ',
};

export default function QuestionsPage() {
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetch('/api/admin/questions', { credentials: 'include' })
      .then(r => r.json())
      .then(d => { setQuestions(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const toggleActive = async (q: QuestionItem) => {
    await fetch('/api/admin/questions', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: q.id, isActive: !q.isActive }),
      credentials: 'include',
    });
    setQuestions(prev => prev.map(item => item.id === q.id ? { ...item, isActive: !item.isActive } : item));
  };

  const deleteQuestion = async (id: number) => {
    if (!confirm('هل تريد حذف هذا السؤال؟')) return;
    await fetch(`/api/admin/questions?id=${id}`, { method: 'DELETE', credentials: 'include' });
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  const filtered = filter === 'all' ? questions : questions.filter(q => q.category === filter);

  if (loading) return <div className="text-zinc-400 text-center py-20">جاري التحميل...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">الأسئلة ({questions.length})</h2>
        <div className="flex gap-1">
          <button onClick={() => setFilter('all')} className={`px-3 py-1.5 rounded-lg text-xs ${filter === 'all' ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-600'}`}>
            الكل
          </button>
          {Object.entries(categoryNames).map(([key, label]) => (
            <button key={key} onClick={() => setFilter(key)} className={`px-3 py-1.5 rounded-lg text-xs ${filter === key ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-600'}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map(q => (
          <div key={q.id} className={`bg-white rounded-xl border p-4 ${q.isActive ? 'border-zinc-200' : 'border-zinc-200 opacity-50'}`}>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs bg-zinc-100 px-2 py-0.5 rounded">{categoryNames[q.category]}</span>
                  <span className="text-xs bg-zinc-100 px-2 py-0.5 rounded">{typeNames[q.type]}</span>
                  <span className="text-xs text-zinc-400">صعوبة: {q.difficulty}</span>
                  <span className="text-xs text-zinc-400">#{q.orderNum}</span>
                </div>
                <p className="text-sm">{q.text}</p>
                <div className="mt-2 space-y-1">
                  {q.options?.map((opt, idx) => (
                    <div key={idx} className="text-xs text-zinc-400 flex items-center gap-1">
                      <span className="w-4 h-4 rounded-full bg-zinc-100 flex items-center justify-center text-[10px] shrink-0">{idx + 1}</span>
                      {opt.text}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 mr-4 shrink-0">
                <button
                  onClick={() => toggleActive(q)}
                  className={`text-xs px-3 py-1.5 rounded-lg border ${q.isActive ? 'border-green-200 text-green-700 bg-green-50' : 'border-zinc-200 text-zinc-400 bg-zinc-50'}`}
                >
                  {q.isActive ? 'مفعّل' : 'معطّل'}
                </button>
                <button
                  onClick={() => deleteQuestion(q.id)}
                  className="text-xs px-3 py-1.5 rounded-lg border border-red-200 text-red-600 bg-red-50 hover:bg-red-100"
                >
                  حذف
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
