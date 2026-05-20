'use client';

import { useState, useEffect } from 'react';

interface RoleItem {
  id: number;
  name: string;
  nameAr: string;
  description: string;
  category: string;
  requiredTraits: Record<string, number>;
  isActive: boolean;
}

const categoryNames: Record<string, string> = {
  technical: 'تقني',
  managerial: 'إداري',
  creative: 'إبداعي',
  support: 'دعم',
};

const traitNames: Record<string, string> = {
  conscientiousness: 'الانضباط', analytical: 'التحليل', detail: 'التفاصيل', stress: 'تحمل الضغط',
  troubleshooting: 'حل المشكلات', openness: 'الانفتاح', logical: 'المنطق', persistence: 'المثابرة',
  independent: 'الاستقلالية', creativity: 'الإبداع', vigilance: 'اليقظة', patience: 'الصبر',
  proactive: 'المبادرة', documentation: 'التوثيق', curiosity: 'الفضول', mathematical: 'الحساب',
  extraversion: 'الانبساط', organization: 'التنظيم', leadership: 'القيادة', communication: 'التواصل',
  agreeableness: 'المراعاة', empathy: 'التعاطف', critical: 'النقد', methodical: 'المنهجية', visual: 'البصري',
};

export default function RolesPage() {
  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/roles', { credentials: 'include' })
      .then(r => r.json())
      .then(d => { setRoles(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const toggleActive = async (role: RoleItem) => {
    await fetch('/api/admin/roles', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: role.id, isActive: !role.isActive }),
      credentials: 'include',
    });
    setRoles(prev => prev.map(r => r.id === role.id ? { ...r, isActive: !r.isActive } : r));
  };

  const deleteRole = async (id: number) => {
    if (!confirm('هل تريد حذف هذه الوظيفة؟')) return;
    await fetch(`/api/admin/roles?id=${id}`, { method: 'DELETE', credentials: 'include' });
    setRoles(prev => prev.filter(r => r.id !== id));
  };

  if (loading) return <div className="text-zinc-400 text-center py-20">جاري التحميل...</div>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">الوظائف ({roles.length})</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roles.map(role => (
          <div key={role.id} className={`bg-white rounded-xl border p-5 ${role.isActive ? 'border-zinc-200' : 'border-zinc-200 opacity-50'}`}>
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold">{role.nameAr}</h3>
                <p className="text-xs text-zinc-400">{role.name}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleActive(role)}
                  className={`text-xs px-3 py-1.5 rounded-lg border ${role.isActive ? 'border-green-200 text-green-700 bg-green-50' : 'border-zinc-200 text-zinc-400 bg-zinc-50'}`}
                >
                  {role.isActive ? 'مفعّل' : 'معطّل'}
                </button>
                <button
                  onClick={() => deleteRole(role.id)}
                  className="text-xs px-3 py-1.5 rounded-lg border border-red-200 text-red-600 bg-red-50"
                >
                  حذف
                </button>
              </div>
            </div>

            <p className="text-sm text-zinc-500 mb-3">{role.description}</p>
            <span className="text-xs bg-zinc-100 px-2 py-0.5 rounded">{categoryNames[role.category]}</span>

            {/* Required Traits */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {Object.entries(role.requiredTraits).map(([trait, value]) => (
                <span key={trait} className="text-[10px] px-2 py-0.5 bg-zinc-50 border border-zinc-200 rounded-full text-zinc-600">
                  {traitNames[trait] || trait}: {Math.round(value * 100)}%
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
