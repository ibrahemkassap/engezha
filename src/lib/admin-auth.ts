import crypto from 'crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from './supabase/server';

const ADMIN_COOKIE_NAME = 'engezha_admin_session';

function getSigningSecret(): string | null {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    null
  );
}

export function getAllowedAdminEmails(): string[] {
  const envList = process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL || '';
  return envList
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function signAdminToken(email: string): string | null {
  const secret = getSigningSecret();
  if (!secret) return null;

  const payload = Buffer.from(
    JSON.stringify({
      email: email.toLowerCase(),
      role: 'admin',
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    })
  ).toString('base64url');

  const sig = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');

  return `${payload}.${sig}`;
}

export function verifyAdminToken(token: string | undefined): { valid: boolean; email?: string } {
  if (!token) return { valid: false };
  const secret = getSigningSecret();
  if (!secret) return { valid: false };

  const parts = token.split('.');
  if (parts.length !== 2) return { valid: false };

  const [payload, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');

  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { valid: false };
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!decoded.exp || Date.now() > decoded.exp || decoded.role !== 'admin') {
      return { valid: false };
    }
    return { valid: true, email: decoded.email };
  } catch {
    return { valid: false };
  }
}

export async function isAdminAuthenticated(): Promise<{
  isAdmin: boolean;
  email?: string;
}> {
  // 1. Check signed HttpOnly admin cookie
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    const verified = verifyAdminToken(token);
    if (verified.valid) {
      return { isAdmin: true, email: verified.email };
    }
  } catch {
    // Ignore cookie read error outside request scope
  }

  // 2. Check Supabase Auth session with admin role or allowed admin email
  try {
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user?.email) {
      const normalized = user.email.toLowerCase();
      const allowedEmails = getAllowedAdminEmails();
      const hasAdminRole =
        user.app_metadata?.role === 'admin' ||
        user.user_metadata?.role === 'admin';

      if (hasAdminRole || allowedEmails.includes(normalized)) {
        return { isAdmin: true, email: normalized };
      }
    }
  } catch {
    // Supabase not configured or no active session
  }

  return { isAdmin: false };
}

export async function requireAdminPage(): Promise<{ email?: string }> {
  const auth = await isAdminAuthenticated();
  if (!auth.isAdmin) {
    redirect('/admin/login');
  }
  return { email: auth.email };
}

export async function requireAdminApi(): Promise<
  { authorized: true; email?: string } | { authorized: false; response: NextResponse }
> {
  const auth = await isAdminAuthenticated();
  if (!auth.isAdmin) {
    return {
      authorized: false,
      response: NextResponse.json(
        { error: 'غير مصرح بالوصول — يرجى تسجيل الدخول كمشرف.' },
        { status: 401 }
      ),
    };
  }
  return { authorized: true, email: auth.email };
}

export { ADMIN_COOKIE_NAME };
