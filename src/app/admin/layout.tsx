'use client';

import { useState, useEffect, createContext, useContext } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const AuthContext = createContext<{ authenticated: boolean; logout: () => void }>({ authenticated: false, logout: () => {} });

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [keyInput, setKeyInput] = useState('');
  const [authLoading, setAuthLoading] = useState(true);
  const [initKey, setInitKey] = useState('');
  const [error, setError] = useState('');
  const pathname = usePathname();

  useEffect(() => {
    // Check if already authenticated
    fetch('/api/admin/results', { credentials: 'include' }).then(res => {
      setAuthenticated(res.ok);
      setAuthLoading(false);
    }).catch(() => setAuthLoading(false));
  }, []);

  const handleInit = async () => {
    const res = await fetch('/api/admin/init', { method: 'POST' });
    const data = await res.json();
    if (data.success) {
      setInitKey(data.key);
      setError('');
    } else {
      setError(data.message);
    }
  };

  const handleLogin = async () => {
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: keyInput }),
    });
    if (res.ok) {
      setAuthenticated(true);
      setError('');
    } else {
      setError('مفتاح الدخول غير صحيح');
    }
  };

  const logout = () => {
    setAuthenticated(false);
    document.cookie = 'admin_key=; max-age=0; path=/';
  };

  if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="text-zinc-400">جاري التحميل...</div></div>;
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-sm">
          <div className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-sm">
            <h2 className="text-xl font-bold text-center mb-6">لوحة الإدارة</h2>

            <div className="mb-4 p-3 bg-zinc-50 rounded-xl">
              <p className="text-xs text-zinc-500 mb-2">تهيئة النظام لأول مرة:</p>
              <button onClick={handleInit} className="text-xs bg-zinc-900 text-white px-3 py-1.5 rounded-lg hover:bg-zinc-800">
                إنشاء مفتاح جديد
              </button>
              {initKey && (
                <div className="mt-2 p-2 bg-white rounded-lg border border-zinc-200">
                  <p className="text-xs text-zinc-500 mb-1">احفظ المفتاح (لن يظهر مرة أخرى):</p>
                  <code className="text-xs font-mono break-all select-all">{initKey}</code>
                </div>
              )}
            </div>

            <label className="block text-sm font-medium mb-2">مفتاح الدخول</label>
            <input
              type="password"
              value={keyInput}
              onChange={e => { setKeyInput(e.target.value); setError(''); }}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              className="w-full px-4 py-3 rounded-xl border border-zinc-200 bg-zinc-50 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
              placeholder="أدخل مفتاح الدخول"
            />
            {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
            <button onClick={handleLogin} className="w-full mt-4 bg-zinc-900 text-white py-3 rounded-xl font-medium hover:bg-zinc-800 transition">
              دخول
            </button>
          </div>
          <button onClick={() => window.location.href = '/'} className="block text-center text-sm text-zinc-400 mt-4 hover:underline">
            العودة للرئيسية
          </button>
        </div>
      </div>
    );
  }

  const navItems = [
    { href: '/admin/dashboard', label: 'نظرة عامة' },
    { href: '/admin/results', label: 'النتائج' },
    { href: '/admin/questions', label: 'الأسئلة' },
    { href: '/admin/roles', label: 'الوظائف' },
  ];

  return (
    <AuthContext.Provider value={{ authenticated, logout }}>
      <div className="min-h-screen">
        <header className="bg-white border-b border-zinc-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
          <div className="flex items-center gap-6">
            <h1 className="font-bold text-lg">لوحة الإدارة</h1>
            <nav className="flex gap-1">
              {navItems.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-lg text-sm transition ${
                    pathname === item.href ? 'bg-zinc-900 text-white' : 'text-zinc-500 hover:bg-zinc-100'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => window.location.href = '/'} className="text-xs text-zinc-400 hover:underline">الرئيسية</button>
            <button onClick={logout} className="text-xs text-zinc-400 hover:underline">خروج</button>
          </div>
        </header>
        <main className="max-w-5xl mx-auto p-6">{children}</main>
      </div>
    </AuthContext.Provider>
  );
}
