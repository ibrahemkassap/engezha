'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { Lock, Mail, AlertCircle, ArrowLeft, ShieldCheck } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'بيانات الدخول غير صحيحة.');
      }

      router.push('/admin');
      router.refresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'تعذر تسجيل الدخول';
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-navy flex flex-col justify-center items-center px-4 py-12">
      <div className="max-w-md w-full bg-[#172546] border border-brand-indigo/60 rounded-3xl p-8 sm:p-10 shadow-editorial-lg">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <BrandLogo variant="light" />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/10 text-brand-gold text-xs font-bold border border-brand-gold/30 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>بوابة الإدارة المركزية</span>
          </div>
          <h1 className="text-xl font-bold text-brand-ivory">تسجيل دخول المشرفين</h1>
          <p className="text-xs text-brand-mist/70 mt-1">
            أدخل بيانات الحساب المصرح له بإدارة المنصة
          </p>
        </div>

        {errorMessage && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-950/60 border border-red-800 text-red-200 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-brand-mist mb-1.5">
              البريد الإلكتروني
            </label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@engezha.com"
                dir="ltr"
                disabled={loading}
                className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-brand-navy/80 border border-brand-indigo/60 text-sm text-brand-ivory placeholder:text-brand-mist/40 focus:outline-none focus:ring-2 focus:ring-brand-gold text-right"
                required
              />
              <Mail className="w-4 h-4 text-brand-mist/50 absolute right-3.5 top-3" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-brand-mist mb-1.5">
              كلمة المرور
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                dir="ltr"
                disabled={loading}
                className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-brand-navy/80 border border-brand-indigo/60 text-sm text-brand-ivory placeholder:text-brand-mist/40 focus:outline-none focus:ring-2 focus:ring-brand-gold text-right"
                required
              />
              <Lock className="w-4 h-4 text-brand-mist/50 absolute right-3.5 top-3" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl bg-brand-gold text-brand-navy text-sm font-bold hover:bg-brand-accentHover disabled:opacity-50 transition-colors flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <span>جاري التحقق...</span>
            ) : (
              <>
                <span>دخول إلى لوحة التحكم</span>
                <ArrowLeft className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
