import { ProjectCategory } from '@/types';
import { CategoryCard } from './CategoryCard';

interface CategoryGridProps {
  categories: ProjectCategory[];
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <section
      id="categories"
      className="py-20 sm:py-24 bg-brand-ivory dark:bg-brand-dark-bg border-b border-brand-border dark:border-brand-dark-border transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="font-latin text-[11px] font-bold tracking-[0.2em] uppercase text-brand-indigo dark:text-brand-gold block">
            PROJECT CATEGORIES
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-brand-navy dark:text-brand-ivory">
            ما الذي ترغب في بنائه اليوم؟
          </h2>
          <p className="text-sm sm:text-base text-brand-muted dark:text-brand-dark-muted leading-relaxed">
            تصفح القطاعات والنماذج المنفذة عبر مختلف المجالات، أو اختر مسار التصميم المخصص بالكامل.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
