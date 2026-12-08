import { CheckCircle2, Search, Send, MessagesSquare } from 'lucide-react';

export function HowItWorksSection() {
  const steps = [
    {
      number: '01',
      title: 'تحديد المسار والاحتياج',
      description:
        'اختر نوع المنتج الرقمي المطلوب سواء موقعاً تعريفياً، متجراً إلكترونياً، تطبيق جوال، أو نظاماً سحابياً مخصصاً.',
      icon: Search,
    },
    {
      number: '02',
      title: 'استكشاف النماذج أو البناء المخصص',
      description:
        'تصفح نماذجنا الحية واطلب تخصيص أحدها، أو قدّم متطلبات فكرتك الفريدة لتصميمها وبنائها من الصفر.',
      icon: CheckCircle2,
    },
    {
      number: '03',
      title: 'إرسال الموجز والمرفقات',
      description:
        'شاركنا تفاصيل الفكرة، الميزانية التقديرية، الجدول الزمني، وأي ملفات مرجعية عبر نموذج الطلب المنظم.',
      icon: Send,
    },
    {
      number: '04',
      title: 'التنفيذ والمتابعة حتى الإطلاق',
      description:
        'تتلقى رقم مرجعي لطلبك، ونبدأ معك مراحل التصميم والتطوير وضمان الجودة مع متابعة شفافة حتى الإطلاق.',
      icon: MessagesSquare,
    },
  ];

  return (
    <section className="py-20 sm:py-24 bg-brand-ivory dark:bg-brand-dark-bg border-b border-brand-border dark:border-brand-dark-border transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="font-latin text-[11px] font-bold tracking-[0.2em] uppercase text-brand-indigo dark:text-brand-gold block">
            WORKFLOW & PROCESS
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-brand-navy dark:text-brand-ivory">
            منهجية واضحة من الفكرة إلى الإطلاق
          </h2>
          <p className="text-sm sm:text-base text-brand-muted dark:text-brand-dark-muted leading-relaxed">
            خطوات مدروسة تضمن وضوح النطاق، الالتزام بالجدول الزمني، وجودة المنتج النهائي.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white dark:bg-brand-dark-surface rounded-2xl p-6 sm:p-7 border border-brand-border dark:border-brand-dark-border shadow-editorial flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-latin text-2xl font-bold text-brand-gold">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-brand-mist dark:bg-brand-dark-elevated text-brand-indigo dark:text-brand-gold flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-brand-navy dark:text-brand-ivory mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-brand-muted dark:text-brand-dark-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-border/70 dark:border-brand-dark-border text-[11px] font-bold text-brand-indigo dark:text-brand-gold">
                  المرحلة {idx + 1} من 4
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
