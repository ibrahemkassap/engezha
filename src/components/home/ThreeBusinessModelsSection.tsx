import Link from 'next/link';
import { ProjectLaunchButton } from '@/components/transitions/ProjectLaunchButton';
import {
  PackageCheck,
  Code2,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';

export function ThreeBusinessModelsSection() {
  const models = [
    {
      id: 'ready-made',
      badge: 'مسار الإطلاق السريع',
      title: 'نماذج رقمية جاهزة للتخصيص',
      description:
        'اختر من بين 12 نموذجاً عملياً قابلاً للمعاينة والتجربة الحية، لنقوم بتخصيصه وفق هويتك التجارية وإطلاقه خلال أيام معدودة.',
      icon: PackageCheck,
      features: [
        'معاينة حية لكافة الشاشات قبل البدء',
        'تخصيص الهوية البصرية والمحتوى بالكامل',
        'ربط النطاق والاستضافة السحابية الآمنة',
        'سرعة تسليم وتكلفة واضحة ومحددة',
      ],
      ctaText: 'استكشف النماذج الجاهزة',
      ctaHref: '/projects',
      isPrimary: false,
    },
    {
      id: 'custom-production',
      badge: 'المسار الاستراتيجي',
      title: 'هندسة وتطوير البرمجيات المخصصة',
      description:
        'نبني منصتك أو تطبيقك من الصفر وفق متطلباتك الخاصة وبنية سحابية قابلة للتوسع، مع ملكية كاملة للكود المصدري.',
      icon: Code2,
      features: [
        'تحليل متطلبات وتوثيق معماري دقيق',
        'كود نظيف موثق واختبارات جودة شاملة',
        'بنية قابلة للنمو واستيعاب توسع الأعمال',
        'اتفاقية عدم إفصاح (NDA) وضمان تشغيلي',
      ],
      ctaText: 'ابدأ مشروعك المخصص',
      ctaHref: '/start-project?mode=custom',
      isPrimary: true,
    },
    {
      id: 'maintenance-growth',
      badge: 'استمرارية الأعمال',
      title: 'الصيانة والتأمين والتطوير المستمر',
      description:
        'رعاية تقنية مستمرة تحافظ على سرعة منصتك وأمانها وتواكب نمو نشاطك بإضافات ومزايا متجددة.',
      icon: ShieldCheck,
      features: [
        'مراقبة استقرار الخوادم والنسخ الاحتياطي',
        'تحديثات أمنية دورية وفحص الثغرات',
        'تطوير مزايا جديدة وتعديلات شهرية',
        'تحسين مؤشرات الأداء وتجربة المستخدم',
      ],
      ctaText: 'استكشف خدمات الصيانة',
      ctaHref: '/services/website-maintenance',
      isPrimary: false,
    },
  ];

  return (
    <section className="py-20 sm:py-24 bg-brand-mist/45 dark:bg-brand-dark-surface/50 border-b border-brand-border dark:border-brand-dark-border transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-2xl space-y-3">
          <span className="font-latin text-[11px] font-bold uppercase tracking-[0.2em] text-brand-indigo dark:text-brand-gold block">
            PRODUCTION MODELS
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-brand-navy dark:text-brand-ivory tracking-tight">
            ثلاثة مسارات مرنة لتحويل رؤيتك إلى منتج رقمي
          </h2>
          <p className="text-sm sm:text-base text-brand-muted dark:text-brand-dark-muted leading-relaxed">
            سواء كنت تبحث عن انطلاقة سريعة بنموذج جاهز، أو بناء نظام فريد من الصفر، أو رعاية تقنية مستمرة لمنصتك القائمة.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {models.map((model) => {
            const Icon = model.icon;
            return (
              <div
                key={model.id}
                className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 ${
                  model.isPrimary
                    ? 'bg-brand-navy text-brand-ivory border border-brand-indigo shadow-editorial-lg'
                    : 'bg-white dark:bg-brand-dark-surface border border-brand-border dark:border-brand-dark-border text-brand-navy dark:text-brand-ivory shadow-editorial'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                        model.isPrimary
                          ? 'bg-brand-gold/15 text-brand-gold border border-brand-gold/30'
                          : 'bg-brand-mist dark:bg-brand-dark-elevated text-brand-indigo dark:text-brand-gold'
                      }`}
                    >
                      {model.badge}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        model.isPrimary
                          ? 'bg-white/10 text-brand-gold'
                          : 'bg-brand-mist/80 dark:bg-brand-dark-elevated text-brand-indigo dark:text-brand-gold'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold leading-snug">{model.title}</h3>
                    <p
                      className={`text-sm mt-2.5 leading-relaxed ${
                        model.isPrimary
                          ? 'text-brand-mist/80'
                          : 'text-brand-muted dark:text-brand-dark-muted'
                      }`}
                    >
                      {model.description}
                    </p>
                  </div>

                  <ul
                    className={`space-y-2.5 pt-4 border-t ${
                      model.isPrimary
                        ? 'border-white/10'
                        : 'border-brand-border dark:border-brand-dark-border'
                    }`}
                  >
                    {model.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <CheckCircle2
                          className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                            model.isPrimary
                              ? 'text-brand-gold'
                              : 'text-brand-indigo dark:text-brand-gold'
                          }`}
                        />
                        <span
                          className={
                            model.isPrimary
                              ? 'text-brand-ivory/90'
                              : 'text-brand-navy/85 dark:text-brand-ivory/85'
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  {model.isPrimary ? (
                    <ProjectLaunchButton
                      href={model.ctaHref}
                      variant="accent"
                      className="w-full py-3.5 rounded-xl text-sm"
                    >
                      <span>{model.ctaText}</span>
                    </ProjectLaunchButton>
                  ) : (
                    <Link
                      href={model.ctaHref}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-brand-mist/60 dark:bg-brand-dark-elevated hover:bg-brand-navy hover:text-brand-ivory dark:hover:bg-brand-gold dark:hover:text-brand-navy text-brand-navy dark:text-brand-ivory font-bold text-sm transition-colors"
                    >
                      <span>{model.ctaText}</span>
                      <ArrowLeft className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
