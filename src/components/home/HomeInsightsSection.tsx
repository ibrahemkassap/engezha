import Link from 'next/link';
import { getBlogArticles } from '@/lib/data';
import { ArrowLeft, Clock } from 'lucide-react';

export async function HomeInsightsSection() {
  const articles = await getBlogArticles();

  if (!articles || articles.length === 0) return null;

  return (
    <section className="py-20 sm:py-24 bg-white dark:bg-brand-dark-surface border-b border-brand-border dark:border-brand-dark-border transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="font-latin text-[11px] font-bold uppercase tracking-[0.2em] text-brand-indigo dark:text-brand-gold block">
              INSIGHTS & ARCHITECTURE
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-brand-navy dark:text-brand-ivory">
              رؤى تقنية وأدلة عملية لأصحاب المشاريع
            </h2>
            <p className="text-sm sm:text-base text-brand-muted dark:text-brand-dark-muted leading-relaxed">
              مقالات مركزة تساعدك على اتخاذ قرارات تقنية وتجارية سليمة قبل وأثناء إطلاق منتجك الرقمي.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-indigo dark:text-brand-gold hover:underline self-start md:self-auto"
          >
            <span>تصفح كافة المقالات</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {articles.slice(0, 3).map((article) => (
            <Link
              key={article.id}
              href={`/blog/${article.slug}`}
              className="group p-6 rounded-2xl bg-brand-ivory/60 dark:bg-brand-dark-bg border border-brand-border dark:border-brand-dark-border hover:border-brand-indigo dark:hover:border-brand-gold transition-all flex flex-col justify-between hover:shadow-editorial"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="px-2.5 py-1 rounded-full bg-brand-mist dark:bg-brand-dark-elevated text-brand-indigo dark:text-brand-gold">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-brand-muted dark:text-brand-dark-muted">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{article.read_time}</span>
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-brand-navy dark:text-brand-ivory group-hover:text-brand-indigo dark:group-hover:text-brand-gold transition-colors leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs sm:text-sm text-brand-muted dark:text-brand-dark-muted line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-brand-border/70 dark:border-brand-dark-border flex items-center justify-between text-xs font-bold text-brand-indigo dark:text-brand-gold">
                <span>قراءة الدليل الكامل</span>
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
