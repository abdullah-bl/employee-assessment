import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'التحليل الوظيفي',
  description: 'نظام تحليل الشخصية الوظيفية لتقنية المعلومات والاتصالات',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-zinc-50 text-zinc-900 antialiased">
        {children}
      </body>
    </html>
  );
}
