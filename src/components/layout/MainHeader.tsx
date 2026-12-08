import Link from 'next/link';
import { BrandLogo } from './BrandLogo';
import { MobileNavigation } from './MobileNavigation';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { ProjectLaunchButton } from '@/components/transitions/ProjectLaunchButton';
import { UserCheck } from 'lucide-react';

export function MainHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-brand-ivory/95 dark:bg-brand-dark-bg/95 backdrop-blur-md border-b border-brand-border dark:border-brand-dark-border transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Logo & Navigation */}
        <div className="flex items-center gap-8 lg:gap-10">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-brand-navy/85 dark:text-brand-ivory/85"
          >
            <Link
              href="/"
              className="hover:text-brand-indigo dark:hover:text-brand-gold transition-colors py-1"
            >
              الرئيسية
            </Link>
            <Link
              href="/projects"
              className="hover:text-brand-indigo dark:hover:text-brand-gold transition-colors py-1"
            >
              المشاريع
            </Link>
            <Link
              href="/services"
              className="hover:text-brand-indigo dark:hover:text-brand-gold transition-colors py-1"
            >
              الخدمات والحلول
            </Link>
            <Link
              href="/how-it-works"
              className="hover:text-brand-indigo dark:hover:text-brand-gold transition-colors py-1"
            >
              منهجية العمل
            </Link>
            <Link
              href="/blog"
              className="hover:text-brand-indigo dark:hover:text-brand-gold transition-colors py-1"
            >
              الرؤى التقنية
            </Link>
            <Link
              href="/sell-project"
              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-brand-mist dark:bg-brand-dark-elevated text-brand-indigo dark:text-brand-gold border border-brand-border dark:border-brand-dark-border hover:border-brand-indigo dark:hover:border-brand-gold transition-colors"
            >
              اعرض مشروعك للبيع
            </Link>
          </nav>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />

          <Link
            href="/my-inquiries"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-brand-border dark:border-brand-dark-border bg-white dark:bg-brand-dark-surface text-xs font-bold text-brand-navy dark:text-brand-ivory hover:border-brand-indigo dark:hover:border-brand-gold transition-colors"
          >
            <UserCheck className="w-3.5 h-3.5 text-brand-indigo dark:text-brand-gold" />
            <span>بوابة العميل</span>
          </Link>

          <ProjectLaunchButton
            href="/start-project"
            variant="header"
            className="hidden sm:inline-flex px-5 py-2.5 rounded-xl"
          >
            <span>ابدأ مشروعك</span>
          </ProjectLaunchButton>

          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
