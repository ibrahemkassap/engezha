import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, getAllowedAdminEmails, signAdminToken } from '@/lib/admin-auth';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'يرجى إدخال البريد الإلكتروني وكلمة المرور.' },
        { status: 400 }
      );
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const rawPassword = String(password);

    // 1. Check environment-configured admin credentials if set
    const envAdminPassword = process.env.ADMIN_PASSWORD;
    const allowedEmails = getAllowedAdminEmails();

    if (
      envAdminPassword &&
      allowedEmails.includes(normalizedEmail) &&
      rawPassword === envAdminPassword
    ) {
      const token = signAdminToken(normalizedEmail);
      if (!token) {
        return NextResponse.json(
          { error: 'إعدادات أمان الجلسة غير مكتملة على الخادم.' },
          { status: 500 }
        );
      }

      const res = NextResponse.json({ success: true, email: normalizedEmail });
      res.cookies.set(ADMIN_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }

    // 2. Fallback to Supabase Auth if configured
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password: rawPassword,
    });

    if (error || !data.user) {
      return NextResponse.json(
        { error: 'بيانات الدخول غير صحيحة أو غير مصرح بها.' },
        { status: 401 }
      );
    }

    const hasAdminRole =
      data.user.app_metadata?.role === 'admin' ||
      data.user.user_metadata?.role === 'admin' ||
      allowedEmails.includes(normalizedEmail);

    if (!hasAdminRole) {
      await supabase.auth.signOut();
      return NextResponse.json(
        { error: 'هذا الحساب لا يملك صلاحيات الإدارة.' },
        { status: 403 }
      );
    }

    return NextResponse.json({ success: true, email: normalizedEmail });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'تعذر إتمام تسجيل الدخول.';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
