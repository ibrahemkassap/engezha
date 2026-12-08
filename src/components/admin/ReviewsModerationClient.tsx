'use client';

import { useState } from 'react';
import { Review } from '@/types';
import { formatArabicDate } from '@/lib/utils';
import { Star, Eye, EyeOff, Trash2, MessageSquare } from 'lucide-react';

interface ReviewsModerationClientProps {
  initialReviews: Review[];
}

export function ReviewsModerationClient({
  initialReviews,
}: ReviewsModerationClientProps) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleToggleVisibility = async (review: Review) => {
    setBusyId(review.id);
    setFeedback(null);
    const nextHidden = !review.is_hidden;
    try {
      const res = await fetch(`/api/admin/reviews/${review.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_hidden: nextHidden }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'تعذر تحديث حالة التقييم');
      }

      setReviews((prev) =>
        prev.map((r) => (r.id === review.id ? { ...r, is_hidden: nextHidden } : r))
      );
      setFeedback(nextHidden ? 'تم إخفاء التقييم من العرض العام.' : 'تم إعادة نشر التقييم.');
    } catch (err: unknown) {
      setFeedback(err instanceof Error ? err.message : 'حدث خطأ غير متوقع');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (reviewId: string) => {
    setBusyId(reviewId);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/reviews/${reviewId}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'تعذر حذف التقييم');
      }

      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
      setFeedback('تم حذف التقييم نهائياً.');
    } catch (err: unknown) {
      setFeedback(err instanceof Error ? err.message : 'حدث خطأ غير متوقع');
    } finally {
      setBusyId(null);
    }
  };

  if (reviews.length === 0) {
    return (
      <div className="text-center py-16 px-4">
        <MessageSquare className="w-10 h-10 text-slate-600 mx-auto mb-3" />
        <h3 className="text-base font-bold text-white mb-1">
          لا توجد تقييمات حالياً
        </h3>
        <p className="text-xs text-slate-400">
          لم يقم أي عميل بتقديم تقييم بعد. تظهر هنا التقييمات الموثقة فور نشرها.
        </p>
      </div>
    );
  }

  return (
    <div>
      {feedback && (
        <div className="px-4 py-3 bg-indigo-950/60 border-b border-indigo-800/60 text-xs text-indigo-200 font-semibold">
          {feedback}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/40 text-slate-400">
              <th className="py-3 px-4 font-semibold">العميل</th>
              <th className="py-3 px-4 font-semibold">التقييم</th>
              <th className="py-3 px-4 font-semibold">التعليق</th>
              <th className="py-3 px-4 font-semibold">التاريخ</th>
              <th className="py-3 px-4 font-semibold">الحالة</th>
              <th className="py-3 px-4 font-semibold text-center">إجراءات الرقابة</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {reviews.map((rev) => (
              <tr key={rev.id} className="hover:bg-slate-800/40 transition-colors">
                <td className="py-4 px-4 font-bold text-white whitespace-nowrap">
                  {rev.display_name}
                </td>
                <td className="py-4 px-4 whitespace-nowrap">
                  <div className="flex items-center gap-1 text-amber-400 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{rev.rating} / 5</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-slate-200 max-w-md">{rev.comment}</td>
                <td className="py-4 px-4 text-slate-400 whitespace-nowrap">
                  {formatArabicDate(rev.created_at)}
                </td>
                <td className="py-4 px-4 whitespace-nowrap">
                  {rev.is_hidden ? (
                    <span className="text-[11px] text-rose-400 bg-rose-950/40 border border-rose-800/60 px-2 py-0.5 rounded">
                      مخفي
                    </span>
                  ) : (
                    <span className="text-[11px] text-emerald-400 bg-emerald-950/40 border border-emerald-800/60 px-2 py-0.5 rounded">
                      منشور
                    </span>
                  )}
                </td>
                <td className="py-4 px-4 whitespace-nowrap">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      disabled={busyId === rev.id}
                      onClick={() => handleToggleVisibility(rev)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-semibold disabled:opacity-50 transition-colors"
                    >
                      {rev.is_hidden ? (
                        <>
                          <Eye className="w-3.5 h-3.5 text-emerald-400" />
                          <span>إظهار</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-amber-400" />
                          <span>إخفاء</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={busyId === rev.id}
                      onClick={() => handleDelete(rev.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-950/50 hover:bg-rose-900/60 text-rose-300 border border-rose-800/60 text-[11px] font-semibold disabled:opacity-50 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>حذف</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
