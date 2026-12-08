import { getAdminClient } from '@/lib/supabase/admin';
import { requireAdminPage } from '@/lib/admin-auth';
import { ReviewsModerationClient } from '@/components/admin/ReviewsModerationClient';
import { MessageSquare } from 'lucide-react';
import { Review } from '@/types';

export const dynamic = 'force-dynamic';

async function getAllReviews(): Promise<Review[]> {
  const adminClient = getAdminClient();
  if (!adminClient) return [];

  try {
    const { data: reviews, error } = await adminClient
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !reviews) return [];
    return reviews as Review[];
  } catch {
    return [];
  }
}

export default async function AdminReviewsPage() {
  await requireAdminPage();
  const reviews = await getAllReviews();

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
            المراجعة والرقابة
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 flex items-center gap-3">
            <MessageSquare className="w-7 h-7 text-indigo-400" />
            <span>إدارة التقييمات والتعليقات</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            مراجعة كافة تقييمات العملاء الموثقة وإخفاء أو حذف أي تعليقات مخالفة.
          </p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <ReviewsModerationClient initialReviews={reviews} />
      </div>
    </div>
  );
}
