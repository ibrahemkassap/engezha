'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Menu,
  X,
  ArrowLeft,
  Home,
  Layers,
  HelpCircle,
  Compass,
  ChevronLeft,
  Mail,
  ShieldCheck,
  PhoneCall,
  Code2,
  BookOpen,
  Briefcase,
  UserCheck,
} from 'lucide-react';
import { useProjectTransition } from '@/components/transitions/ProjectTransitionContext';
import { BrandLogo } from './BrandLogo';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { triggerLaunch } = useProjectTransition();

  const toggle = () => setIsOpen((prev) => !prev);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    };
  }, [isOpen]);

  const handleLaunch = () => {
    close();
    triggerLaunch('/start-project');
  };

  const navItems = [
    {
      title: 'الرئيسية',
      description: 'نظرة شاملة على قدرات إنجزها',
      href: '/',
      icon: Home,
      isAction: false,
    },
    {
      title: 'معرض المشاريع',
      description: 'استكشف الحلول والنماذج الحية المنفذة',
      href: '/projects',
      icon: Layers,
      isAction: false,
    },
    {
      title: 'الخدمات والحلول',
      description: 'مواقع، متاجر، تطبيقات، وأنظمة ذكية',
      href: '/services',
      icon: Briefcase,
      isAction: false,
    },
    {
      title: 'منهجية العمل',
      description: 'رحلة التحول من الفكرة إلى الإطلاق',
      href: '/how-it-works',
      icon: HelpCircle,
      isAction: false,
    },
    {
      title: 'الرؤى التقنية والمدونة',
      description: 'مقالات استراتيجية وأدلة هندسية',
      href: '/blog',
      icon: BookOpen,
      isAction: false,
    },
    {
      title: 'بوابة العميل ومتابعة الطلبات',
      description: 'تتبع مراحل تنفيذ مشروعك والتواصل المباشر',
      href: '/my-inquiries',
      icon: UserCheck,
      isAction: false,
    },
    {
      title: 'اعرض مشروعك للبيع',
      description: 'بوابة المطورين لتسويق الأنظمة الجاهزة',
      href: '/sell-project',
      icon: Code2,
      isAction: false,
    },
    {
      title: 'ابدأ مشروعك الآن',
      description: 'قدّم تفاصيل فكرتك أو اطلب نموذجاً مخصصاً',
      href: '/start-project',
      icon: Compass,
      isAction: true,
    },
  ];

  return (
    <div className="lg:hidden">
      <button
        onClick={toggle}
        type="button"
        className="p-2.5 rounded-xl bg-brand-mist/70 dark:bg-brand-dark-surface text-brand-navy dark:text-brand-ivory border border-brand-border dark:border-brand-dark-border focus:outline-none focus:ring-2 focus:ring-brand-indigo transition-colors"
        aria-label={isOpen ? 'إغلاق القائمة' : 'فتح القائمة الرئيسية'}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X className="w-5 h-5 text-brand-indigo dark:text-brand-gold" />
        ) : (
          <Menu className="w-5 h-5 text-brand-navy dark:text-brand-ivory" />
        )}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[99999] flex flex-col bg-brand-ivory dark:bg-brand-dark-bg text-brand-navy dark:text-brand-ivory w-full h-[100dvh] overflow-y-auto">
          {/* Top Header inside Drawer */}
          <div className="h-16 sm:h-20 px-5 flex items-center justify-between border-b border-brand-border dark:border-brand-dark-border bg-brand-ivory dark:bg-brand-dark-bg flex-shrink-0">
            <div onClick={close}>
              <BrandLogo />
            </div>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <button
                onClick={close}
                type="button"
                className="p-2.5 rounded-xl bg-white dark:bg-brand-dark-surface text-brand-navy dark:text-brand-ivory border border-brand-border dark:border-brand-dark-border"
                aria-label="إغلاق القائمة"
              >
                <X className="w-5 h-5 text-brand-indigo dark:text-brand-gold" />
              </button>
            </div>
          </div>

          {/* Navigation Items List */}
          <div className="flex-1 px-5 py-6 space-y-6 overflow-y-auto">
            <div>
              <span className="text-[11px] font-bold text-brand-muted dark:text-brand-dark-muted uppercase tracking-wider block px-1 mb-3">
                أقسام المنصة
              </span>

              <nav className="space-y-2">
                {navItems.map((item, idx) => {
                  const Icon = item.icon;

                  if (item.isAction) {
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={handleLaunch}
                        className="w-full flex items-center justify-between p-4 rounded-2xl bg-brand-navy dark:bg-brand-gold text-brand-ivory dark:text-brand-navy text-right transition-all group shadow-sm"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-white/10 dark:bg-brand-navy/15 flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold">{item.title}</h4>
                            <p className="text-xs opacity-80 mt-0.5">{item.description}</p>
                          </div>
                        </div>
                        <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                      </button>
                    );
                  }

                  return (
                    <Link
                      key={idx}
                      href={item.href}
                      onClick={close}
                      className="flex items-center justify-between p-3.5 rounded-2xl bg-white dark:bg-brand-dark-surface hover:bg-brand-mist/50 dark:hover:bg-brand-dark-elevated border border-brand-border dark:border-brand-dark-border text-right transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-brand-mist/70 dark:bg-brand-dark-elevated text-brand-indigo dark:text-brand-gold flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-brand-navy dark:text-brand-ivory">
                            {item.title}
                          </h4>
                          <p className="text-[11px] text-brand-muted dark:text-brand-dark-muted">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <ChevronLeft className="w-4 h-4 text-brand-muted group-hover:-translate-x-1 transition-transform" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Direct WhatsApp Banner */}
            <div className="p-4 rounded-2xl bg-white dark:bg-brand-dark-surface border border-brand-border dark:border-brand-dark-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-navy text-brand-gold flex items-center justify-center">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-brand-navy dark:text-brand-ivory">
                    استشارة مباشرة عبر واتساب
                  </h5>
                  <p className="text-[11px] text-brand-muted dark:text-brand-dark-muted font-latin" dir="ltr">
                    +20 101 735 8087
                  </p>
                </div>
              </div>
              <a
                href="https://wa.me/201017358087?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%81%D8%B1%D9%8A%D9%82%20%D8%A5%D9%86%D8%AC%D8%B2%D9%87%D8%A7%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D8%B3%D8%AA%D8%B4%D8%A7%D8%B1%D8%A9%20%D8%AD%D9%88%D9%84%20%D8%AA%D9%86%D9%81%D9%8A%D8%B0%20%D9%85%D8%B4%D8%B1%D9%88%D8%B9"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-brand-indigo text-white text-xs font-bold hover:bg-brand-navy transition-colors"
              >
                تواصل الآن
              </a>
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="p-5 border-t border-brand-border dark:border-brand-dark-border bg-white dark:bg-brand-dark-surface flex-shrink-0 space-y-3">
            <button
              type="button"
              onClick={handleLaunch}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-brand-navy dark:bg-brand-gold text-brand-ivory dark:text-brand-navy font-bold text-sm transition-colors"
            >
              <span>ابدأ مشروعك</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-between text-[11px] text-brand-muted dark:text-brand-dark-muted px-1 pt-1">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-indigo dark:text-brand-gold" />
                <span>رؤيتك تبدأ بفكرة، وإنجزها تحوّلها إلى واقع</span>
              </span>
              <a
                href="mailto:ibrahem.kassap@gmail.com"
                className="flex items-center gap-1 hover:text-brand-indigo dark:hover:text-brand-gold font-latin"
                dir="ltr"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>ibrahem.kassap@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
