import { ShieldCheck, Cpu, Gauge, Handshake } from 'lucide-react';

export function WhyEngezhaSection() {
  const pillars = [
    {
      number: '01',
      title: 'وضوح تجاري قبل الكود',
      description:
        'لا نبدأ بالبرمجة قبل فهم نموذج عملك وأهدافك التجارية، لنبني ما يحقق عائداً ملموساً وتجربة سهلة لعملائك.',
      icon: Handshake,
    },
    {
      number: '02',
      title: 'معاينة حية وتجربة فعلية',
      description:
        'بإمكانك اختبار نماذجنا البرمجية الحية والتنقل بين شاشاتها على الجوال وسطح المكتب قبل اتخاذ قرار التنفيذ.',
      icon: Cpu,
    },
    {
      number: '03',
      title: 'أداء عالٍ وقابلية للتوسع',
      description:
        'نلتزم بمعمارية نظيفة، سرعة تحميل فائقة، وتوافق كامل مع محركات البحث ومعايير الأمان الحديثة.',
      icon: Gauge,
    },
    {
      number: '04',
      title: 'شفافية وموثوقية تامة',
      description:
        'لا أرقام وهمية ولا وعود مبهمة؛ كل مرحلة إنتاج موثقة برمز تتبع واتفاقية عدم إفصاح لحماية فكرتك.',
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="py-20 sm:py-24 bg-brand-ivory dark:bg-brand-dark-bg border-b border-brand-border dark:border-brand-dark-border transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Editorial Intro */}
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
            <span className="font-latin text-[11px] font-bold uppercase tracking-[0.2em] text-brand-indigo dark:text-brand-gold block">
              WHY ENGEZHA
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-brand-navy dark:text-brand-ivory leading-tight">
              لماذا يختار رواد الأعمال والشركات إنجزها؟
            </h2>
            <p className="text-sm sm:text-base text-brand-muted dark:text-brand-dark-muted leading-relaxed">
              نجمع بين الرؤية الاستراتيجية للمنتجات الرقمية والدقة الهندسية في التنفيذ، لنمنحك شريكاً تقنياً يُعتمد عليه في كل مرحلة.
            </p>
            <div className="pt-2">
              <div className="p-4 rounded-2xl bg-white dark:bg-brand-dark-surface border border-brand-border dark:border-brand-dark-border">
                <p className="text-xs font-bold text-brand-navy dark:text-brand-ivory">
                  التزامنا بالشفافية
                </p>
                <p className="text-xs text-brand-muted dark:text-brand-dark-muted mt-1 leading-relaxed">
                  التقييمات المنشورة في صفحات المشاريع تخضع للتحقق والمراجعة لمنع أي تقييمات مصطنعة أو غير موثوقة.
                </p>
              </div>
            </div>
          </div>

          {/* 4 Structured Pillars */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="p-7 rounded-2xl bg-white dark:bg-brand-dark-surface border border-brand-border dark:border-brand-dark-border shadow-editorial space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-brand-mist dark:bg-brand-dark-elevated text-brand-indigo dark:text-brand-gold flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-latin text-lg font-bold text-brand-gold">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-brand-navy dark:text-brand-ivory">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-muted dark:text-brand-dark-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
