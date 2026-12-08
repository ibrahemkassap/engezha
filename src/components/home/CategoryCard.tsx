import Link from 'next/link';
import { ProjectCategory } from '@/types';
import {
  Building2,
  ShoppingBag,
  Smartphone,
  Gamepad2,
  UserCheck,
  CalendarCheck,
  LayoutDashboard,
  Compass,
  ArrowLeft,
  LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<string, LucideIcon> = {
  Building2,
  ShoppingBag,
  Smartphone,
  Gamepad2,
  UserCheck,
  CalendarCheck,
  LayoutDashboard,
  Compass,
};

interface CategoryCardProps {
  category: ProjectCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const IconComponent = ICON_MAP[category.icon_name] || Building2;
  const isCustomMode = category.slug === 'custom-design';

  return (
    <Link
      href={
        isCustomMode
          ? '/start-project?mode=custom'
          : `/projects?category=${category.slug}`
      }
      className={cn(
        'group relative p-6 rounded-2xl border transition-all duration-200 flex flex-col justify-between hover:shadow-editorial',
        isCustomMode
          ? 'bg-brand-navy border-brand-indigo text-brand-ivory'
          : 'bg-white dark:bg-brand-dark-surface border-brand-border dark:border-brand-dark-border text-brand-navy dark:text-brand-ivory hover:border-brand-indigo dark:hover:border-brand-gold'
      )}
    >
      <div>
        <div
          className={cn(
            'w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-colors',
            isCustomMode
              ? 'bg-white/10 text-brand-gold'
              : 'bg-brand-mist dark:bg-brand-dark-elevated text-brand-indigo dark:text-brand-gold group-hover:bg-brand-navy group-hover:text-brand-gold'
          )}
        >
          <IconComponent className="w-5 h-5" />
        </div>

        <h3
          className={cn(
            'text-base sm:text-lg font-bold mb-2 transition-colors',
            isCustomMode
              ? 'text-brand-ivory'
              : 'text-brand-navy dark:text-brand-ivory group-hover:text-brand-indigo dark:group-hover:text-brand-gold'
          )}
        >
          {category.name}
        </h3>

        <p
          className={cn(
            'text-xs sm:text-sm leading-relaxed',
            isCustomMode
              ? 'text-brand-mist/80'
              : 'text-brand-muted dark:text-brand-dark-muted'
          )}
        >
          {category.description}
        </p>
      </div>

      <div
        className={cn(
          'mt-6 pt-4 border-t flex items-center justify-between text-xs font-bold',
          isCustomMode
            ? 'border-white/10 text-brand-gold'
            : 'border-brand-border/70 dark:border-brand-dark-border text-brand-indigo dark:text-brand-gold'
        )}
      >
        <span>{isCustomMode ? 'ابدأ فكرتك المخصصة' : 'استعراض النماذج'}</span>
        <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
      </div>
    </Link>
  );
}
