import { NextRequest, NextResponse } from 'next/server';
import { reviewSchema } from '@/lib/validations/review';
import { getAdminClient } from '@/lib/supabase/admin';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const projectId = searchParams.get('projectId');

    if (!projectId) {
      return NextResponse.json({ error: 'معرف المشروع مطلوب' }, { status: 400 });
    }

    const adminClient = getAdminClient();
    if (!adminClient) {
      return NextResponse.json({ reviews: [], avgRating: 0, count: 0 });
    }

    const { data: reviews, error } = await adminClient
      .from('reviews')
      .select('id, project_id, display_name, comment, rating, created_at')
      .eq('project_id', projectId)
      .eq('is_hidden', false)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('[Reviews API] GET error:', error);
      return NextResponse.json({ error: 'تعذر جلب التقييمات' }, { status: 500 });
    }

    const count = reviews?.length || 0;
    const avgRating =
      count > 0
        ? parseFloat(
            (reviews.reduce((acc, curr) => acc + curr.rating, 0) / count).toFixed(1)
          )
        : 0;

    return NextResponse.json({ reviews: reviews || [], avgRating, count });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = reviewSchema.safeParse(body);

    if (!parsed.success) {
      const msg = parsed.error.issues[0]?.message || 'بيانات التقييم غير صالحة';
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    const { projectId, displayName, rating, comment } = parsed.data;
    const adminClient = getAdminClient();

    if (!adminClient) {
      return NextResponse.json(
        { error: 'خدمة التقييمات تتطلب تفعيل قاعدة البيانات والمصادقة.' },
        { status: 503 }
      );
    }

    // Require authenticated customer session
    const supabase = createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: 'يرجى تسجيل الدخول بحسابك أولاً لإضافة تقييم موثق.' },
        { status: 401 }
      );
    }

    // Prevent duplicate review for the same project by the same user
    const { data: existingReview } = await adminClient
      .from('reviews')
      .select('id')
      .eq('project_id', projectId)
      .eq('user_id', user.id)
      .maybeSingle();

    if (existingReview) {
      return NextResponse.json(
        { error: 'لقد قمت بتقييم هذا المشروع مسبقاً، لا يمكن تكرار التقييم.' },
        { status: 409 }
      );
    }

    const newReview = {
      id: crypto.randomUUID(),
      project_id: projectId,
      user_id: user.id,
      display_name: displayName,
      rating,
      comment,
      is_hidden: false,
      created_at: new Date().toISOString(),
    };

    const { error: dbError } = await adminClient.from('reviews').insert(newReview);

    if (dbError) {
      console.error('[Reviews API] Insert error:', dbError);
      return NextResponse.json(
        { error: 'تعذر حفظ التقييم، يرجى المحاولة لاحقًا.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      review: newReview,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
